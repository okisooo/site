import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

// These deliveries were matched to the signed-in Skeb completed-request list.
// Work links and public credits live in commissionArt.ts; originals stay untouched.
const root = process.env.OKISO_COMMISSION_ROOT || 'D:/FOLDERS/Commissions/Bought/OKISO';
const destination = process.env.OKISO_GALLERY_OUTPUT_DIR;
if (!destination) throw new Error('Set OKISO_GALLERY_OUTPUT_DIR to the gallery asset directory on S:.');
const sources = [
  ['dec26-nikuniku-029o-1', 'nikuniku_029o@skeb/4029553-2.png'],
  ['dec26-nikuniku-029o-2', 'nikuniku_029o@skeb/4029553-3.png'],
  ['dec26-nikuniku-029o-3', 'nikuniku_029o@skeb/4029553-4.png'],
  ['dec26-nikuniku-029o-4', 'nikuniku_029o@skeb/4029553-5.png'],
  ['dec26-nikuniku-029o-5', 'nikuniku_029o@skeb/4029553-6.png'],
  ['dec26-nikuniku-029o-6', 'nikuniku_029o@skeb/4029553-7.png'],
  ['dec26-nikuniku-029o-7', 'nikuniku_029o@skeb/4029553-8.png'],
  ['dec26-nikuniku-029o-8', 'nikuniku_029o@skeb/converted/4029553-open-eyes-chibi-message.png'],
  ['dec26-nikuniku-029o-9', 'nikuniku_029o@skeb/converted/4029553-smiling-chibi-message.png'],
  ['dec26-nikuniku-029o-10', 'nikuniku_029o@skeb/converted/4029553-chibi-outlined.png'],
  ['dec26-pixel25258-1', 'Pixel25258@skeb/4070370-1.gif'],
  ['dec26-pixel25258-2', 'Pixel25258@skeb/4070370-2.gif'],
  ['dec26-pixel25258-3', 'Pixel25258@skeb/4070370-3.gif'],
  ['dec26-pixel25258-4', 'Pixel25258@skeb/4070370-4.gif'],
  ['dec26-pixel25258-5', 'Pixel25258@skeb/4070370-5.gif'],
  ['dec26-pixel25258-6', 'Pixel25258@skeb/4070370-6.gif'],
  ['dec26-pixel25258-7', 'Pixel25258@skeb/4070370-7.gif'],
  ['dec26-pixel25258-8', 'Pixel25258@skeb/4070370-8.gif'],
  ['dec26-pixel25258-9', 'Pixel25258@skeb/4070370-9.gif'],
  ['dec26-pixel25258-10', 'Pixel25258@skeb/4070370-10.gif'],
  ['dec26-pixel25258-11', 'Pixel25258@skeb/4070370-11.gif'],
  ['dec26-tunamagurosabu-1', 'tunamagurosabu@skeb/converted/4068817-1-full-resolution.png'],
  ['dec26-tunamagurosabu-2', 'tunamagurosabu@skeb/converted/4068817-2-full-resolution.png'],
  ['dec26-aoi-suzu-1', 'Aoi_Suzu_@skeb/converted/4029551-expression-1-clean-no-message.png'],
  ['dec26-aoi-suzu-2', 'Aoi_Suzu_@skeb/converted/4029551-expression-1-clean-message.png'],
  ['dec26-aoi-suzu-3', 'Aoi_Suzu_@skeb/converted/4029551-expression-2-clean-no-message.png'],
  ['dec26-aoi-suzu-4', 'Aoi_Suzu_@skeb/converted/4029551-expression-2-clean-message.png'],
  ['dec26-aoi-suzu-5', 'Aoi_Suzu_@skeb/converted/4029551-expression-1-transparent.png'],
  ['dec26-aoi-suzu-6', 'Aoi_Suzu_@skeb/converted/4029551-expression-2-transparent.png'],
  ['dec26-tnnmyc2-1', 'tnnmyc2@skeb/4119928-1.mp4'],
  ['dec26-ume-sabu-boshi-1', 'ume_sabu_boshi@skeb/4068825-1.mp4'],
  ['dec26-ume-sabu-boshi-2', 'ume_sabu_boshi@skeb/4068825-2.mp4'],
  ['dec26-ume-sabu-boshi-3', 'ume_sabu_boshi@skeb/4068825-3.mp4'],
  ['audit-n2m-message', 'S:/Codex/outputs/2026-11-02/skeb-4046164/originals/N2M_nk@skeb/converted/4046164-2-artist-message.png'],
  ['audit-amaxa-clean', 'S:/Codex/outputs/2026-11-02/skeb-full-audit/recovered/amaxa58700@skeb/converted/3836124-current-no-message.png'],
  ['audit-amaxa-message', 'S:/Codex/outputs/2026-11-02/skeb-full-audit/recovered/amaxa58700@skeb/converted/3836124-current-artist-message.png'],
  ['audit-amaxa-transparent', 'S:/Codex/outputs/2026-11-02/skeb-full-audit/recovered/amaxa58700@skeb/converted/3836124-current-character-transparent.png'],
  ['audit-suyosuyo-expression1', 'S:/Codex/outputs/2026-11-02/skeb-full-audit/recovered/suyosuyo@skeb/converted/4046159-expression-1-character-transparent.png'],
  ['audit-suyosuyo-expression2', 'S:/Codex/outputs/2026-11-02/skeb-full-audit/recovered/suyosuyo@skeb/converted/4046159-expression-2-character-transparent.png'],

  ['n2m-nk-portrait', 'S:/Codex/outputs/2026-11-02/skeb-4046164/originals/N2M_nk@skeb/converted/4046164-1-illustration.png'],
  ['midori-annte23', 'Midori_annte23@skeb/converted/4068823-illustration-no-message.png'],
  ['midori-annte23-message', 'Midori_annte23@skeb/converted/4068823-illustration-artist-message.png'],
  ['midori-annte23-transparent', 'Midori_annte23@skeb/converted/4068823-illustration-transparent.png'],
  ['midori-annte23-character', 'Midori_annte23@skeb/converted/4068823-character-transparent.png'],
  ['tsumugi0832', 'Tsumugi0832@skeb/4043265-1.png'],
  ['tsumugi0832-transparent', 'Tsumugi0832@skeb/4043265-2.png'],
  ['3kumini', '3kumini@skeb/converted/4119772-collage-no-message.png'],
  ['3kumini-message', '3kumini@skeb/converted/4119772-collage-artist-message.png'],
  ['3kumini-guide', '3kumini@skeb/converted/4119772-artist-asset-guide.png'],
  ['3kumini-sheet', '3kumini@skeb/converted/4119772-asset-sheet-no-message.png'],
  ['3kumini-chibi-donut', '3kumini@skeb/converted/4119772-chibi-donut-transparent.png'],
  ['3kumini-chibi-quiet', '3kumini@skeb/converted/4119772-chibi-quiet-transparent.png'],
  ['3kumini-chibi-wink', '3kumini@skeb/converted/4119772-chibi-wink-transparent.png'],
  ['3kumini-chibi-smile', '3kumini@skeb/converted/4119772-chibi-smile-transparent.png'],
  ['3kumini-phone', '3kumini@skeb/converted/4119772-flip-phone-transparent.png'],
  ['3kumini-globe', '3kumini@skeb/converted/4119772-snow-globe-transparent.png'],
  ['3kumini-donuts', '3kumini@skeb/converted/4119772-donuts-transparent.png'],
  ['kouchanthree', 'kouchanthree@skeb/4046160-2.png'],
  ['kouchanthree-message', 'kouchanthree@skeb/4046160-1.png'],
  ['pen117', 'pen_117@skeb/4119838-1.png'],
  ['pen117-transparent', 'pen_117@skeb/4119838-2.png'],
  ['pen117-line-art', 'pen_117@skeb/converted/4119838-line-art-transparent.png'],
  ['yoshi-ras888', 'yoshiRAS888@skeb/4068819-1.jpg'],
  ['kou768', 'kou768@skeb/3836091-3.output.png'],
  ['kou768-framed', 'kou768@skeb/3836091-2.output.png'],
  ['kou768-message', 'kou768@skeb/3836091-1.output.png'],
  ['amaxa', 'amaxa@skeb/3836124-1.png'],
  ['amaxa-message', 'amaxa@skeb/3836124-1.output.png'],
  ['engawa110', 'engawa110@skeb/4029962-2.gif'],
  ['engawa110-message', 'engawa110@skeb/4029962-1.gif'],
  ['suyosuyo-message', 'suyosuyo@skeb/4046159-2.png'],
  ['suyosuyo-portrait', 'suyosuyo@skeb/4046159-3.png'],
  ['suyosuyo-thanks', 'suyosuyo@skeb/4046159-1.png'],
  ['7mmchan-message', '7mmchan@skeb/4043264-1.png'],
  ['7mmchan-alternate', '7mmchan@skeb/4043264-2.png'],
  ['sobu-lineart', 'OKISO Commission Sketch Combo/OKISO/Lineart.png'],
];
await mkdir(destination, { recursive: true });
const inventory = [];
for (const [id, file] of sources) {
  if (process.env.OKISO_GALLERY_SOURCE_PREFIX && !id.startsWith(process.env.OKISO_GALLERY_SOURCE_PREFIX)) continue;
  const source = resolve(root, file);
  const video = file.endsWith('.mp4');
  if (video) {
    // Preserve presentation timestamps and any delivered audio. Strip private metadata.
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', source, '-map', '0:v:0', '-map', '0:a?',
      '-map_metadata', '-1', '-map_chapters', '-1', '-vf', 'scale=1280:1800:force_original_aspect_ratio=decrease:force_divisible_by=2',
      '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-fps_mode', 'passthrough',
      '-c:a', 'copy', '-movflags', '+faststart', resolve(destination, id + '.mp4')]);
  }
  const input = video ? execFileSync('ffmpeg', ['-v', 'error', '-i', source, '-frames:v', '1', '-f', 'image2pipe', '-vcodec', 'png', '-'],
    { maxBuffer: 16 * 1024 * 1024 }) : source;
  const meta = await sharp(input).metadata();
  const main = await sharp(input).resize({ width: 1280, height: 1800, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 86, alphaQuality: 100, effort: 5 }).toFile(resolve(destination, `${id}.webp`));
  await sharp(input).resize({ width: 480, height: 640, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 }).toFile(resolve(destination, `${id}-thumb.webp`));
  if (main.width > 1100 && (meta.pages || 1) === 1) {
    await sharp(resolve(destination, `${id}.webp`)).resize({ width: 960 })
      .webp({ quality: 84, alphaQuality: 100, effort: 5 }).toFile(resolve(destination, `${id}-mid.webp`));
  }
  if ((meta.pages || 1) > 1) {
    await sharp(input, { animated: true }).resize({ width: meta.pages > 100 ? 320 : 480 }).webp({ quality: meta.pages > 100 ? 72 : 82, effort: 5 })
      .toFile(resolve(destination, `${id}-motion.webp`));
  }
  inventory.push({ id, source: file, width: main.width, height: main.height, animated: (meta.pages || 1) > 1, video, bytes: main.size });
}
await writeFile(resolve(destination, '..', 'asset-inventory.json'), JSON.stringify(inventory, null, 2));
console.log(JSON.stringify(inventory));
