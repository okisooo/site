## Skeb archive and gallery update — December 26, 2026

The gallery now includes @nikuniku_029o, @Pixel25258, @tunamagurosabu,
@Aoi_Suzu_, @tnnmyc2 and @ume_sabu_boshi. Release c6a1bd231d6aa158c25e1f2add69c7b9fdea38f9
passed workflow 51936400658. Pages workflow 51936659189 deployed
cac00dfd3fef7ea7e6dc7112f50b97a22ef04af2. Live checks covered all six
credited cards, 33 viewer variants and 95 matching derivative hashes.
All 11 animated WebPs retained their frame counts and durations. All four
MP4 derivatives played in the viewer. The delivered audio stream matched
byte for byte. Run scripts/prepare-gallery-assets.mjs with the dec26- prefix
and FFmpeg on PATH to reproduce these assets.

The physical archive is D:/FOLDERS/Commissions/Bought/OKISO/ with exports
under each artist's converted/ directory. Local evidence and web derivatives
are in S:/Codex/outputs/2026-12-26/skeb/ and its gallery/ directory.
The six works account for 103 local files. The private importer covered
102 files across 101 distinct hashes. All 101 previews passed verification
and both anonymous original requests returned 404 for each ID. One layered
file exceeds the approved 128 MiB cap and remains local. The live gallery
uses its display derivatives. The primary working copy's unrelated changes
were excluded from this release.

## Release sync incident — 2026-11-19

The Too Lost OAuth token endpoint on `toolost.com` returned a Cloudflare block during the November credential rotation. The release sync now uses the OAuth endpoint on Too Lost's API host. If token refresh fails, the workflow warns and continues with Spotify while retaining existing release metadata. See [release sync](release-sync.md) for the recovery procedure.

## full Skeb audit — verified complete locally and live, 2026-11-02

All request categories were checked to their ends: 17 completed, 8 accepted,
1 pending, 10 cancelled and an empty draft list. The completed list was reconciled
twice against 43 individually observed original downloads and 43 separately
observed converted downloads. All 86 files were fully downloaded and decoded;
a final pass reopened and hashed the saved copies. Zero missing files remain.
Forty-two current originals matched existing bytes. The differing current amaxa
PSD is retained separately; its older D: copy is preserved. N2M_nk's missing
second PSD and its artist-message PNG are recovered. All 17 PSDs were inspected:
123 native pixel/group/composite exports added, 40 exact existing exports reused,
zero failures. Adjustment data stays in the original PSDs. Every underlying layer
record is indexed; not every native part is a standalone finished illustration.

Physical new archive/conversions/native exports/report:
S:/Codex/outputs/2026-11-02/skeb-full-audit/.
N2M_nk originals and full-resolution PNGs:
S:/Codex/outputs/2026-11-02/skeb-4046164/originals/N2M_nk@skeb/.
The authoritative per-file paths/bytes/SHA-256/dimensions/frames are in
collection-manifest.json; final-verification.json and audit-report.md record
completion. Existing D: originals remain intact. Signed URL scratch was removed;
86 sanitized observed-navigation records remain in the report folder.

Six added gallery views / 18 WebP derivatives are live. Each derivative returned
200, decoded and matched its candidate hash. All six new viewer selections loaded
at their expected dimensions with artist credit. Source
f7749dbc26498ce0937e878ffc5589ab2ba6a44f is deployed: build 41355609785 and Pages
41355796055 succeeded; published assets 9543bc6aa76479e872c0263420872e3e6efd0cf6
identify that source. Local website suites, clean build, SEO and original-checkout
asset checks pass. Only the new data/mappings/assets were synchronized into the
original checkout; unrelated dirty work is preserved. Preparation maps new S:
sources explicitly. Clean release checkout:
S:/tmp/codex/skeb-full-audit-20261102/site-release/.

The permitted server backup/import passed all 8 assets, 3 protected receipts,
grouping/stable replay, exact preview pixels and anonymous original GET/HEAD 404.
Receipts are preserved in private-audits/; permitted-import-result.json is complete.
The existing server policy prohibits importing suyosuyo request 4046159 files.
Its two recovered full-resolution transparent exports remain safely local; policy
and metadata were not changed. Their display previews are permitted and verified
in the gallery. The earlier mixed batch failed preflight because of that policy;
recovered-import-result.json preserves that failure. No original-file public
access was enabled. The local download/export audit is fully complete.

Use three-dot > Download(Separated) and verify each expected navigation. Rapid
clicks can omit alternating files; never infer all attachments from one success.
## complete Skeb attachment audit — gallery recovery, 2026-11-02

Live completed-list reconciliation reached its end: 17 commissions / 43 original
attachments. Each original was downloaded fully from an individually observed raw
button navigation. Forty-two matched existing archived bytes; the differing
amaxa58700 current 100,171,182-byte PSD is preserved separately on S:, alongside
the old D: copy. Missing N2M_nk attachment 4046164-2.psd is recovered on S:.
Both N2M_nk PSDs are flattened; full-resolution lossless PNGs are retained.

All 17 current PSDs were parsed. The exhaustive native pixel/group/composite
export audit added 123 PNGs and reused 40 exact-pixel existing images, with no
failed exports. Adjustment data remains in the original PSD. Finished reusable
exports also include the current amaxa message/clean/transparent versions and
both suyosuyo transparent expressions. These and N2M_nk's message version add
six gallery views; originals and working-layer exports remain private.
Eight accepted requests and one pending request reached their list ends with no
raw download buttons. Skeb converted-download and final reconciliation evidence
is kept in the report directory; consult the final report for completion status.

Recovered originals/finished exports, native layer exports and verification:
S:/Codex/outputs/2026-11-02/skeb-full-audit/.
N2M_nk archive: S:/Codex/outputs/2026-11-02/skeb-4046164/originals/N2M_nk@skeb/.
Clean release checkout: S:/tmp/codex/skeb-full-audit-20261102/site-release/.
Gallery additions pass asset/design/release/deployment checks, production build
and SEO. Deployment and private-import receipts are verified separately before
claiming overall completion. Unrelated original-checkout dirty work is preserved.

For multi-file downloads, use the actual three-dot menu > Download(Separated),
then each File entry individually. Confirm that every clicked file appears in
recorded Document navigation; rapid clicks can omit alternating downloads.
Never count a single successful raw click as all files being archived.
## @N2M_nk work 29 — live gallery verified; second PSD held, 2026-11-02

Saved the first 2304 x 3072 PSD and an identical-pixel lossless PNG physically at
S:/Codex/outputs/2026-11-02/skeb-4046164/originals/N2M_nk@skeb/.
The PSD is flattened, without layer records. Skeb lists two PSDs, but the raw
button and browser download history exposed only the first signed attachment;
the browser download helper timed out. The second PSD is NOT archived. See
archive-verification.json; do not claim this delivery's full archive complete.

Private import passed for both saved files: protected audit/grouping/replay,
exact preview pixels and anonymous original GET/HEAD 404. Import-result.json
and private-audits/ retain evidence. Offline suites passed 16/17/9.
All website regression suites, production build and SEO passed. Source
c346e87380ec8e5265c85a71768e554853573ef4 is deployed; build 41337529237 and
Pages 41337665337 succeeded. Published assets 2f7d095d6180fc506e4996cc5cd1c8214f66d077
identify that source. Fresh portrait asset paths avoid cached rollout-time 404s.
Live normal gallery and viewer show the credit and loaded 480 x 640 thumbnail /
1280 x 1707 main image. All three live WebP hashes match the saved candidates.
No horizontal overflow; observed creator/work links are correct.
Evidence/derivatives: S:/Codex/outputs/2026-11-02/skeb-4046164/.
Scoped source: S:/tmp/codex/skeb-4046164-20261102/site-release/.
The original checkout has only the new gallery entry/mapping/assets synchronized;
unrelated dirty changes are preserved. Reproduce new derivatives with
OKISO_COMMISSION_ROOT=S:/Codex/outputs/2026-11-02/skeb-4046164/originals,
OKISO_GALLERY_SOURCE_PREFIX=n2m-nk and an S: OKISO_GALLERY_OUTPUT_DIR.
## @N2M_nk work 29 — gallery import, 2026-11-02

New completed request 4046164 supplies two 2304 x 3072 PSDs. The first original,
4046164-1.psd (14,249,492 bytes), and its pixel-preserving full-resolution PNG
are verified at S:/Codex/outputs/2026-11-02/skeb-4046164/originals/N2M_nk@skeb/.
The PSD has no layer records; no separate expression/transparent exports exist
in that file. The second PSD is still held: the browser raw action has exposed
only the first attachment navigation. Do not claim the whole delivery archived.

This scoped release adds the credited portrait/chibi gallery card and three
WebP derivatives. All website regressions, production build and SEO checks pass.
Evidence and generated assets: S:/Codex/outputs/2026-11-02/skeb-4046164/.
Release checkout: S:/tmp/codex/skeb-4046164-20261102/site-release/.
Archive/import offline suites pass 16/17/9. Private import and deployed gallery
verification are tracked in the task output receipts; check them before claiming
completion. Original dirty D:/GitHub/site checkout is preserved.
## @Midori_annte23 work 1538 — deployed and verified, 2026-10-31

The user supplied `https://skeb.jp/requests/4068823` and requested the usual full
import. The signed-in delivery is complete and identifies public work 1538 by
@Midori_annte23. It is distinct from the already published Tsumugi delivery.
One observed raw attachment, `4068823-1.psd`, is 2000 x 2000 / 19,642,177 bytes.
It and four native lossless PNG exports are physically archived in
`D:/FOLDERS/Commissions/Bought/OKISO/Midori_annte23@skeb/`. All supplied layers
were inspected; complete artist-message, clean illustration and both transparent
versions are retained. See `COMMISSION-ASSETS.md` and `work-1538.manifest.json`.

Scoped release checkout `S:/tmp/codex/skeb-4068823-20261031/site-release/` starts
from main `125a571f`, preserving the deployed continuous Kaleidos design, COLD
release, Tsumugi entry and unrelated dirty original-checkout work. Its dependency
junction targets the verified S: install with an identical package-lock hash.
Twelve new web images and evidence are physically under
`S:/Codex/outputs/2026-10-31/skeb-4068823/`. The task-local `publish_ordered.py`
uses the existing completion helper/SSH wrapper with PNGs before PSDs, avoiding
the already reproduced last-entry-wins grouping issue. Installed skill/API code
and authentication are unchanged. Archive/owner-API/SSH offline checks pass
16/17/9 without public dummy assets; all five archive hashes and four source
pixel comparisons pass. All 56 website regressions pass (23 design / 25 release /
4 asset / 4 deployment), and the original checkout's four asset checks also pass.

The image-first import passed all five files, protected audit/replay, exact
preview pixels, catalog inclusion and anonymous original GET/HEAD 404 checks.
The PSD/cached PNG pair shares one artwork group; no held or failed files remain.
Final verify-only pass confirms all five assets. IDs: original PSD
`8967db8f51f3398314e83fc55dc87b3b`, cached message PNG
`0cda2b41aab224496e5ddc46198c4452`, clean PNG
`ddde3a56387d0ce8313e823697b353ea`, transparent illustration
`475c54ae6fb72214cac089590244163d`, transparent character
`9bd96ca6dd89b40ebb4da8a0d9a90021`. The catalog is now 119 assets / 107 artwork
cards / 16 artists. Remote staging and protected receipt identities are retained
in `import-result.json`; local receipt copies are in `private-audits/` in the
output folder. The original signed-link/download request scratch was removed.

Source `1931e399adc85ed31ecf0d5a73a1d05561a546a2` is deployed. Production workflow
`41159287060` passed regressions, clean build/typecheck/export and SEO. Pages
rollout `41159426801` passed, publishing asset revision
`04e2fa45d19c2b0a86d42aaf6f726a15f79e6e5c`, whose commit identifies that source.
The normal gallery has 17 works / 79 views. The new card, all four viewer versions
and correct artist/work links were verified live with no horizontal overflow;
all 12 deployed WebPs exactly match candidate hashes. The home art room selects
and loads the credited new portrait. All four art-preview thumbnails decode with
no original links. Hidden-tab thumbnail checks explicitly requested image loading
then restored the normal lazy attributes; foreground lazy-scroll performance is
not claimed. Main-checkout gallery data, source mapping, exporter and S: display
assets also include the scoped import. The existing design and unrelated dirty
work remain preserved. No installed skill/API code, credentials, rights or grants
were modified. Original/full-resolution files are physically on D:; all generated
display assets and verification evidence are physically on S: as listed above.

## continuous Kaleidos design and release refresh - deployed 2026-10-31

The approved continuous-background design is live at https://okiso.net/.
The original Kaleidos crimson-current field remains visible across the core site,
including the open band before the art room. One 640 x 360 renderer pauses for
hidden pages, motion preferences and dialogs, retaining its compiled program.
The latest catalog refresh contains 36 releases, including the October 29
release at https://okiso.net/releases/cold with two tracks and its Spotify link.

Deployed source: `9ac11085f37bfb00e3ec49d4eb9b520f5941d21e`.
Release refresh: https://github.com/okisooo/site/actions/runs/41134467894 (success).
Production checks/export: https://github.com/okisooo/site/actions/runs/41134591999 (success).
Pages rollout: https://github.com/okisooo/site/actions/runs/41134750637 (success).
Published asset revision: `3211fda9454914473b26b1802ed908b2e8b46c7b`.

All 56 scoped regressions pass. Fresh export and SEO audit pass with 44 indexable
pages, 36 linked releases, four noindex routes and 105 available local tracks.
Public home, release listing and new detail page return HTTP 200. Live captures
at 1440 and 390 CSS pixels show no horizontal overflow or broken loaded images.
The detail page has the correct canonical URL, both tracks and streaming link.
A live shader probe confirms one renderer, a fixed background while scrolling,
advancing frames, dialog pause/resume and retained WebGL program. These are
browser viewport checks, not physical-device frame-rate certification.
The native poster's live hash matches the original Kaleidos export.

The release was integrated from current main, preserving newer navigation,
artist-credit, artwork, cover optimization, accessibility and model-data guards.
All 164 protected original-checkout art/download files still match their saved
hashes. The dirty original checkout was not reset. Only its previously clean
release data, slug map and corresponding tests were synchronized to the published
catalog; unrelated private-original/download work remains unpublished.
All four existing font families are now self-hosted with their OFL licenses.

Release source: `S:/tmp/codex/site-deploy-20261031/release/`.
Independent install/build checkout: `S:/tmp/codex/site-deploy-20261031/verify/`.
Physical screenshots, receipts and checks: `S:/Codex/outputs/2026-10-31/site-deploy/`.
The existing localhost:3000 preview serves the independent refreshed export.
The older preparation notes below are historical; this section records rollout.

## approved continuous shader deployment — 2026-10-31

The user approved the continuous-background design and explicitly requested
publication plus a release-catalog update. Prepared a scoped release from current
main (6a56b21a), preserving newer navigation, artist-credit, cover-art, model-data
and accessibility fixes. The original dirty review checkout remains untouched.
No unpublished private-original/download implementation is included.

A hosted refresh found a new title missing its authored readable slug. Added the
`cold` mapping and a regression fixture without changing published addresses.
The catalog test now allows fresh canonical releases without inventing historical
ID-suffixed routes, while validating all existing aliases.

All four existing font families are self-hosted with their OFL licenses. This
removes the observed Google CSS loader failure; font family/weight choices remain
unchanged. The shader algorithm/palette are unchanged, with source formatting
normalized for Git. The integrated candidate passes 56 tests, type checking,
production export and SEO audit. Desktop/phone native captures show the approved
layout, one background field and no overflow. A separate Opus integration review
found and resolved the cover-size and menu-breakpoint issues.

The next commit intentionally skips the automatic push deployment so the hosted
catalog refresh can commit current data first and dispatch the normal, fully
checked deployment once. This does not bypass the production test/build gates.
Final run IDs, live results and catalog counts will be recorded after rollout.

Physical release source: `S:/tmp/codex/site-deploy-20261031/release/`.
Independent all-S: install/build checkout: `S:/tmp/codex/site-deploy-20261031/verify/`.
Evidence: `S:/Codex/outputs/2026-10-31/site-deploy/`.
Local preview now serves the independent build on http://localhost:3000/.

## @Tsumugi0832 work 244 - deployed and verified 2026-10-31

Completed-list reconciliation reached its end: 15 completed commissions, only
@Tsumugi0832 work 244 newly delivered (October 30). Accepted list: 12 unfinished,
none with raw downloads. Two 5000 x 5494 PNGs archived unchanged physically at
`D:/FOLDERS/Commissions/Bought/OKISO/Tsumugi0832@skeb/`: background and transparent.
Both have verified byte hashes, full decoding, private originals and public preview
pixel checks; protected replay and anonymous original GET/HEAD 404 passed.
Archive/owner API/SSH offline suites: 16/17/9 pass. Website regression suites pass.
Scoped candidate `S:/tmp/codex/skeb-import-20261031/site-candidate/` preserves dirty
main checkout. Six web derivatives and evidence are physically at
`S:/Codex/outputs/2026-10-31/skeb-import/`. Source `fb3ddfc2f86893a5cc836843e1b63a576d3241ed` deployed: production workflow `41105919502` and Pages rollout `41106161167` passed. Published asset revision `7d6e967567717d0d35a058dfcc5a292326f82e91` identifies that source. Live gallery card and both 1280 x 1406 viewer versions decode with artist credit; all six live derivative hashes match the candidate. No horizontal overflow. Final preview-catalog verify-only pass confirms both assets, no held/failed files. Evidence is in the output directory. Signed delivery URL scratch was removed after archiving. Gallery now contains 16 works / 75 views.
> read this entire file, then continue the work described below. you have no prior chat history.

# task

## 3punkyou / @3kumini commission — deployed and verified, 2026-10-29

The user requested the usual PC archive and website import for a new delivery.
Completed-list reconciliation reaches its explicit end: 14 works; the only new
one is `https://skeb.jp/@3kumini/works/1011`, request 4119772, completed October 29.
The accepted list also reaches its end: 12 unfinished requests, none with raw
delivery buttons. All thirteen previously completed works already have imports.

Three PSD originals and 12 native lossless PNG exports are archived physically
in `D:/FOLDERS/Commissions/Bought/OKISO/3kumini@skeb/`. Every supplied layer was
inspected. Both collages, artist guide/messages, clean sheet, four chibi views,
phone, snow globe, donuts and background are retained. See `COMMISSION-ASSETS.md`
and the work manifest for the inventory and reproducible exporter. Original files
are unchanged; transparent exports remove only empty alpha margins.

Scoped release checkout `S:/tmp/codex/skeb-import-20261029/site-release/` starts
from current main `c4cfd797`, preserving unrelated dirty work in `D:/GitHub/site`.
The credited gallery/home entry offers 11 views; 27 web derivatives and evidence
are physically in `S:/Codex/outputs/2026-10-29/skeb-import/`. Archive/owner-API/SSH
offline suites pass 16/17/9 without publishing public dummy assets. The initial
three-PSD import passed the protected audit/replay, pixel comparison and original
GET/HEAD 404 checks. Complete publication and live release verification are
recorded below. Clean Linux CI passed production build/export and SEO checks;
the known local Windows cross-drive dependency limitation is not retried.
All 55 local website regressions pass (23 design / 24 release / 4 asset /
4 deployment). All 15 archive hashes and the 12 export pixel regions match their
original sources. Public display uses 27 WebPs totaling 2,195,104 bytes.

The first export publication verified all 15 files but exposed an order-sensitive
grouping defect in the existing administrator CLI: a later ordinary PNG entry
overwrites its earlier PSD pairing (`new Map(entries.map(...))`, last entry wins).
The task-local `reproduce_grouping.py` reproduced all three failures and proved
image-first order fixes them. `publish_ordered.py` then used the same documented
SSH wrapper with PNGs before PSDs. All 15 existing IDs were reused; all three
pairings, protected audit replay, preview pixels and original GET/HEAD 404 checks
pass. No API code, installed skill, credentials, rights or grants were changed.
Preserve `exports-import-result.json` as the failed-run evidence and
`publication-order-fixed.json` as the successful corrected receipt. The ordered
wrapper and export requests remain in `S:/tmp/codex/skeb-import-20261029/` for a
reproducible retry. Do not repeat the unmodified helper's PSD-first ordering for
this manifest. Final verify-only pass also verifies all 15 files, none held/failed.

Raw PSD IDs: `4910be4217ad3980cbc0e2b5f23df0f9`,
`b1b57bec76ffff9345e6e724b85b0fc0`, `a964a817f4d542a430ff208e1f2aa51f`.
All 15 IDs and every remote input/receipt path are retained in the import JSONs;
protected receipt copies are in the output folder's `private-audits/`. Remote
inputs remain under `/home/fedora/backups/commission-downloads/skeb-*/input`.
The public catalog is 112 records / 101 artwork cards / 14 artists. Three exact
PSD/composite pairs share artwork groups; distinct layer exports stay separate.
All 12 new artwork thumbnails decode in the signed-out website with no original
links and no horizontal overflow.

Deployed source `1c99e22789b61e3182e0475db40aaa3bf338be09`. Production workflow
`40836581025` passed regression, clean Linux build/typecheck/export and SEO.
Pages rollout `40836775184` passed with asset revision
`22d6c658b39b004bacfb029763d16cec7bd90c40`, whose commit identifies the source.
Live `/gallery` shows the new credited work first, and all 11 viewer choices
decode at their declared dimensions with observed artist/work links. All 27 live
WebPs match candidate SHA-256 hashes. The live home art-room chooser loads the
new credited collage. No horizontal overflow was observed. Gallery totals are
15 works / 73 views. The main checkout also has the scoped data, mapping, exporter
and display assets; its four asset checks pass and prior dirty work is preserved.
Signed delivery URLs and the private download request were removed from scratch
after successful archiving. Archive files remain physically on D:; generated
display assets and all verification evidence are physically on S: as above.

## kouchanthree commission — deployed and verified, 2026-10-24

The user requested the same full Skeb intake for another new delivery.
Reconciled the completed list to its explicit end: 13 works; new public work
`https://skeb.jp/@kouchanthree/works/18`, request 4046160, completed 17:34 JST.
The accepted list also reaches its end: 13 unfinished requests, none with raw
delivery buttons. The twelve previously completed works were already imported.

Both delivered 2800 x 4977 PNGs are archived unchanged on physical D: in
`D:/FOLDERS/Commissions/Bought/OKISO/kouchanthree@skeb/`. File 1 contains the
artist's thank-you message; file 2 is the supplied clean illustration. No PSD
or further versions are listed. The complete image composition is retained.
See `COMMISSION-ASSETS.md` and `work-18.manifest.json` for the source inventory.

The gallery/home data adds one credited commission first, with both supplied
versions and observed artist/work links. Four new display WebPs and evidence
are physically in `S:/Codex/outputs/2026-10-24/skeb-import-2/`. Scoped release
checkout: `S:/tmp/codex/skeb-import-20261024-2/site-release/`, based on main
`846e12ab`. Unrelated dirty work in `D:/GitHub/site` remains preserved.
Archive/owner-API/SSH offline checks pass 16/17/9 without public dummy assets.
All 55 website regressions pass (23 design / 24 release / 4 asset / 4 deployment).
Production CI will run the clean Linux build/export/typecheck and SEO checks;
the known local Windows cross-drive dependency limitation is not retried.
Private-original/public-preview import passed the protected audits, stable
replay, exact preview-pixel comparison, catalog inclusion and original GET/HEAD
404 checks. Final verify-only pass again verifies both originals, with no held
or failed files. IDs: message `e5cf78fa13ca966ebc73c9f39227cdc8`, clean
`d53ff892c881d050d02fe7a399d1e225`. The catalog now has 97 private-original/
preview records / 89 artwork cards / 13 artists. Both new thumbnails decode
in the public page, with no original links or horizontal overflow.

Deployed source `ca2438e5641935c0329743f18b076ff99d4a04a8`. Production workflow
`40091907165` passed regressions, clean Linux build/typecheck/export and SEO.
Pages rollout `40091982991` passed, publishing asset revision
`032a3bd4794fe3ad9aac9bc245807bc8408b8d86`; its commit identifies that source.
The normal live gallery has 14 works / 62 versions. Its new thumbnail and both
viewer images decode, with observed creator/work links, correct labels and no
horizontal overflow. All four live WebPs match the candidate SHA-256 hashes.
The live homepage art-room chooser selects this work and loads its credited
illustration with no overflow. Main-checkout data, mapping and display assets
also include this scoped import; its four asset checks pass, and preexisting
dirty files remain untouched.

Evidence and private receipt copies are in the S: output folder above.
`import-result.json` retains both remote input/audit identities; remote inputs
remain under `/home/fedora/backups/commission-downloads/skeb-*/input` and local
protected copies are in `private-audits/`. Signed-link and private request scratch
was removed after successful archive/publication verification. Originals remain
on physical D:; no credentials, rights, grants or API code were changed.

## pen / @pen_117 commission — deployed and verified, 2026-10-24

The user requested downloading the new Skeb delivery, publishing it and updating
website art assets. Signed-in completed-list reconciliation reaches its explicit
end: 12 completed works; pen_117 work 241 is the new delivery. The accepted list
also reaches its end: 14 unfinished requests, none with a raw delivery button.

Request 4119838 has two 1666 x 2500 PNGs and one PSD. All originals and three
native-resolution transparent layer exports are saved physically in
`D:/FOLDERS/Commissions/Bought/OKISO/pen_117@skeb/`. See `COMMISSION-ASSETS.md`
and `work-241.manifest.json` for the six-file inventory and reproduction steps.
The original import passed protected audit/replay, preview pixel comparison,
catalog inclusion and anonymous original GET/HEAD 404 checks. Export publication
also passed for all six archive files, with no held or failed files.
Archive/owner-API/SSH offline suites pass
16/17/9 checks without publishing dummy assets.

The gallery data now puts pen first, with observed creator/work links and framed,
transparent and line-art views; the homepage art room consumes this data too.
Eight new display WebPs include the current 960px art-room derivatives. Canonical
web assets and evidence are physically under
`S:/Codex/outputs/2026-10-24/skeb-import/`; the clean release checkout is
`S:/tmp/codex/skeb-import-20261024/site-release/`, based on main `8048c6b5`.
Unrelated dirty private-page work in `D:/GitHub/site` remains preserved.
All 55 website regressions pass (23 design / 24 release / 4 asset / 4 deployment).
The local S: build hit the known Windows cross-drive dependency-junction error
(`./D:/GitHub/site/node_modules/next/dist/client/...`); production CI must pass
its clean Linux build/export and SEO checks before publishing. The live preview
catalog now contains 95 records / 87 artwork cards / 12 artists.
Source `040d4749d27ba4d9b11f5758766debd9df057d0f` is deployed. Production workflow
`40003284459` passed regressions, clean Linux build/typecheck/export and SEO
(43 indexable pages / 35 releases / 4 noindex routes / 105 local tracks).
Pages rollout `40003436665` succeeded with asset revision
`1d695161141604fe9bd33e3779bec73606806b78`, whose commit identifies that source.

The normal live gallery has 13 works / 60 versions. The new thumbnail and all
three viewer images decode with correct dimensions, labels and observed artist/
work links; desktop has no horizontal overflow. All eight deployed WebPs match
candidate SHA-256 hashes. The served homepage contains the same new art-room
entry. All five new preview-catalog thumbnails decode, with no original links.
Final verify-only pass checks all six archive records, exact preview pixels and
anonymous original GET/HEAD 404. No held or failed files. Reproducing the three
layer exports yields identical decoded RGBA pixels; original bytes are unchanged.

Verified original IDs: `777650733ae57d3002149330136e5429`,
`b51bab632bcc7b707c8aa28ab67a9d44`, `f211e00035ec9d922f7c29f0ca4cdd11`.
Export IDs: `155463e32295939fe89ea25c1d53ed39`,
`5cc2e255e59dcc2d01f0d1c082bf9ea0`, `27d89dacba191047e1bcb8206021ffe1`.
Import results retain every remote staging path and protected receipt name;
receipt copies are in the evidence folder's `private-audits/`. Remote inputs
remain under `/home/fedora/backups/commission-downloads/skeb-*/input`.
Private signed-link/network scratch was removed after successful archiving.
The main checkout also has the scoped new data, script and display assets, with
its prior dirty work preserved; its four asset checks pass. Browser screenshots
timed out with `os error 10060`; no successful screenshot is claimed. The decoded
live browser/HTTP evidence above is retained in JSON.

## /downloads thumbnails — deployed 2026-10-23

owner approved merging and deploying ("merge and do whatever"). website #8
(`79d4e59`, the polish pass below) and #9 (`12c653a`, versioned thumbnail urls)
deployed through the pages workflow. api #11 (`00f84eb`) adds sharp-rendered webp
thumbnails at `/api/commission-downloads/assets/<id>/thumbnail?w=480|960` with the
same access rules as `/preview`. okiso-stack #22 (`a0f1b8e`) bumped the okiso-api
pin and let caddy's public commission matcher reach `thumbnail` (get/head only).
the stack deploy passed every step through the smoke test; only the pre-existing
"check live cobalt downloads" step stayed red. live checks: the listing sends
`thumbnailWidths` and 89 `thumbnailVersion`s; anonymous thumbnails return 200
webp with `private, max-age=86400`; originals stay 404 and `/manage` still goes
to authelia. in chrome, /downloads loads all 82 cards from thumbnails: 2.7 mb of
images instead of ~33 mb, cls 0, no errors at 390 and 1440. the gitguardian pr
check on okisooo/api stays red for main's fake test passwords until the owner
adds a dashboard path exclusion; the repo `.gitguardian.yaml` covers ggshield only.

## editorial polish pass — deployed 2026-10-23 as #8

the user asked for a more polished, faster site on phone and desktop. branch
`claude/festive-cerf-pvi6u0` added 28 polish commits on `2dd00a4` (including the
merged runtime-performance lane, `d933e4c` / `5bac57d`) and 14 `fix(review): …`
commits from an independent review. this polishes the approved white/red editorial
system; it is not a new theme. the owner approved the merge, and it is live.

- shell: the nav fits 701-920px (roomier from 801px); the inner-page nav floats as a
  rounded panel; the phone menu closes on escape, an outside tap or leaving the phone
  layout, and locks page scroll while open; the footer has one rule and no dead space
  (no 'replay opening' under reduced motion); the player respects safe areas, has
  touch-safe mute and keyboard seek steps; focus rings are deep red; touch targets are
  44px; hovers are gated to `(hover: hover)`, the cursor page included; the skip link
  is editorial and keeps the logo in the tab order.
- phone cover: the wordmark meets the character, clear cover links, tap-safe opening.
  the rotating page mark is hidden on phone pages (it sat behind headings).
- performance: lenis runs on demand without the gsap bridge, and the footer waves idle
  at 30 fps. hls.js loads only for playlist sources. core routes fetch only archivo and
  geist mono. favicon resizes (`icon-32/96/180/192.png`) replace the 286 kb icon.
  spotify covers use their 64/300/640 variants with an `i.scdn.co` preconnect.
- watch section: the feed, twitch status and discord presence load on an idle moment
  after page load (or when the section is within two screens), so a jump to #watch
  lands complete; the player and twitch embed mount only within 400px of the section
  or on request, so tall screens no longer load hls.js at first paint. on phones the
  frame and column hold their size until the player mounts. the discord card stays
  mounted when presence goes live, so an open profile dialog survives.
- hero 3d: still the deliberate exception. it now waits for load, the end of the
  opening and an idle moment, and is skipped for save-data, 2g/3g, under 4 gb memory,
  or refused webgl. the vrm fetch is low priority. studio progress uses
  `src/data/characterModel.ts` bytes; update it whenever `prepare-vrm.mjs` regenerates
  the model, or `test:assets` fails.
- art room: 40 960px `-mid.webp` / `-960.webp` resizes of existing gallery files feed
  the srcset, made with `npx tsx scripts/prepare-gallery-mids.mts`; `test:assets` fails
  if a still wider than 1100px has none. no new art. the phone chooser is one swipeable
  row: keyboard focus scrolls a chip fully into view, chips show the artist name (the
  full credit stays in the sheet bar, caption and pager). the reel's pause rule no
  longer depends on `:has()`.
- pages:
  - /upcoming: sleeve plus the vault folder.
  - /about: the channels card (the tablet watch-links grid no longer leaks into it).
  - 404: a latest-releases row and its own title.
  - /releases: a red count and the shared search field; card meta fits at 360px.
  - release detail: actions first, numbered tracks, sticky art, one element per lyric
    line (still server-rendered; `scripts/audit-seo.ts` compares the markup with tags
    stripped). a pressed play button scrolls clear of the player bar.
  - vault: editorial type without framer-motion, a steady loading state, hover tint on
    project rows, and a clean meta break below 390px.
  - /downloads: sleeve cards, lazy previews, error and retry with neutral copy.
  - /gallery: a steady first paint.
- verified locally: `tsc --noEmit`; test:design 22/22, test:releases 24/24, test:assets
  4/4, test:deployment 4/4; production export; audit:seo (43 indexable pages, 35 linked
  releases, 4 noindex routes, 105 local tracks). seo head, json-ld, canonicals,
  sitemap and robots match the pre-polish export except the 404 title. headless chrome
  at 360/390/820/1024/1440: no horizontal overflow or page errors; jumping to #watch
  measures ~0 layout shift at 360, 390, 1024 and 1440, as does a fast phone scroll.
- owner decisions 2026-10-23: the 3d hero stays on capable phones; the real twitch
  channel is okiso7 (live check and embed now match the links); /downloads is titled
  "art previews" like the nav; /upcoming drops its repeated "no release dates" line;
  backend thumbnails for /downloads previews were approved and are live.
  still open: art-room tour length and release-card arrow chips on touch screens.
  the deployment workflow must still confirm build, export and seo before release.
- stale notes, not yet updated: `docs/ART-AND-CHARACTER-REVIEW.md` (hero model timing)
  and the "local review" numbers in `docs/EDITORIAL-DIRECTION.md`.

## yoshiRAS888 gallery import — release 2026-10-16

the user authorized deployment of the new commission in `/gallery`. the preview
catalog import was already verified as asset `2d1b68acb2f693aff410739c3b8a1bd8`;
the separate static gallery now includes the credited portrait and mascot with a
1280 x 889 WebP and 480 x 334 thumbnail. the hidden Skeb request has no public work
link, so gallery attribution uses the observed creator profile. originals stay
private in `D:/FOLDERS/Commissions/Bought/OKISO/yoshiRAS888@skeb/`; web derivatives
and import evidence are physically under `S:/Codex/outputs/2026-10-16/`.
local asset/design/release/deployment checks pass (4/21/22/4). GitHub's existing
deployment workflow must confirm the full build/export and SEO checks, followed
by live gallery image/viewer verification. this scoped release excludes unrelated
private-gallery/downloads work from the user's main checkout. preview-only policy
supersedes historical original-download permissions described below.

## Grouped public downloads and persisted publication — deployed 2026-10-11

Current live page: https://okiso.net/downloads (https://oki.so/downloads redirects there). Website dff055ec / API 5bbbad1 / stack fe26bb9. Deploy workflow 38105304503 and Pages rollout 38105432695 succeeded. Existing design is retained: 81 artwork cards, 86 files, 10 artists, 8 PSD downloads. Five PSD/image pairs were grouped only after matching decoded composite pixels from the same commissioned work; other variants stay distinct. Every download retains its original filename, extension and size. Reference access grants no merchandise/redistribution rights.

The fixed-ID bootstrap is now superseded by owner-managed downloads-publication.json in the existing private volume. It contains the same 86 already approved files. Future owner publications merge entries through the authenticated /api/commission-downloads/manage/publication endpoint and need no deployment. Private draft collection membership is independent. No new uploads/grants/invitations, credential extraction, proxy changes or other service restarts occurred. Private catalog, originals route, environment and mounts remained unchanged. 64 MiB ceiling unchanged; two oversized PSDs remain held.

API image: okiso-commission-downloads:20261011-dynamic-2fb028229e01. Code rollback: /home/fedora/backups/commission-downloads/20261011-dynamic/rollback.sh. Tests: API access/persistence tests and compile, eight synthetic Skeb integration tests, frontend grouping tests, existing website suites, production build/export and SEO audit passed. Build skips lint per existing configuration. Fresh signed-out Chrome verified all 81 thumbnails, 86 unique file links, 5 paired cards and 8 PSD buttons on desktop/mobile, without overflow, page exceptions or failed API reads. Native PSD and PNG browser downloads completed and matched imported hashes. The installed helper's read-only live check also verified two already approved public originals/previews without upload or owner authentication.

Evidence: S:/SymLinks/AppDataRelocated/Temp/okiso-private-local/GROUPED-DOWNLOADS-BROWSER-VERIFIED.json, GROUPED-DOWNLOADS-DESKTOP.png, GROUPED-DOWNLOADS-MOBILE.png, DYNAMIC-PUBLICATION-DEPLOYMENT-RECEIPT.json, SKEB-LIVE-VERIFY-ONLY.json. Installed skill ownership has been handed off to a separate task; this website/API task has stopped modifying it.


## Public downloads — deployed and signed-out verified (2026-10-11)

Explicit approval to publish all 86 uploaded originals/PSDs was confirmed at 2026-10-11 01:30:25 UTC, after the assistant explicitly described public downloading/redistribution. This supersedes the earlier publication-pending notes only for these 86 assets. The 128 MiB increase and two oversized held PSDs remain unapproved and untouched.

Live: https://okiso.net/downloads; https://oki.so/downloads redirects there. Existing editorial layout, navigation, Archivo typography, colors and gallery heading are reused. Individual native attachment downloads retain original filenames/extensions and sizes. No visitor login, link secret, expiration or ZIP is required. The short reference notice and downloads-page content-terms dialog do not confer merchandise or redistribution rights. Recorded rights remain unknown.

Public reads require the enabled fixed 86-ID selection and continued membership in its approved collection. Future private collection additions remain inaccessible automatically; owner write/admin endpoints and unrelated records retain existing authentication. Public catalog omits private request briefs, evidence, notes and storage paths. Originals remain in the existing volume, outside static exports/Git. No credential was extracted, no invitation or Kowa message sent, and no real-file upload was performed in this publication step.

Source: website 6de39f0c, API 81c6b3b, stack 385c7ff. Website workflow 38102516618 and Pages rollout 38102648755 succeeded; published assets 65fd0cc0. Focused API image okiso-commission-downloads:20261011-c4783acf4b0b preserves live unrelated code. Only the API public-read flag and exact GET/HEAD Caddy matcher changed; existing private catalog, mounts and originals route hash are unchanged. Durable rollback: /home/fedora/backups/commission-downloads/20261011-public/rollback.sh. Source pins were pushed with broad stack CI skipped because only the API/proxy were rolled out.

Checks: public route regression plus existing originals owner/expiry/revocation tests and API compile pass; all four existing website suites, production build/typecheck/export and SEO audit pass. The build skips lint by existing configuration. Signed-out live HTTP verified all 86 original headers and filenames/sizes, correct website CORS, exact representative PSD/PNG hashes and denial of private originals/storage indexes/file routes. Fresh signed-out Chrome rendered all 86 real thumbnails, 10 artists and 86 download links at desktop/mobile sizes, with zero page exceptions, failed API reads or horizontal overflow. Native browser downloads completed for 3836091-3.psd (4,039,171 bytes) and 4029552-1-Chara1-open-smile-no-message.png (1,176,030 bytes); both SHA-256 values match imported originals.

Evidence at S:/SymLinks/AppDataRelocated/Temp/okiso-private-local/: PUBLIC-DOWNLOADS-HTTP-VERIFIED.json, PUBLIC-DOWNLOADS-BROWSER-VERIFIED.json, PUBLIC-DOWNLOADS-DESKTOP.png, PUBLIC-DOWNLOADS-MOBILE.png and PUBLIC-DOWNLOADS-DEPLOYMENT-RECEIPT.json. The Python urllib verification client was denied 403 by the external edge; the established HTTP client and real signed-out Chrome verified successfully without changing edge policy.

## Approved private API and partial all-Skeb import

Production API f7883ca / stack source pin 8ac4f86 now implement private originals,
64 MiB uploads and SHA-256 idempotent owner imports. One owner-only Kowa draft
contains 86 originals plus previews; 86 hashes verified, no duplicate records or
grants. Two oversized PSDs remain held locally. Public media query filters now
exclude private storage. Authelia and public website exposure are unchanged;
website feature changes remain local/unpublished. See PRIVATE-ORIGINALS.md and
S:/SymLinks/AppDataRelocated/Temp/okiso-private-local/ALL-SKEB-UPLOAD-MANIFEST.md.

## Initial private originals / local implementation — 2026-10-11

Implemented `/gallery/private` with the existing editorial design and a private
`/api/originals` router in `D:/GitHub/okiso-stack/okiso-api`. Reuses Vault login,
owner management, explicit unknown reference/merchandise rights, selected private
collections and expiring/revocable account grants. Previews and originals are
authenticated on every request; public gallery/catalog exposure is unchanged.
No real originals, persistent grants, invitations or production changes made.
Full checkout production build/export and SEO audit passed. The built UI passed
dummy original/preview uploads and metadata edits; API access-control tests pass.
CDP browser filesystem downloads remain unverified (plain Blob control canceled),
while authenticated API download byte equality passes.
Added local no-account collection bearer links alongside account grants. Tokens
are hashed, collection-scoped, expiring and revocable; management stays owner-only.
Dummy scope/expiry/revocation tests, typechecks, full build/export and SEO pass.
Authorized read-only commission inspection produced a candidate list outside Git
on S:. No real-file import/sharing or production proxy/auth changes were made.
Read `PRIVATE-ORIGINALS.md` for testing, storage and pending rollout decisions.


## readable release URLs — 2026-10-09

User requested removing random URL suffixes sitewide. All 35 release slugs now
use readable titles (including authored equivalents for titles stripped by the
old formatter). Catalog sync assigns stable slugs after merging and preserves
already published routes even when titles/provider IDs change. Future genuine
collisions use meaningful dates rather than IDs. No release copy/media changed.
The 35 previous addresses and 17 verified older aliases now point directly to
clean targets, with query/fragment preservation and a non-JavaScript fallback.
Canonicals, structured data, every release-link consumer and the 43-page sitemap
follow the clean catalog data. See `CANONICAL-URL-ROUTING.md` for the contract.
Local verification: all 48 regression tests, production build/typecheck and
exported SEO checks passed (43 indexable pages / 35 releases / 52 release aliases).
Migration checks also verified every non-URL catalog field unchanged against
pre-migration `c6611ebf`. Fifty exported HTML pages have no obsolete release links.
Published source `8ef0aac4` to main. Deployment `37892848116` and Pages rollout
`37893046519` succeeded, publishing assets `4a403e8f`.
Remote guard `37893307874` passed all 2,231 URL checks / 43 sitemap pages with
zero failures or transport retries; SEO crawl: 43 pages / 163 resources / zero issues.
The local URL crawl had two HTTP connection timeouts; both affected paths passed
the focused recheck with the exact expected 301/query-preserving destination.
Keep the original report; this is not a claim of repairing the network.
Chrome verifies an old `oki.so` release link reaches the readable main-domain URL,
preserving multiple query parameters, encoded values and a fragment.
Google accepted the refreshed sitemap (Success / 43 pages) and priority indexing
requests for `/releases/onthelow` and `/releases/vessel-for-obsession`.
Indexing/ranking is not guaranteed; both clean URLs were initially unknown to Google.
Follow-up source `f8a0e2e0` protects authored title lookup from inherited object keys;
deployment `37894125162` and Pages rollout `37894319098` passed, publishing `4327d904`.
The final remote build repeated all 48 checks, production typecheck and exported SEO audit.
Evidence/scratch: `S:/Codex/outputs/2026-10-09/clean-release-urls/` and
`S:/tmp/codex/clean-release-urls-20261009/`.

## old flcollab relay — retired / 2026-10-09

User paused flcollab and authorized retiring the old VPS relay; they will handle
the app's replacement relay setup themselves. Stack source `481a8ae` removed only
the relay service and its Caddy certificate/HTTP blocks, preserving concurrent
cobalt/openclaw updates. Guarded deployment `37870774030` succeeded.
The existing relay container is stopped with restart policy `no`, renewal timer
disabled/inactive, and TCP/UDP 8443 closed in runtime/permanent firewalld with no
remaining listener. Container/image/configuration and certificate data are retained.
Both dedicated DNS-only relay A records were removed with restoration details saved.
The `oki.so` exposure warning is gone. `okiso.net` still has its separate intentional
DNS-only upload record; do not proxy it blindly or claim the VPS IP is now secret.
Website redirects, API health, auth and ntfy checks passed; flcollab client code was
not modified. Evidence: `S:/Codex/outputs/2026-10-09/relay-retirement/`; local rollback
copies: `S:/tmp/codex/relay-retire-20261009/rollback/`. See the stack repository's
`iroh-relay/README.md` for the inactive status and scoped restoration cautions.

## canonical domains and google indexing — 2026-10-09

User authorized fixing URLs permanently and handling Google indexing; release-page
content remains deferred. Read `CANONICAL-URL-ROUTING.md` for the production contract,
deployed Cloudflare rule identifiers and ongoing checks before changing domain routing.
The canonical website remains `https://okiso.net`; `oki.so` remains the branded
redirect. Hosting is still GitHub Pages behind Cloudflare, not Cloudflare Pages.

Both zones now normalize trailing slashes, `.html`, nested `index.html` and homepage
index aliases using permanent edge redirects with encoded queries preserved. The main
www rule also removes an unnecessary HTTP/www redirect hop. Rules apply to future paths,
only apex/www GET/HEAD; service subdomain routing and mail records were preserved.
Crawler-only noindex headers now exclude auth/api on both domains and the main web manifest.
All five remain 200. Current public pages remain indexable. Unknown/removed pages retain 404.

Live verification: 2,086 checks passed across 43 sitemap pages, including all host/scheme
combinations and 18 verified legacy migrations. Eight transport failures succeeded on
the single bounded retry; this is not a claim of a network repair. The complete live SEO
crawl also passed: 43 pages / 163 resources, no issues. The final guard adds the five
verified crawler exclusions and runs daily through `verify-live-urls.yml`, saving reports
and failing on regressions. Evidence: `S:/Codex/outputs/2026-10-09/domain-seo/`.

Search Console's October 4 report shows 14 indexed / 53 excluded. The 19 old 404 examples
include 11 already restored catalog aliases, seven removed releases without current
equivalents, and Cloudflare's email-protection endpoint. Do not invent redirects for
removed music. The duplicate is auth, and crawled-not-indexed examples are api and the
manifest; all now have explicit noindex headers. The sitemap was resubmitted October 9,
status Success, 43 discovered pages. Google accepted priority indexing requests for
`/gallery`, `/releases/onthelow-1vH03l` and `/rouge-noir`; acceptance is not indexing completion.
URL Inspection confirms `/about`, `/links`, `/cursor` and VESSEL FOR OBSESSION are indexed.
Cursor's user-declared and Google-selected canonical agree. Release copy was not changed.
`sc-domain:oki.so` was added and Google confirmed Ownership verified using a new
apex TXT record; public DNS also shows the verification value and the existing SPF.
Keep the verification record. No alias sitemap or change-of-address request was submitted.
Published source `a81a439d` to main. Deployment `37830834409` passed the website
regressions, production build/types and exported SEO audit; Pages rollout `37831142373`
succeeded, publishing assets `78515f38`. The first daily guard `37830834245` passed:
2,091 checks / 43 sitemap pages / zero failures and zero transport retries; accompanying
SEO crawl: 43 pages / 163 resources / zero issues. Its original JSON reports are saved
in the evidence folder's `remote-guard/`. URL Inspection also confirms `/upcoming` indexed.
The post-rollout live SEO crawl passed again: 43 pages / 163 resources / zero issues.

## lina / @nanashinolina commission — deployed / 2026-10-09

User authorized downloading request 4070361 and putting it on the website.
Public work 32 completed October 8 and contains five verified originals: four
2894x4093 PNGs and one PSD. All five PSD layers were visually inspected; four
artwork layers supply clean/message collages, a full body and a portrait with
mascot. There are no additional expressions. Nine decoded/hashed archive records
cover originals plus four native-resolution lossless exports, with profiles and
alpha retained. Physical archive:
`D:/FOLDERS/Commissions/Bought/OKISO/nanashinolina@skeb/`.
User clarified that this skill's D: archive destination is explicitly allowed.
On October 9, both this artist folder and OTORIxxx were restored as physical D:
folders. All 33 files, including manifests, matched their copied SHA-256 hashes
before the junctions were replaced and the old S: copies removed. The skill now
records this exception. Website derivatives, review evidence and scratch stay on S:.

Gallery/home now have 11 commissions / 56 pieces. The new commission is first,
with four credited choices and the public creator/work links. Eight WebPs use
the existing S: gallery junction. Reproducible export/preparation scripts and
the inventory are documented in `COMMISSION-ASSETS.md`.
Verified: production build/typecheck, all 43 website regression checks, exported
SEO audit (43 indexable pages / 35 releases), 16 archive-helper checks and all nine
archive hashes/byte counts. Chrome loads all four selected images with matching
labels and verified artist/work links. Desktop, 390x844 gallery/viewer and phone
home checks have no horizontal overflow. Evidence is in the S: task output folder.
Published source `ed94f1de` to main under this request. Deployment `37821583948`
passed the remote regression checks, production build/typecheck and SEO audit,
publishing assets `b81fd58a`. Pages rollout `37821871168` succeeded. Plain live
`https://okiso.net/gallery` shows 11 commissions and all four new images load
with matching selected labels and verified artist/work links. Live evidence:
`gallery-live.png` and `live-checks.json` in the same S: output folder.

Multi-file download: promptly capture each resulting attachment tab URL and
return to the delivery page with Back between files. Leaving Chrome's attachment
error page open interrupted this delivery after two files; returning between
attachments allowed all five observed links to be captured without settings,
credentials, preview substitution or invented URLs. Private signed-link inputs
were removed after saving. The existing user Chrome tab was restored to the
request page; no tabs were created, grouped, moved or closed. Temporary phone
viewport overrides were reset. The local static preview remains on localhost:3000.

## OTORIxxx commission — deployed / 2026-10-05

User authorized downloading the new delivery and putting it on the website.
Request 4043266 / public work 37 has three verified originals: an 800x800 GIF
(100 frames, 4000ms loop), a 6668x6668 diary-collage PSD and a 5667x9029 asset-sheet
PSD. The archive is physically stored in
`D:/FOLDERS/Commissions/Bought/OKISO/OTORIxxx@skeb/` (restored from the former S:
junction on October 9 after the user's storage clarification).
`converted/` has 19 lossless native-resolution exports; the manifest hashes all
22 files. Complete art/messages and reusable transparent pieces are retained.
See `COMMISSION-ASSETS.md` for the inventory and reproducible export commands.

The gallery and homepage now have 10 commissions / 52 pieces. OTORIxxx is first,
with 20 selectable views and verified creator/work links. All 20 images load in
Chrome; animation play/pause switches correctly, and 390x844 gallery/viewer/home
checks have no horizontal overflow. Production build/typecheck, all 43 existing
website checks, exported SEO checks and 16 archive-helper checks pass.
Review evidence: `S:/Codex/outputs/2026-10-05/skeb-otori/`.
Published source `c4c31616` to main under this request. Deployment `37217490030`
and Pages rollout `37217606880` succeeded, publishing assets `d1b6e384`.
Plain live `https://okiso.net/gallery` shows 10 commissions. All 20 new choices
load with the selected labels and verified artist/work links. Live evidence:
`gallery-live.png` and `live-checks.json` in the same S: output folder.

Build storage correction: `.next` now resolves to
`S:/tmp/codex/skeb-otori-20261005/.next`; use process-local
`NODE_PATH=D:/GitHub/site/node_modules` for dependencies required by that cache.
Always set `OKISO_EXPORT_DIR=build/site`: Next replaces an `out` junction when
using its default export destination. `build/site` and the `out` preview alias
resolve to `S:/tmp/codex/site-seo-design-20260905/export-root/site`.
Earlier generated builds were copied, hash-verified and preserved on S: before
redirecting their paths. No original source/configuration or browser profile moved.

## homepage hero: smirk close-up — deployed / 2026-10-03

The hero now shows the "smirk" pose (`src/data/characterSmirkPose.json`), modelled on a
user-supplied reference: body turned ~20°, knuckles at the jaw with the elbow out wide for
the oversized sleeve, chin down, eyes locked on the camera (`vrm.lookAt.target`),
narrowed eyes and a one-sided smirk (ARKit blendshapes in `SMIRK_FACE`). Camera:
`HERO_SMIRK` in CharacterStudio — 24° FOV, 30° below the face looking up; phones get their
own distance/offset. The 3d viewer opens on the smirk with a "close-up" framing (plus
full figure / portrait, at ease / wave). The peace sign was removed entirely on user
request (2026-10-03): its pose JSON, finger-idle clip, tests and `hero_character.png`.

Gotchas fixed: OrbitControls' maxPolarAngle silently clamped the low camera back to eye
level (now lifted for the smirk); the hero canvas used to be 65% wide and fixed-height, so
the close-up cut his sleeves and body in hard lines — `.ed-character` now spans the cover
edge to edge (same centres as before) and at least its full height, and the camera keeps
his scale/position via `--hero-base`. The still fallback is now `hero-smirk.webp` /
`hero-smirk-phone.webp` rendered from the live hero, sized by `--hero-base` so the load-in
crossfade is seamless (`hero_character.png` is no longer referenced).

## free cursor page — /cursor / 2026-10-02

kateko's VGen commission (COMM#D8PK9IMBHJEC, "OKISO's Custom Cursor Set") is archived at
`D:/FOLDERS/Commissions/Bought/OKISO/kateko@vgen/` (`Cursor.zip` + `extracted/`, plus
`promo/` social clips: square + story MP4/PNG and the link-preview card, with their
render scripts in `promo/source/`). 17 animated 256px `.ani` cursors (12 frames,
100ms), `install.inf` scheme "Okiso", and a 32px sprite delivered as a 1600px GIF.
Artist terms: use anywhere, no selling.

Route renamed from /cursors (a postbuild meta-refresh keeps the old link working).
`python scripts/prepare-cursor-assets.py` rebuilds `public/cursor/okiso/` and
`src/data/okisoCursors.json`; `public/social/cursor-v1.jpg` comes from the promo
renderer. Pixel art: nearest-neighbour, integer scales only, no rotation. The page
wears the set, has stats, floating animated pointers, copy-link/X/Bluesky share.

## home commissions, hero pose & shading — local candidate / 2026-10-01

User: most commissions weren't visible from the home page; the hero's peace sign
looked crooked and flat. Keep the design language, make it nicer.

- `ArtRoom` now reads `galleryWorks` (all 9 commissions / 32 pieces, newest first)
  instead of the 3-item `commissionArt`. New: a slow contact-sheet reel of every
  piece (round-robin by version, pauses off-screen/on hover/reduced motion, click
  opens the piece), a 3-column commission grid, per-work version chips, skeb link.
  New gallery entries appear on the home page automatically.
- `/gallery` is now Pinterest-style masonry: `packColumns` drops each work into the
  shortest column by its aspect ratio (4 columns >=1180px, 3 mid, 2 phones); images
  keep their natural shape instead of a 4:5 letterbox.
- Art room auto-tours (2026-10-02): every 3s the next version, then the next
  commission; images decode before swapping. Any manual pick, version chip, arrow
  or closing the full view holds 10s. Pauses off-screen, on mouse hover, while the
  full view is open, and with reduced/paused ambient motion. Red timer bar on card.
- Hero commission wall: 5x2 on desktop (adds ObakenoPerutan), first 9 on phones.
- Hero pose re-authored from scratch (`characterReachPose.json`): V beside the
  cheek with palm out, ring/little curled under the thumb, relaxed right arm,
  contrapposto. Phones use `COMPACT_REACH` (elbow tucked, V by the chin).
  Removed the tilted camera `up` vector and the absolute head/chest/hips idle
  writes that overwrote the pose; idle motion now layers on the rest pose.
  The Overte-derived pose and its notice/license files were removed.
- Cel shading in `shadeCharacter`: lavender shade colors, toony .92, faint red
  parametric rim on hair/cloth, face left flat; key light moved front-left.
- Pose authoring method: model space faces -Z, character left = -X; aim bones by
  direction + palm normal, then dump normalized quaternions.

Verified: typecheck, 18 design + 4 asset tests, production build, headless Chrome
desktop 1440x900 and 390x844 (no horizontal overflow), 3d studio dialog.
Not committed or deployed. Discord badge changes below remain separate.

## ObakenoPerutan commission — deployed / 2026-10-01

Request 4070366 / public work 14 is complete. The 4559x3950 original PSD and
Skeb composite are preserved under
`D:/FOLDERS/Commissions/Bought/OKISO/ObakenoPerutan@skeb/`.
`converted/` has both full-resolution collages, five native-resolution transparent
character illustrations, and the verified Skeb composite copy. Nine records in
`work-14.manifest.json` cover the PSD and eight converted files, with hashes,
decoded dimensions and ICC metadata. All seven supplied PSD layers were visually
inspected; no additional expression/outline layers exist. Artist-message and
artist-supplied message-free collages are both retained without repainting.

Gallery has 9 commissions / 32 versions, including seven new credited choices.
Fourteen WebPs live through the existing `public/art/gallery` S: junction.
Reproducible export/preparation scripts and inventory are in `COMMISSION-ASSETS.md`.
Local production build/typecheck, all 43 website checks, exported SEO audit and
16 archive-helper tests pass. Desktop and 390x844 Chrome checks load all seven
choices, preserve artist/work links, and show no horizontal overflow; observed
warnings came from browser extensions. Screenshots:
`S:/Codex/outputs/2026-09-30/skeb-4070366/gallery-desktop.png` and `gallery-phone.png`.
Source `b6729cfa` was pushed to main under the user's request to put it on the site.
Deployment `36734182308` and Pages rollout `36734353061` both succeeded, with
published asset commit `d52ac798`. Plain live `https://okiso.net/gallery` shows
9 commissions and all seven new versions load with matching selected labels.
Live screenshot and checks: `gallery-live.png` and `live-checks.json` in the
same output folder. Direct Python HTTP checking received 403; no live-byte hash
claim is made. Chrome verified the actual published images.

Browser tooling repair: the running Codex 26.928.2636 app expected bundled Browser
26.928.21956, absent from cache. Restored the matching unmodified bundle from that
installed app, verified the service hash, and reset the failed JS kernel (its import
failure was cached). Existing signed-in Chrome reconnected and the actual Skeb
download worked. Chrome itself, its profile and native host were not restarted or
modified. Private signed-link input was removed after original verification.
The plugin automatically grouped its newly created gallery tab; existing user
tabs were not moved. Gallery tab is marked to remain open. Scratch cleanup was
rejected as blocked by policy; retained temporary files were not deleted via
another route, and the local preview remains available on localhost:3000.

## discord profile badges — deployed 2026-10-02 (built 2026-09-30)

The card and expanded profile now combine the public Discord flags from Lanyard,
the owner's Vencord badges fetched at mount and every 30 minutes, and seven
manual profile-only badges matched to the supplied screenshot. Manual artwork:
Nitro ruby, 18-month boost, legacy username, completed quest, Last Meadow Online,
Orbs Apprentice, and gifting legend. Follow-up owner screenshots confirm Completed
a Quest, Last Meadow Online level 100, Orbs Apprentice, and Gifting Legend; the
tooltips now include the confirmed level and gifting tier. Tooltips intentionally
omit unverified subscription dates, old discriminator, and gift counts. Nitro and
boost artwork tiers remain visual matches to the small original screenshot.
Assets use a pinned badge-catalog revision. Vencord remains a live optional feed;
failures retain the last successful result and do not affect the other badges.
Badge rows wrap without shrinking the icons. Fixed two existing public-badge asset
names (partnered server owner and early verified developer).

Verified production build/typecheck, all 18 design checks, all seven manual image
URLs, and Chrome desktop plus 390x844 mobile. All 16 current badges load in both
the card and expanded profile, with no horizontal overflow on mobile. Desktop
card screenshot: `S:/Codex/outputs/2026-09-30/discord-badges/card.png`.
The unrelated video feed showed its existing unavailable fallback in local preview.
Deployed 2026-10-02 after a local recheck: all 16 badges load in the card.

## compact links & contact page — deployed / 2026-09-29

user approved adding routes and wanted a small directory without turning bare
`oki.so` into a contact landing page. `/links` now brings together eight verified
official profiles, music/gallery shortcuts, the existing `oxo@okiso.net` address
and Discord handle `.oxo`. it uses the shared white/red shell, a real 7mmchan
thumbnail and visible credit, native links, and a compact two-column layout.
the main navigation and contact dialog link to it. the homepage stays the homepage;
Cloudflare's existing path-preserving redirect will make `oki.so/links` work after
publication without a DNS/rule change. `/releases` and `/gallery` already work.

metadata stays canonical on `okiso.net/links`, with a factual links/contact title
and description, the existing home preview artwork, and a sitemap entry. existing
SEO audit now includes the directory and checks homepage discovery. no new email
address has been provisioned, and no external social bios were edited.

verified locally: production build/typecheck, all 43 existing regression checks,
exported SEO audit (42 indexable pages / 35 release pages), Chrome desktop and
390x844 phone layout, eight readable profile links, loaded portrait, no horizontal
overflow and mobile-menu discovery. a wrong initial thumbnail path was caught in
the browser and corrected to the shared commission catalog before the final build.
screenshots: `S:\Codex\outputs\2026-09-29\oki-so-links\desktop.png` and `phone.png`.
build/test logs: `S:\tmp\codex\oki-so-links-20260929`.
published source `12bb2a6e`; deployment `36561633278` and Pages rollout
`36561811949` succeeded, with published assets `24923490`. CI passed all 43
regressions, production build/typecheck and exported SEO checks. plain live
`oki.so/links` redirects to `okiso.net/links` and returns 200; the canonical,
links/contact title, eight profile anchors, visible protected email, thumbnail,
home-preview artwork and sitemap entry were verified. bare `oki.so` still returns
the existing homepage, now with the directory link in navigation. no DNS, email
routing or external profile settings were changed.

## site-wide link previews — deployed / 2026-09-22

user expanded the gallery request to proper embeds for most pages. supersedes
the gallery-only scope below. seven authored 1200x630 JPEG cards now cover home,
about, releases, upcoming, gallery, vault and rouge noir. real commissioned art
retains artist credit; the archive card uses six real curated release covers.
vault uses an authored folder/record motif; rouge noir uses title art and a
roulette wheel in the game page's existing palette, not a gameplay screenshot.
upcoming promises no unannounced release or date. images are 37–217 KiB each.

`src/lib/socialImages.ts` maps routes to versioned images and a new home fallback.
the shared metadata helper supplies matching OG/Twitter images, alt text, type
and dimensions. page titles/descriptions are concise. all 35 release detail pages
retain their own cover art with matching Twitter alt text; structured artist/game
images no longer use the old business card. vault/labs remain noindex; callback
pages explicitly suppress inherited promotional metadata. `og_image.png` stays
available for old external references, but no current source metadata uses it.

regenerate using `npx tsx scripts/prepare-site-social.mts` with:
`OKISO_SOCIAL_OUTPUT_DIR=S:\Codex\outputs\2026-09-22\site-social-preview\assets`,
`OKISO_SOCIAL_CACHE_DIR=S:\tmp\codex\site-social-preview-20260922\covers`, and
optionally `OKISO_SOCIAL_REVIEW_DIR=S:\Codex\outputs\2026-09-22\site-social-preview`.
the existing `public/social` junction points to that asset directory. review sheet:
`S:\Codex\outputs\2026-09-22\site-social-preview\social-preview-sheet.jpg`.
bump affected image filenames and the route map when replacing published cards.

verified: all seven images visually reviewed at 400px wide, decoded JPEG dimensions,
production build/typecheck, 18 release/SEO unit tests and expanded exported SEO
audit (41 indexable pages, 35 release pages). audit checks route-specific metadata,
all release covers, main-page exported image presence/budgets, and callback opt-out.
log: `S:\tmp\codex\site-social-preview-20260922\build-sitewide.log`.
published source `1793efc9` after user approval. deployment `35635809626` and Pages
rollout `35636193065` succeeded; published assets `0b720e8b`. all 43 CI regressions,
production build/typecheck and exported SEO checks passed. live verification passed
45 pages (including all 35 releases), the seven main URLs without cache-busting,
and all seven JPEGs with exact SHA-256 matches to the reviewed assets. crawler
requests received correct per-page OG/Twitter fields and preserved noindex rules.
evidence: `S:\Codex\outputs\2026-09-22\site-social-preview\live-checks.json`.
no actual Discord message was sent or rendered; previously cached messages may
retain their older previews. working tree changes were scoped to this feature.
oki.so DNS/email/redirect setup remains outside this change.

## gallery link preview — local candidate / 2026-09-22

user bought oki.so and rejected the gallery's Discord embed screenshot. live
`/gallery` still advertises the old `og_image.png`; this is a metadata issue,
not merely a cached Discord card. no domain/redirect setup was requested here.

local candidate gives `/gallery` its own 1200x630 JPEG: three large commissioned
portraits by he_know_lee, sobu and ykhs9, visible credits and a white/red title strip.
existing originals are untouched; no generated illustration. title is now
`OKISO / gallery`, with brief first-person copy. `pageMetadata` accepts an optional
image; other pages and release-cover previews keep their existing behavior.
`scripts/prepare-gallery-social.mjs` reproduces the layout from shipped artwork;
set `OKISO_SOCIAL_OUTPUT_DIR` to the physical asset directory on S: to regenerate.
`public/social` is a new junction to
`S:\Codex\outputs\2026-09-22\site-social-preview\assets`.
new asset: `social/gallery-v1.jpg` (222,609 bytes). a separate 360px review image
is in the parent output directory. inspect that actual chat-size rendering.

production build/typecheck, 18 release/SEO tests, 4 asset tests and export SEO audit
pass (41 indexable pages / 35 releases). audit now checks gallery OG/Twitter image,
dimensions, format, attribution and exported JPEG. final image verified 1200x630.
build log: `S:\tmp\codex\site-social-preview-20260922\build.log`.
not committed, pushed or deployed; actual Discord rendering remains unverified.
next: show the finished preview and obtain visual/publishing approval. existing
shared previews on other routes still use the old default image. oki.so remains
outside this change; no DNS or email changes were made.

## he_know_lee commission gallery integration — 2026-09-22

request 4046163 / public work 11 is archived under
`D:\FOLDERS\Commissions\Bought\OKISO\he_know_lee@skeb` with all five original
2894x4093 PNG deliveries, descriptive verified copies and a 10-record manifest.
the site carries five 1273x1800 WebP versions: open mouth, frown, artist message,
background separation, and character & mascot. gallery now shows 8 commissions
and 25 versions; the homepage commission wall uses one piece from each artist
instead of repeating sobu. asset, design, release, deployment and SEO checks pass;
production build/typecheck passes. local and live Chrome checks cover the gallery,
every variant, the homepage wall, 1440x1000 desktop and 390x844 phone layouts;
images load, links point to the artist and public Skeb work, neither layout spills
horizontally, and site console warnings/errors are empty. committed 264cb1aa and
pushed to main. deployment 35616762636 and Pages 35617002260 succeeded; published
gh-pages asset commit 065a3837. private signed-link scratch remains at
`S:\tmp\codex\skeb-4046163-20260921\request.json` (3,886 bytes) because automatic
approval review rejected deletion as blocked by policy; do not retry a workaround.

## keep the name readable and soften finger bends — 2026-09-18

user screenshot showed the peace sign covering "i’m OKISO" and curled fingers
folding over themselves. brought the desktop raised arm closer to the face;
reduced ring/little knuckle and fingertip bends, with slightly staggered fingers.
checked enlarged front and side views on the actual model. artist card now shares
the other hero cards' z-index 5, above the character at 4, so idle movement cannot
cover its text. desktop and intermediate-width previews show a clear hand beside
the face and an unobstructed name. 18 design tests and production build/typecheck
pass. 390x844 phone preview also checked; viewport reset. committed 12b636b and
pushed to main. deployment 35312255793 and Pages 35312343100 succeeded; all 43 CI
regressions, build/typecheck and SEO audit passed. live screenshot verified at
https://okiso.net/?v=12b636b-live: name clear, hand beside face, softer finger curl.
preview server PID 5828 stopped. existing scratch retained; no blocked deletion retry.

## deliberate homepage hero pose — 2026-09-18

user rejected the conversational clip as tapping the air. replace it with a held,
asymmetrical peace sign beside the face, the opposite hand resting at the waist,
and a slight body/head lean. left index/middle are separated and extended;
ring/little curl into the palm and thumb folds in. inspected front/side candidates
on the actual model before integrating. retain the adapted reference stance and
attribution. delete the 252 KB talking-track JSON; existing Three mixer now carries
four small original wrist/fingertip accents. no arm gesture loop. preserve facial
expressions, render quality, software-renderer guard and spring reset on pose change.
character-room control now labels this pose "peace sign". compact hero brings its
raised elbow inward to fit the phone crop. 18 design checks and final production
build/typecheck pass. actual homepage visually checked on desktop and 390x844;
both show the V clearly, with a clean model startup. viewport reset. committed
a753de4 and pushed to main. deployment 35309992817 and Pages 35310083548 succeeded;
all 43 CI regression checks, production build/typecheck and SEO audit passed.
live desktop screenshot at https://okiso.net/?v=a753de4-live confirms the held
peace-sign pose, natural idle smile and clean model startup.
temporary preview server PID 47840 stopped. scratch stays in the previously
policy-blocked folder; do not retry deletion.

## fingers must actually move — 2026-09-18

user rejected the frozen reference pose as awkward. previous implementation sampled
one frame, so fingers could not animate. replace it with the source gesture's 38
shoulder/arm/wrist/finger tracks, including all 30 finger-joint tracks. retain the
existing source/license, retargeted VRM 0 coordinates and render quality. remove the
forced chest-hand overrides; both hands now follow the authored gesture.
characterGesture.json samples 0–16.6 s at 10 Hz; Three interpolates quaternions at
render rate. a 1.2 s eased return closes the loop. createCharacterGestureClip builds
one native clip/mixer at model load, driven only by existing elapsed time. manual
pose switches stop/reactivate it; pause/reduced-motion freeze it; cleanup releases it.
reset spring-bone physics after applying a new pose to avoid the startup clothing
deformation caught in local visual review. startup rechecked clean. observed distinct
finger curls/hand shapes across frames on desktop and narrow layout; viewport reset.
18 design tests pass, including actual mixer finger movement on both hands, pause
stability and loop continuity. deployed 23ea68c: deployment 35308867891 and Pages
35308960687 succeeded; all 43 CI regressions, production build/typecheck and SEO
checks passed. live preview at https://okiso.net/?v=23ea68c-live confirmed new motion
and clean model startup. preview server PID 34748 stopped, viewport override reset.
scratch stays in the previously policy-blocked folder; do not retry its deletion.

## authored reference pose replaces guessed hands — 2026-09-18

user rejected the hands and requested a similar real pose adapted to his rig.
selected Overte's authored talk_lefthand gesture, via Hanami's Apache-2.0 VRMA
conversion. sampled 1.0 s, converted source-rest rotations to normalized VRM 0
bones, retained the chest-hand arm/wrist fit and used the source finger rotations.
the offered arm/palm now follows the source gesture. data lives in
src/data/characterReachPose.json; provenance, exact source hash and license ship in
public/character/reference-pose-notice.txt and reference-pose-license.txt.
replaces the old reach-angle block, retains the idle face/hand motion and sharpness.
camera backed off slightly to fit the more upright reference stance; checked actual
homepage at normal desktop and 390x844, plus reference front/side views in Chrome.
viewport override reset. imported pose can omit an unchanged chest track; handle
that as identity instead of dereferencing it. model now loads successfully.
17 design tests, production build/typecheck and SEO audit pass. latest scheduled
catalog commit 0244607 was fast-forwarded, preserving its new release. deployment
complete. original user dirt remains untouched; preview server PID 37728 stopped.
pose commit 7639462 passed local checks but CI exposed a stale exact-title assertion
in releaseLinks.test.ts after the scheduled catalog addition. follow-up 7f3ff6e
checks valid Spotify fallback behavior for new/unmapped releases without freezing
the catalog's title list; all 18 release/SEO unit tests pass locally.
deployment 35307302057 and Pages 35307389053 succeeded for 7f3ff6e; all 42 CI
regressions, build/typecheck and SEO audit pass. live desktop screenshot verified
at https://okiso.net/?v=7f3ff6e; local narrow-layout and front/side checks passed.
temporary viewport reset. cleanup of S:\tmp\codex\site-reference-pose-20260918
was rejected by automatic approval review as blocked by policy; no workaround
attempted. files remain, both preview servers (8004 and 37728) are stopped.

## subtle pose and facial animation — 2026-09-17

user asks to refine his pose and give him life through his facial expressions.
slightly soften the reach elbow/wrist, reduce the fixed head tilt and add a small
palm motion. hero smile gently varies with the existing animation clock using the
model's happy/relaxed, MouthSmileLeft/Right, CheekSquintLeft/Right and BrowInnerUp
controls. blink timing includes an occasional double blink. character-room manual
expression choices stay manual; its blink timing also uses the new shared sampler.
no new render loop or timers; pause, reduced motion and visibility still govern
the existing elapsed time. restored pixel density and software guard stay intact.
16 design tests and production build/typecheck pass, including a bounded continuous
expression-cycle test. no existing website tab in Chrome; requested the user open
one for visual review. visual appearance remains unverified in this turn.
deployed 7742f83: deployment 35197767688 and Pages 35197898652 succeeded, all 41
CI regression tests, build/typecheck and SEO audit passed. published model chunk
1696.98618b74f35b93d4.js returns 200 and includes the smile/cheek/brow controls.
do not claim live visual inspection; the existing Chrome website tab was unavailable.

## prominent OKISO and both artist descriptions — 2026-09-17

user wants the homepage introduction to read “i’m OKISO” prominently, and wants
both VTuber and virtual artist used. b50d510 capitalizes OKISO and makes it 20%
larger/bolder within the existing responsive card. bbaa576 adds VTuber alongside
virtual artist in the hero, opening, about bio, metadata and structured description.
keep the concise copy direction; preserve the requested casing of OKISO and VTuber.
release/SEO unit checks pass. deployment 35169004442 and Pages 35169089868 succeeded
for bbaa576; all 40 CI checks, build/typecheck and SEO audit passed. live homepage
verified in Chrome at https://okiso.net/?v=bbaa576 with the enlarged uppercase name
and both VTuber / virtual artist in the kicker. prior size-only build also completed;
the deployed gh-pages head points to bbaa576. user work remains untouched.

## plain-language copy cleanup — 2026-09-17

user dislikes the overwhelming AI-feeling slogans and periods on headings/labels.
prefer fewer words, direct labels and grounded first-person copy; do not invent
personality, artwork titles or dramatic taglines. removed repeated promotional
copy across the gallery, home, about, releases, upcoming, vault, opening and footer.
gallery now uses artist names as card headings, short descriptive artwork labels,
and no repeated artist ticker or redundant descriptive paragraphs. accessible image
descriptions, artist/work links, music titles/lyrics, content terms and SEO metadata
remain. about is a brief first-person intro with real links/contact. model rendering
behavior unchanged. removed CSS made unused by deleted copy.
local build, design tests and export SEO audit pass; gallery/home visual inspection,
gallery search, artwork viewer and about copy verified in Chrome. published 860f78f:
deployment 35168603140 and Pages 35168684172 succeeded, all 40 CI regressions and
SEO checks passed. live gallery screenshot confirms simplified copy. current Chrome
tab left on https://okiso.net/gallery?v=860f78f. local preview PID 19188 stopped.
unrelated source/audio/assets/docs user work preserved.

## Chrome restart resolved lag; restore 3d quality — 2026-09-17

user confirms the website runs fine after restarting Chrome. consider the lag
incident resolved in that session and stop investigating unless it recurs.
canonical incident note: docs/CHROME-GRAPHICS-INCIDENT.md. earlier unresolved
checkpoints below are historical and superseded by this confirmation.
user requests original 3d sharpness. remove the debugging-era 600k pixel budget
and automatic quality reduction; restore the pre-debug desktop supersampling
(1.5 minimum, 2 maximum; original saver/mobile limits). keep the native software
context rejection guard and corrected frame cadence.

deployed a34136b: deployment 35166779920 and Pages 35166866690 succeeded;
40 remaining regression tests, production build/typecheck and export SEO audit pass.
verified in restarted Chrome tab 1492674288 at https://okiso.net/?v=a34136b:
hero ready, canvas 1270 x 1560 at CSS 847 x 1040, no reduced-quality state.
before: 454 x 557 with data-model-quality=reduced at the same CSS dimensions.
live screenshot checked: model visible and sharp. no additional lag investigation.
incident note committed; this continuation checkpoint retains earlier local edits.

## lag persists with 2d fallback — user confirmed 2026-09-17

do not call the software-context guard a lag fix. user reports the same top-section
lag with the illustration. verified current live Chrome tab 1492673886:
data-model-performance=fallback and ZERO canvases anywhere in the document.
ambient motion still runs (13 hero CSS animations and engawa110-motion.webp).
tested the existing pause toggle: swaps animated WebP to thumbnail and sets ambient
motion false. a short whole-Chrome CPU comparison was inconclusive (~0.5 CPU cores
both paused and enabled), not evidence that background motion causes the lag.
restored ambient enabled and homepage top. no production/source changes this turn.
report establishes software page compositing as well as software WebGL, but the
remaining bottleneck and reason graphics changed are still unconfirmed.

## software-rendering guard — 2026-09-17

user explicitly requested a smart CPU/software fallback, superseding the earlier
debug-only restriction. shared CharacterStudio now requests WebGL2 with
failIfMajorPerformanceCaveat before appending a canvas, constructing Three,
downloading the VRM, or scheduling model work. passes the accepted context directly
to Three to prevent its unrestricted context-creation retry. rejected/throwing
creation keeps the hero illustration and unmounts the hero model; the character
room shows its illustration and explanation without loading/retry/3d controls.
the native browser decision is a major-performance-caveat gate, not an infallible
GPU vendor detector. the supplied Chrome report confirms software contexts were
being rejected with this flag. hardware paths retain the existing renderer options.

21 design tests pass including rejected/accepted/throwing contexts and no retries;
25 other regression tests and export SEO audit pass. final production build,
typecheck, all 46 regressions and export SEO audit also passed in deployment CI.
browser verification unavailable: original tab 1492673754 was closed and current
Chrome tab list has no website tab. preserve unrelated tabs; no replacement created.
source commit 2dd08fb is live: deployment 35121640581 and Pages 35121806159 both
succeeded, published gh-pages f58f54e00b7c146b8ccdf343f8811a51b4f81fd2.
live homepage and new chunk 9234.0aa4313a51ecb546.js return 200; published chunk
contains failIfMajorPerformanceCaveat:true, the explicit context, and fallback copy.
no claim of visually confirmed lag resolution; original Chrome tab was closed.
temporary preview server 48496 stopped. preserve all unrelated user dirt.

## confirmed Chrome software-rendering fallback — 2026-09-17

user supplied GPU export `D:\Downloads\about-gpu-2026-09-16T15-56-09-315Z.txt`.
THIS supersedes the earlier speculative website/CSS explanations. report explicitly
says Compositing/Rasterization/WebGL/Canvas software-only, hardware unavailable;
active GL renderer is Microsoft Basic Render Driver through ANGLE_D3D11_WARP.
the Chrome acceleration switch is ON per user, but actual graphics path is software.
one GPU-process crash and 935 `fail_if_major_perf_caveat + software gl` errors are
recorded. initial cause/timing of fallback is not established; do not blame a
specific driver, Meta, Chrome update, website code, or extension without evidence.

fresh read-only Windows inventory: NVIDIA GeForce RTX 3070 status OK/error 0,
driver 32.0.16.1692 dated 2026-09-04; Meta Virtual Monitor also OK. Chrome's export
does not use/list NVIDIA among its three Basic Render Driver entries. this is a
concrete browser graphics-path issue. stop speculative site changes. suggested
next check: user fully restarts Chrome, then verifies hardware-accelerated
Compositing/WebGL and an NVIDIA renderer in a fresh report. no restart, settings
changes, driver changes, or source/deploy changes performed automatically.

report updated: S:\Codex\outputs\2026-09-17\site-top-debug\findings.md.
ponytail full remains active. diagnostic servers stopped, live website restored.
browser tool still cannot access internal Chrome pages; use legitimate user-provided
reports, not profiles/registry/raw CDP/alternate-browser workarounds. Windows device
inventory is a separate read-only OS health check, not a replacement browser setting.

## isolated top-section profiling — 2026-09-17 / source untouched

user confirms graphics acceleration ON and requests DEBUG ONLY: preserve working
site code, no speculative fixes/deployments. ponytail skill is now active (full),
read from C:\Users\samue\.agents\skills\ponytail\SKILL.md. user rejects scrolling
as the symptom and asks why this regressed / whether it is specific to Chrome.

all today's diagnostics live on S:, using a response-transforming local server,
not source edits. main source/config diff is empty; old user dirt/docs/audio remain.
no commits/deployments. restored tab 1492673754 (lagTab) to https://okiso.net/ and
stopped verified debug server PID 57160. other intermediate server PIDs were stopped.

MEASURED RESULT: same current model + same 699 x 858 canvas in full homepage:
median 24.5 page callbacks/sec; minimal isolated renderer: 125.4; actual homepage
with ALL neighboring painted content hidden: 160.5 (159.5–162.5 stable window).
both collage and ambient artwork hidden: 70.0; only foreground cards hidden: 27.7.
earlier camera at current buffer: 30.1, so close-up change alone is NOT established
as cause. smaller buffer 174 x 214: 82.3; high-performance preference: 48.2.
empty drawing surface / frozen draw submission were substantially faster too.

callbacks/sec are not model-animation FPS; the model separately caps at 30.
exclude near-1-Hz throttled samples. isolated/probe comparisons are sequential
single-session measurements, not portable benchmarks. inexpensive JS/observer
callbacks and low script blocking in continuing long frames point toward repeated
drawing/presentation together with surrounding page paint. precise offending CSS
or compositor behavior, the onset of the regression, and Chrome-only status remain
UNCONFIRMED. do not claim root cause fully solved. CSS layer promotion, clipping,
containment, background-only animation pause and antialiasing removal did not
consistently resolve it. do not ship these experiments or further degrade quality.

old 4bc214e renderer was built separately with existing esbuild; its original
1270 x 1560 drawing buffer differs from current, so do not compare raw timing as
proof of a code regression. Three/VRM/MToon/React/Next lockfile versions identical.

report + raw JSON: S:\Codex\outputs\2026-09-17\site-top-debug\findings.md.
replay scripts/minimal controls: S:\tmp\codex\site-top-debug-20260917\ (kept as
debug evidence, no new packages installed). server expects the earlier static
export's hashed chunks and asserts specific transforms; regenerate before reuse
if export changes. it disables the automatic fallback locally to keep the model
present throughout each isolation case. production remains 4717784.

PENDING USER INPUT: asked to paste Compositing, WebGL, WebGL2 lines under Graphics
Feature Status from chrome://gpu. the toggle alone is not the actual feature status.
internal Chrome settings/GPU pages remain blocked by Browser Use policy. do not
read profiles/registry/raw CDP/alternate surfaces to recover blocked diagnostics.
request legitimate user-provided text. no browser settings changed or restart.

## hardware acceleration check requested — user input pending / 2026-09-16

user says real 3d with background removed STILL lags and explicitly asks to check
Chrome hardware acceleration/caching. attempted the supported browser navigation
to chrome://settings/system. Browser Use rejected it under URL security policy
and explicitly forbade workarounds, indirect execution, raw CDP, alternate browser
surfaces or policy circumvention. earlier chrome://gpu denial remains in force.
do not read profile files/registry/other surfaces to recover these blocked settings.
asked the user to read Settings > System > Use graphics acceleration when available
and report on/off. no answer yet. no graphics settings changed or browser restart.

fresh HTTPS fetch verifies live model and local source are byte-identical:
9,065,872 bytes, SHA256 9405f10c8958410ec9b356165dd6cedd09c5953fad0b1ca059c33228263fdec8.
asset last changed in source at a7f9182 on September 12. no evidence for an old
cached model. low-power/antialias renderer options were already present in 76d1dcd;
b7dba40 changed the camera/pose. do not claim caching or acceleration is proven cause.

all local snapshot/native-scroll/plain-background experimental source edits have
now been removed; the three involved source files match HEAD 4717784. original
user docs/audio/utility dirt remains. restored Chrome tab 1492673754 (lagTab) to
plain https://okiso.net/ and stopped verified preview process 40924. no new deploy.
local export still contains diagnostic build artifacts; rebuild before reuse or
publishing. diagnosis remains unresolved. next useful evidence is user's on/off
answer, not more subjective scrolling comparisons. explain browser policy block
when requesting this manual check; never imply the tool inspected the setting.

## isolate the top composition — current real-3d/no-background test / 2026-09-16

latest user correction: this is NOT about scrolling; the TOP SECTION specifically
looks laggy, and they suspect the 3d model or something behind it. do not ask more
scrolling questions. reverted the native-scroll experiment completely and removed
the snapshot experiment from source. live production remains `4717784` unchanged.

the previous snapshot test initialized WebGL once to capture the PNG, then disposed
it. thus user feedback that the image-only page still lagged does not fully exclude
a problem caused during 3d initialization. no confirmed rendering cause yet.

prepared pure static local HTML controls with no app scripts/WebGL and the captured
character image: full background, background removed, effects removed, blank page.
checked all ten top-section paused WebP assets: zero ANMF frames, genuinely static.
identical tiny frame probes showed ~1 callback/sec on full static art, background
removed AND a blank page; zero long tasks, document visible/focused in all. these
automated timings are unsuitable to attribute the slowdown to site code. do not
claim those readings prove a GPU/browser problem; connection/occlusion can distort
them. evidence: `S:\Codex\outputs\2026-09-16\site-model-composition\frame-comparison.json`.

CURRENT CHROME TAB `1492673754` (binding lagTab):
`http://localhost:3000/?topTest=plain-3d`. actual moving 3d hero ready at 699 x 858,
ambient=true; zero HeroCommissionWall and zero hero AmbientArtwork elements.
Lenis is restored (html class contains lenis). no substitute image is used here.
the model's automatic performance fallback is disabled ONLY for this localhost
test, so it cannot silently disappear while the user compares. production guard
is unchanged. user is being asked whether THIS top section still lags or is smooth.
preserve the current tab until their answer. no new production fix is claimed.

two owned source edits remain: localhost query flag in CharacterStudio to bypass
the fallback for the test, and localhost-only plainTopPreview flag in EditorialHome
to omit the collage/hero background. production build/types pass. do not deploy
these diagnostic changes. preview PID `40924` remains running and is required for
the comparison; verify process command before stopping later. log:
`S:\tmp\codex\site-model-budget-20260916\build-plain-top.log`.
all prior user dirt and denied-operation constraints remain in force.

## image-only page also lags — native scrolling comparison pending / 2026-09-16

user answered "it still lags" for the snapshot comparison (no 3d canvas, ambient
motion paused). DOM confirmed no canvases anywhere and the one video paused.
do NOT keep attributing the problem specifically to WebGL/model animation.

found an independently active whole-page input dependency: SmoothScrollProvider
still initializes Lenis and a GSAP animation ticker on the editorial routes.
the snapshot comparison's html retained class `lenis`. editorial components use
IntersectionObserver/native reveals, not ScrollTrigger effects. local candidate
now skips Lenis initialization when usesEditorialDesign(pathname) is true, and
the initialization effect depends on that boolean so legacy-route transitions
clean up correctly. standalone worlds keep their original scrolling path.

CURRENT TAB `1492673754`: localhost snapshot URL as below, same character image,
ambient=false, zero canvases, HTML class no longer contains `lenis`. production
build/types pass. user is being asked whether NATIVE scrolling is smoother or
the same lag remains. preserve this comparison until the response. do not call
this the confirmed cause or deploy until evidence supports the candidate.

third owned dirty source file: `src/motion/SmoothScrollProvider.tsx` (seven lines
changed). snapshot experiment remains in the two components described below.
preview PID `40924` is still needed for user comparison. build log:
`S:\tmp\codex\site-model-budget-20260916\build-native-scroll.log`.
no new commits/deployments; live remains `4717784`. after resolving the test,
remove temporary snapshot code and rebuild before publication. preserve user
docs/audio/utility changes and all previously denied-operation constraints.

## frozen canvas also lags — snapshot comparison pending / 2026-09-16

latest user feedback: "lags while frozen too". this invalidates animation-only
explanations. Chrome tab `1492673754` initially confirmed ambient=false, one ready
hero canvas, no fallback. a localhost-only comparison now renders the same model
once, copies its frame to a PNG, unmounts the CharacterStudio and disposes WebGL.
the live site is still unchanged at `4717784`; do not call this a deployed fix.

CURRENT TAB: `http://localhost:3000/?modelTest=snapshot`, ambient motion paused,
zero hero canvases, `data-model-performance=snapshot`, image loaded at 699 px
natural width. PNG visually checked; the same reach pose is retained. user is
being asked whether this image-only comparison still lags. preserve it for their
answer instead of returning to the live page prematurely.

preview PID `40924` runs `node scripts/perf/static-server.mjs`; leave it running
while the user compares, and verify its command line before eventually stopping.
two uncommitted owned source changes: CharacterStudio gains optional onSnapshot
callback after a complete model render; EditorialHome enables it ONLY for the
localhost modelTest=snapshot query and replaces the canvas with the captured PNG.
production build/types pass. no new tests or commits for this temporary experiment.
resolve the experiment after feedback; do not accidentally deploy test-only code.

saved frame: `S:\Codex\outputs\2026-09-16\site-model-composition\hero-snapshot.png`.
logs: `S:\tmp\codex\site-model-budget-20260916\build-snapshot-comparison.log` and
snapshot-preview logs. all earlier dirty docs/audio/user utilities remain intact.
prior browser-internal access and cache deletion denials still apply.

## live model lag remains unresolved — current comparison / 2026-09-16

the user reopened the lagging live homepage in Chrome tab `1492673754`. inspect
this tab instead of the now-closed `1492673690`. without reloading, the actual
tab showed a 699 x 858 hero canvas, no old per-frame counter, no studio canvas,
and the new webpack runtime. this confirms the current deployed code is running
in the reported lagging tab; this is not merely an unpublished/cached update.
the safeguard later did remove the hero, but the user has not yet confirmed
whether the perceived lag stops in that state. an asynchronous comparison
question is pending; no new production fix has been claimed or deployed.

temporary localhost-only draw instrumentation compiled and ran, then was removed
from source. Chrome did not expose EXT_disjoint_timer_query_webgl2, so actual
graphics execution time remains unavailable. one sample: exactly 1 callback/sec,
3.4 ms synchronous CPU work per frame, all three callbacks reported document focus.
as earlier idle sampling was also near 1 Hz, this does not isolate the model as
the cause or establish a real-world FPS result. do not make a third speculative
fix from these timings or work around the earlier chrome://gpu access denial.

CURRENT LIVE TAB STATE: restored to plain `https://okiso.net/`, ambient motion
paused through the normal footer button, scrolled back to the heading. confirmed
`data-ambient-motion=false`, one ready hero canvas, no fallback. thus the actual
3d model is visible but still; ask whether scrolling/pointer lag persists in this
state. this supersedes the earlier illustration-only paused comparison. preserve
this state until feedback. no graphics settings or unrelated tabs were changed.
diagnostic preview PID `41208` was verified and stopped. diagnostic build logs
remain in `S:\tmp\codex\site-model-budget-20260916`; the local static export was
built with temporary localhost diagnostics, but source is restored to `4717784`.
rebuild before any further local testing or deployment. prior dirty docs/audio
and utilities remain untouched. existing cache-deletion blocks still apply.

## continued model lag — protective budget / 2026-09-16

the user reports that the previous pacing repair did NOT resolve the severe lag.
source `4717784` now adds a bounded hero resolution and automatic backoff. pushed
to main; deployment `35082547987` and Pages `35082686694` passed (assets `050e25f`).
preserve the older dirty docs,
audio and utilities. only five scoped source/package files were committed.

hero rendering is limited to 600k pixels. after startup, sustained poor callback
delivery or expensive synchronous frames reduces resolution; continued trouble
unmounts/disposes the hero and shows the existing illustration. it does not retry
until the homepage remounts. the explicitly opened character room is unchanged.
per-frame DOM counter writes were removed. visibility/option changes reset samples.

45 tests, production build/types, export SEO and local 40-page/83-resource crawl
pass. Chrome verifies natural fallback, zero hero canvases, a loaded illustration,
working studio pose/framing/pause controls and clean closure. a pick click timed
out at transport level, but the subsequent read confirmed pick 2 of 3.

the original slowdown's root cause remains unconfirmed: temporary local timing
showed 24.65 fps with 0.92 ms updates / 1.76 ms synchronous draw submission; later
idle and update-only windows both ran around 1 callback/sec. this does not prove
GPU speed or establish a valid rendering-vs-idle responsiveness comparison.
diagnostic source was removed before build. do not claim universal smoothness or
an established real-world FPS gain. the verified result is protective shutdown.

report: `S:\Codex\outputs\2026-09-16\site-model-budget\findings.md`.
scratch: `S:\tmp\codex\site-model-budget-20260916`. Chrome tab `1492673690` is left
on `https://okiso.net/?v=4717784`; the ordinary URL initially reused older browser
HTML (max-age=600). live new-code verification observed reduced quality (454 x 557),
then zero hero canvases and the loaded illustration. live crawl passes 40/83.
preview PID `35128` was verified and stopped. automatic approval review rejected
temporary-cache deletion as "blocked by policy"; 1.35 MiB of scratch/logs remains.
do not retry deleting those caches through another mechanism. prior chrome://gpu
denial still applies; no alternate diagnostics or browser setting changes.

## model performance repair — deployed / 2026-09-16

the user requested fixing new model lag through their existing Chrome session.
source `7313bcf` on `codex/model-frame-timing-20260916` is deployed to main, with
only the four scoped performance files committed. deployment `35054037018` and
Pages rollout `35054123391` passed; asset commit `8f067ce`. preserve the existing
SEO work, dirty docs/audio and other utilities.

confirmed app bug: the frame limiter reset its deadline from each late callback.
a deterministic 60 Hz schedule with 4 ms periodic lateness produces 24 fps in the
old code, 30 with the new fixed-deadline helper. both 30/60 fps caps now pass tests
at 60–320 Hz, plus jitter and long-suspension recovery. actual animation delta is
still based on the actual render time. visibility and option changes reset pacing.
removed forced 1.5x rendering on 1x screens (~56% fewer hero pixels); canvas sizing
now ignores the opening animation's temporary transform. model/art/pose untouched.

39 tests, production build/types, exported SEO and the local 40-page/83-resource
crawl pass. earlier quiet Chrome samples were 23–26 fps. pixel-density-only A/B
did not establish a speed improvement. later ~1 fps samples during concurrent
commission work persisted in one sample after the browser lane was freed; their
cause is unconfirmed, and they are excluded from performance conclusions.
final functional checks pass: pose/framing controls, hero stops behind studio,
global pause holds the frame count exactly and resume advances it. live model
is ready at 847 x 1040 on the same 1x display (previously 1270 x 1560), with no
captured site errors. final live crawl passes: 40 pages / 83 resources. no measured
real-world FPS gain or resolution of the unverified browser graphics condition
is claimed. original voice task: `01a0a7f6-c0a1-70e2-87bf-82d10967ad0e`.

Chrome renderer processes show `--disable-gpu-compositing`, but global acceleration
and active WebGL renderer are unverified. `chrome://gpu` was blocked by browser
policy, which forbids alternate access/workarounds. no setting changes, Chrome
restart, profile creation or tab grouping. claimed website tab `1492673625`.
the local preview was stopped; the claimed Chrome website tab is restored to the
live homepage. compilation/export continue using the existing s: junctions.
report/evidence: `S:\Codex\outputs\2026-09-16\site-model-performance\findings.md`.
logs/cache: `S:\tmp\codex\site-model-performance-20260916`. automatic approval
review rejected deletion of this run's temporary caches with “blocked by policy”.
they remain; do not retry deletion through another mechanism. the final report
records the repair and the residual need for a manual acceleration check if lag
persists. unrelated commission tabs were not changed or grouped.

---

## seo continuation — completed first pass / 2026-09-15

the user authorized serious SEO work independently. source `e520897` and the
contact follow-up `00e3a1e` are deployed from local `codex/seo-20260915` to main.
deployment `34919445619` and Pages rollout `34919553390` passed; asset commit
`90a2f603`. all 36 regression tests, production build/types and exported SEO
pass. final live crawl: 40 indexable pages and 83 linked pages/assets, zero issues.

17 old release URLs from before the May 31 catalog migration now redirect to
verified equivalents (matching title/date/full track list), including trailing
slash links. all 17 were 404 before, and all 34 alias variants now pass live.
GitHub Pages uses immediate HTML redirects with matching canonicals; no guessed
redirects for removed music. `/about` adds the factual artist profile, official
channels, contact and navigation. related releases prioritize shared tracks, then
nearby dates; FEAR links first to ETUDE. original art/audio work is untouched.

Chrome already has verified domain Search Console access. June 13–September 12:
64 clicks / 1,763 impressions / 3.6% CTR / 6.6 average position. first ten query
rows saved, not a full export. September 4 indexing totals (10 indexed/56 excluded)
predate launch. latest release was discovered-not-indexed; Google's live test
passed. Google accepted indexing requests for latest release and `/about` and
the sitemap submission (Success, 40 discovered pages). do not call them indexed.

the live audit caught Cloudflare rewriting the public contact into broken links.
the follow-up uses its documented per-address HTML comment; final raw HTML and
browser contact interaction pass. a one-off in-app Webpack error did not recur
on reload; its cause remains unconfirmed. phone/tablet layouts and lyrics passed.
PageSpeed API was quota-blocked and the web report stalled; no new speed score.

full report/evidence: `S:\Codex\outputs\2026-09-15\site-seo\seo-report.md`.
next work: recheck indexing after recrawl, collect full query/page/country exports,
complete reproducible mobile performance measurement, and enrich content using
verified credits or artist commentary. do not repeat the older Okara access ask.
no analytics installed, no outreach sent. local preview stopped. automatic review
blocked deletion of this run's caches at `S:\tmp\codex\site-seo-20260915` with
“blocked by policy”; they remain, and the deletion must not be retried by another
mechanism. older dirty docs/audio/utilities remain outside the released commits.

---

finish and deploy the existing website in `D:\GitHub\site`. the user authorized
today's launch on 2026-09-12: "lets continue, i wanna get it deployed today".
recover from a chat-history mismatch by grounding work in the current
files, not by restarting the design or reverting to old chat summaries. this is
the current resume checkpoint, created 2026-09-11 and recovery-checked on
2026-09-12; keep it current as work lands.

## continuity recovery / 2026-09-12

the user asked to recover the conversation, start a fresh continuation and keep
working on the website without losing progress. the existing local checkout is
the intended starting point, not a fresh checkout from the last commit.

- current branch/head and the sept 11 website files were rechecked: they remain
  `feat/home-tactical` / `9c7f516` with the uncommitted art, design and security
  work present. there was no newer website task among the recent tasks checked.
- a verified, user-facing transcript export is preserved outside the app and
  repository at `S:\CodexBackups\website\2026-09-12\conversation.md`: 111
  messages (17 user, 94 assistant), parsed without malformed lines. internal
  reasoning, tool results and system/developer instructions are excluded.
- the same backup directory preserves the original composition-reference,
  approval and sobu-credit screenshots, plus a dated copy of this checkpoint.
  keep it; this is a requested recovery artifact, not disposable scratch.
- only messages present in the saved session could be recovered. do not claim
  that an absent continuation was found or that the app's persistence bug is
  repaired. the original task and session file were not reset or deleted.
- use this checkpoint for orientation; read the transcript only for a specific
  disputed decision. keep completed work, current verification, blockers and
  the next concrete action updated here before every handoff. do not use old
  july/august handoffs to restart the design.

## separate commission elements / 2026-09-13

the user asked to use the smaller delivered assets, including the chibi. all ten
PSD layers were exported at their native bounds, plus a ready-to-use outlined
chibi composite. the artist's `chibi line` layer already contains the complete
outlined illustration. all eleven exports are saved alongside the four expression
PNGs in `D:\FOLDERS\Commissions\Bought\OKISO\ykhs9@skeb\converted`; the original
PSD remains intact. the manifest verifies twenty-four files in total. layer-to-file
mapping: `S:\Codex\outputs\2026-09-13\skeb-ykhs9\elements\elements.json`.
the Skeb skill now includes separately supplied elements in local saves.

the user then requested reusable versions without the thank-you heart. all four
expressions now also have clearly named `-no-message.png` full illustrations and
`-transparent.png` character cutouts in the same converted folder, all 2000 x 1500.
these eight extra exports omit the separate `Sign` dedication layer. pixel checks
confirm each complete illustration differs only within that layer's bounds; the
original PSD hash is unchanged. the skill now requires these reusable versions too.

the hero's existing credited sticker slot now uses ykhs9's outlined chibi and
links to the gallery. the winking octopus perches on the listening deck. both
reuse the existing idle animation/visibility system with different sway timing;
no new animation dependency. the two transparent, lossless WebPs total 89,100
bytes, at their original 340 x 365 and 370 x 361 sizes. all full commissions and
their original credits remain in the gallery. asset tests, build/types and SEO
pass. desktop/390px checks confirm both images load and animate, with no overflow;
the phone mascot has zero overlap with the artist credit. ambient pause freezes
both accents. the sticker opens the seven-work gallery, and the listening card's
next control still selects VAC. no captured warnings/errors. source `f2fda80`
is live: deployment `34725180978` and Pages rollout `34725238791` both passed
(asset commit `f0f1803`). all 32 website tests passed remotely. the live homepage
shows both loaded, animated cutouts and the correct gallery link, with no overflow
or captured warnings/errors. live evidence: `elements/live-checks.json` in the
output folder. the local preview is stopped; the browser shows the live homepage
with its viewport reset.
screenshots are in the elements output folder; logs in
`S:\tmp\codex\site-cutouts-20260913`. existing blocked cleanup paths are untouched.

## illustration-inspired hero pose / 2026-09-13

the user requested the PSD's alternate expressions, an illustration-inspired 3d
pose with stronger camera perspective, and redeployment. the four PSD expressions
were already exported and live in the gallery in `3d240ad`; no duplicates were added.

`CharacterStudio.tsx` now has a reach pose: one open hand toward the lens, the other
across the chest, turned hips/spine, a counter-tilted head and asymmetric legs.
forearm twist distributes the palm rotation so the wrists remain relaxed. the hero
uses a closer 64-degree perspective, a slight camera roll, soft pointer parallax
and slow camera drift with its existing breathing/blinking. the phone camera is
composed separately to keep the face clear of the artist card. the shared character
room exposes reach alongside wave and at ease; its drag/framing controls remain.
the original model, four art variants and existing collage files are unchanged.

four visual pose/camera iterations corrected the first limp wrist and an overly
vertical stop gesture, then refined the phone framing. screenshots and supporting
rig calculations: `S:\Codex\outputs\2026-09-13\site-reach-pose` and
`S:\tmp\codex\site-reach-pose-20260913`. all 32 tests, the production build/types
(51 resources) and SEO audit pass. desktop and phone checks verified the pose,
clear face/hand framing and no horizontal overflow. the character-room reach,
wave/at-ease switching and portrait framing work. the background hero held at
2567 frames while the studio was open; settled ambient pause held at 2571 frames,
then resume restored movement. no production warnings/errors were captured.
the development server's existing icon.png conflict did not recur in production.
the final desktop camera-centering adjustment was rebuilt and passed SEO again.
source `b7dba40` is live: deployment `34724171301` and Pages rollout `34724224004`
both passed; asset commit `e49ad94`. live checks confirm the new reach/camera pose,
an animated ready model, all eight loaded art prints, zero horizontal overflow and
no captured warnings/errors. the browser is left on the live homepage with its
viewport reset; the local preview has been stopped. tablet 768 x 1024 also passed
the local composition/overflow check. verification records:
`S:\Codex\outputs\2026-09-13\site-reach-pose\checks.json`. lint remains skipped;
no physical-device or operating-system reduced-motion test was performed.
existing blocked cleanup paths remain untouched; process caches reuse the existing
s: pose scratch location. no new dependencies or original-model edits.

## current skeb follow-through / 2026-09-13

the original is downloaded and verified at
`D:\FOLDERS\Commissions\Bought\OKISO\ykhs9@skeb\4029552-1.psd`.
8,492,720 bytes, PSD 2000 x 1500 with embedded ICC; SHA-256
`86357a11fd8bcaeb5df81eafb56aa1eb1d79f6c1267b607af2252ab317edbbc1`.
the artist-folder manifest records verification without private links.

following the user's local-save correction, all four full-resolution 2000 x 1500
PNG expressions are also archived in `ykhs9@skeb\converted\`, with filenames
identifying Chara1/open-smile, Chara2/eyes-closed, Chara3/soft-smile and
Chara4/quiet-smile. the manifest records their verified dimensions and hashes
alongside the original PSD. the Skeb skill now requires every delivered/layered variant in the
local artist archive, not only the original PSD or website-sized derivatives.

the user was correct that this had worked before. recovered the September 10
successful task `01a0887d-3d3f-7d23-ad9d-ac55abb6b0ab`: click Download(Raw),
capture the visible signed attachment URL, then download it directly outside the
browser's file-handling path. the exact fresh URL worked through `save_delivery.py`
in about 1.4 seconds, including validation. no popup, settings change, cookies or
framework internals were needed. the private request JSON was removed and the
browser returned to the request page. the skill now leads with this verified route;
its package validation passes. earlier manual-save/blocker claims below are historical
and superseded by this completed transfer; do not repeat those detours.

four character-expression layers were individually composited with the common
background, mascot, frame and artist message/signature preserved. the raw PSD is
untouched. eight new web assets live in the existing s: gallery junction; the
catalog now has seven works / twenty versions (all six verified Skeb works plus
sobu). the new piece also occupies one of the hero's existing eight print positions.
all four asset checks, production build/types (51 resources), SEO audit and the
download helper's 16 offline tests pass. all four expressions load in the viewer;
desktop and 390px phone checks show a clean composition, correct credits/links,
and no horizontal overflow or captured browser warnings/errors. all eight hero
prints load, including the new work. screenshots: `S:\Codex\outputs\2026-09-13\skeb-ykhs9`.
source `3d240ad` passed deployment build `34718963685`, including all 32 tests;
Pages rollout `34719039421` passed (asset commit `9ab043c`). the live gallery shows
the new work, all four expressions and the verified artist/work links; the live
homepage includes the new print. the completed-list collection is now fully included.
lint remains skipped in the existing build;
no physical-device or operating-system reduced-motion test was performed this pass.
verified method: `S:\SymLinks\CodexHome\skills\skeb-download\references\browser-downloads.md`.

the temporary preview was stopped. automatic approval review rejected cleanup of
this run's `uv-cache`, `node-jiti`, `tsx-samue` and `skill-tests` directories with
"blocked by policy". they remain at `S:\tmp\codex\skeb-direct-20260913`, totaling
125,807,694 bytes. do not retry that deletion through another mechanism; older
blocked cleanup targets remain unchanged. verification logs and scripts are retained.

## deployed pose refinement / 2026-09-13

the user said the 3d wave looked sideways and asked for repeated visual refinement.
`CharacterStudio.tsx` now lowers the greeting elbow and turns the palm toward the
camera, distributing the turn between forearm and wrist. softly separated, slightly
curled fingers replace the flat hand. wrist movement uses the palm-normal axis and
a smooth 2.4-second two-beat greeting followed by rest in a 7.5-second cycle; the
shoulder follows slightly. selecting wave starts a new greeting. hero and studio
share the pose. the phone hero mirrors it to the open side, because the artist
card otherwise obscured the raised hand. layout and original model remain intact.

iterations checked the whole hero, a close portrait, both sides of the arm, finger
spacing, and the phone composition. a local skeleton check confirmed the normalized
finger-spread direction before the final spacing adjustment. the shared MCP hub
was checked in lean mode; no Blender backend or session changes were needed.
reference: the VRM humanoid/finger hierarchy at
`https://github.com/vrm-c/vrm-specification/blob/master/specification/VRMC_vrm-1.0/humanoid.md`.
visual greeting reference (not downloaded or published):
`https://icons8.kr/photos/photo/front-view-of-a-happy-man-waving--5f9fa2fa8b6588000145e500`.

all 32 tests, the type-checked production build and seo audit passed. production
browser checks covered both wave beats, studio pose switching, responsive handedness
and the unobscured phone greeting. global pause held the hero at 877 rendered
frames; resume advanced it to 888. no new production warnings/errors were captured.
the dev server had reported the existing `/icon.png` public/app-file conflict;
that did not recur in the static production preview. source `4bc214e` is deployed:
deployment `34716233139` and pages rollout `34716303177` both passed; published
asset commit `d9c74b8`. live desktop and phone checks confirmed the forward-facing
palm and unobscured phone hand, a loaded animated model (723 frames at capture),
no horizontal overflow, and no captured warnings/errors. the temporary preview
was stopped and the browser remains on the live homepage with its viewport reset.
lint remains skipped; no physical-device or operating-system reduced-motion test.
screenshots: `S:\Codex\outputs\2026-09-13\site-natural-pose\`.
logs and skeleton inspection: `S:\tmp\codex\site-natural-pose-20260913\`.
automatic approval review blocked removal of this run's `node-compile-cache`,
`node-jiti`, and `tsx-samue` temporary directories with "blocked by policy".
their combined 466,255 bytes remain under the scratch path above. do not retry
that deletion through another mechanism; earlier blocked cleanup targets remain
unchanged too. verification logs and screenshots are retained.
the @ykhs9 delivery was pending during pose work; the successful download above
supersedes that earlier blocker.

## deployed art-wall update / 2026-09-13

the user requested a fuller commission background on entry and no moving graphics
over the footer. deployed source `23a0e34` replaces the two-panel hero montage with eight
staggered prints from six credited artists, including the looping engawa animation.
`HeroCommissionWall.tsx` uses existing web assets and the ambient visibility hook.
the page graphics now live inside `ed-content-stage`, clipped and faded before
the footer; the footer keeps its own contained waves. the 1.9-second opening,
posed hero and existing content remain in place. obsolete collage CSS was removed.

desktop and 390px phone checks showed no horizontal overflow and zero background
overlap with the footer. all eight print images loaded, global pause froze them
and used the still animation frame, and resume restored running movement and the
animated WebP. dialog layering was verified after keeping the new content wrapper
out of its own stacking context. no captured browser errors/warnings. all 32 tests,
the type-checked production build and seo audit passed. deployment `34715291748`
and pages rollout `34715365494` passed; published asset commit `4ea05b7`. live
checks verified all eight loaded prints, running drift, the animated WebP, a ready
3d hero and zero footer overlap/viewport overflow, with no captured errors/warnings.
the local preview was stopped and the browser is on the live homepage. lint remains
skipped; no physical-device or operating-system reduced-motion test was performed.

the signed-in Skeb completed list was checked through its end again: six deliveries.
@ykhs9 work 16 is still the missing site addition (one 2000 x 1500 PSD, displayed 8 MB).
the user authorized Chrome's existing download folder for this one file, then moving
the verified original to `S:\Codex\outputs\2026-09-13\skeb\`. a normal Download(Raw)
click reached the signed file link, but Chrome returned ERR_BLOCKED_BY_CLIENT; no
new file appeared in the checked Downloads directory. the user has been asked to
download the raw delivery manually and provide its path. do not ask for the same
storage exception again, bypass the browser block, publish a SAMPLE preview, or
claim the new work was downloaded. the existing `skeb-download` skill was updated
with the scoped exception and observed failure; its package validation passed.
the helper still has no verified end-to-end Skeb transfer.

the user then reaffirmed `D:\FOLDERS\Commissions\Bought\OKISO` as the originals
archive. its existing artist folders were checked against the Skeb inventory;
the missing delivery was not present. use that confirmed archive for the original,
with web derivatives on s:. this destination is recorded in the skill; the storage
exception did not overcome the separate Chrome download block.

screenshots: `S:\Codex\outputs\2026-09-13\site-art-wall\`.
build/test logs: `S:\tmp\codex\site-art-wall-20260913\`.
automatic approval review rejected cleanup of this run's `uv-cache` (1,795,101
bytes) and download-inventory scratch files with "blocked by policy". they remain
at that scratch path; do not retry their deletion using another mechanism.

## deployed hero update / 2026-09-12

the latest user request adds automatic animated commissions, a sharper posed 3d
hero, and more visible background movement. the update is deployed at `https://okiso.net`
from source `76d1dcd`. it reuses `CharacterStudio` in a
hero mode, with a raised-hand pose, breathing, blinks, subtle head/pointer response,
and a lossless image fallback. it starts after the first idle opportunity without
extending the 1.9-second opening. the existing optimized vrm is 9,065,872 bytes;
network and device speed still determine when the live model replaces its fallback.

the hero renders at up to 30 fps, uses bounded pixel density, and stops when hidden,
offscreen, behind its studio dialog, or when ambient motion is paused. the shared
studio retains its controls. gallery thumbnails and opened animated variants now
loop automatically while visible; pause and reduced-motion preferences still apply.
moving red print marks, fine groove lines, stripes and artwork drift extend the idle
motion across the site without moving reading text or controls.

all 32 tests, the type-checked 51-resource production build and seo audit passed.
browser checks covered the visible pose, phone layout, studio controls, automatic
gallery loops and alternate versions, and pause/resume. rendered-frame counts stayed
fixed offscreen and behind the studio; global pause held the hero at 3 frames, and
resume advanced it to 97 while the groove/montage animations switched back to running.
no captured warnings/errors; no physical-device or os-level reduced-motion test.
deployment `34686788955` and pages rollout `34686845733` both passed; published
asset commit `d5328c1`. live checks confirmed the model loaded and advanced from
4 to 1530 rendered frames, the groove animation was running, and the gallery used
the loaded animated WebP automatically. the hero canvas was removed on gallery
navigation. the temporary local preview was stopped, and the browser is left on
the live homepage. screenshots: `S:\Codex\outputs\2026-09-12\living-hero\`.
logs: `S:\tmp\codex\site-living-hero-20260912`.

the user's follow-up restores the discord widget as their profile, replacing the
generic "come hang out" headline and activity teaser. `334d6a0` presents the live
display name, handle, circular avatar, avatar decoration, public-flag badges and
custom profile text. availability is a small avatar indicator; listening/app
activity stays in the expanded profile. existing server and copy-handle actions
remain. animated avatar/decoration display follows the ambient-motion preference.

the production build, 11 design tests and seo audit passed locally. browser checks
verified avatar/decoration/badge loading, profile identity, phone layout without
overflow, dialog dismissal and focus restoration. motion pause/resume hides/restores
the decoration without removing profile identity. no captured warnings/errors.
deployment `34685075585` and pages rollout `34685146689` both passed; all four
regression suites and the production/seo checks passed remotely. the live card
was checked with the correct name, handle, avatar, decoration, both public badges
and custom text. the temporary preview process was stopped; the browser shows
`https://okiso.net/#watch`. screenshot: `S:\Codex\outputs\2026-09-12\discord-profile\profile-card.png`.

the website is deployed at `https://okiso.net` as of 2026-09-12. the launch request
is complete for the six ready gallery works. older statements below about missing
authorization or pending publishing describe earlier checks. preserve unrelated
local audio and utility changes; they were excluded from this release. the live
catalog retains all 34 upstream releases.

the skeb gallery and idle-motion request is implemented except for one delivery.
the user explicitly corrected
the source: **look on skeb, not the folders**. the signed-in completed-request
list was checked and contains six delivered commissions. the new `/gallery`
currently includes five of those plus the existing sobu work: six works with
sixteen versions. **@ykhs9 work 16 is still missing its converted delivery file.**
see `docs/GALLERY-AND-AMBIENT-MOTION.md` for verified work links and exact limits.

the user was asked to save that delivery to
`S:\Codex\outputs\2026-09-12\site-gallery\`. browser security blocked access to
chrome download settings; do not circumvent the block or use a SAMPLE preview
as the delivered image. once the file arrives, inspect/prepare its derivatives,
add the seventh gallery work, then repeat asset/build/seo checks and review.
do not call the full skeb collection complete before that addition. the user was
asked whether to launch with the six ready works or wait for the new delivery.
with no revised timing supplied during release preparation, the assistant stated
the launch assumption: publish the six ready works today and add the newest
delivery when its file is available. this is not a claim of a complete collection.
the existing white/red design, 1.9-second opening and video recovery
remain intact; the user's intermittent codex video blackout is not confirmed fixed.

## clean release verification / 2026-09-12

the 117-file candidate was committed as `a7f9182` and integrated with main in
`604939b` on `codex/deploy-editorial-20260912`. the isolated release checkout is
`S:\tmp\codex\site-launch-20260912\release`; it includes no changed audio files,
unrelated utilities, raw art intermediates or local environment credentials.
the catalog is byte-identical to the current upstream version.

fresh `npm ci`, all 32 tests, production build (51 resources, types checked), seo
(39 indexable pages, 34 releases, 4 noindex routes, 105 tracks) and dependency audit
(zero known vulnerabilities) passed. the clean browser preview loaded the model,
played PRODIGY to 6 seconds, opened credited gallery variants and filtered the
archive on a 390px phone viewport without horizontal overflow. viewport reset;
no warnings/errors were captured. the original intermittent video blackout is
still not reproduced. lint remains skipped; no physical-device check was run.

source release: `c1e46bb3a9d6d0f7f3748f975358f0798afab0bf`. deployment workflow
`34683894229` and pages rollout `34683962097` both passed; published asset commit
`af77b57a447b3081241ab40f646ff159c44abd2d`. live checks passed for 43 pages and 64
resources, including every shipped gallery image, the web model, scripts/styles,
robots/sitemap and correct canonicals. audio byte ranges returned 206. the live
editorial home and gallery are present; GODISH played past 6 seconds and TENSEI
RINGO past 12 seconds at 1920 x 1080 with visible frames. the public vault feed
loaded its visible collections. playback was stopped after testing.

report: `S:\Codex\outputs\2026-09-12\site-launch\live-checks.json`. action logs
remain under `S:\tmp\codex\site-launch-20260912`. after verification, the temporary
preview process was stopped and its isolated checkout, install and build outputs
were removed. the browser is left on the live gallery. the working source in
`D:\GitHub\site` has been fast-forwarded to the published release while preserving
all 110 unrelated audio modifications and the other dirty files. the @ykhs9
delivery is the outstanding gallery addition.

## gallery and idle motion / 2026-09-12

- added `/gallery`, search/filter/reset, scalable twelve-item display, credited
  full-art viewer, keyboard navigation and grouped original variants. current
  collection: 6 works / 16 versions, with one more skeb delivery pending above.
- added subtle hero/sticker/sleeve idle motion, a moving credit strip, and the
  saved react bits waves as a contained footer detail. pause/resume, visibility
  and reduced-motion controls govern idle work; no new animation dependencies.
- source/reference/verification details live in `GALLERY-AND-AMBIENT-MOTION.md`.
  `public/art/gallery` is a new junction into
  `S:\Codex\outputs\2026-09-12\site-gallery\assets`; keep generated asset bytes
  on s: and stage exact files only after release authorization.
- typecheck, all 32 tests, production export (51 resources, types checked) and seo
  (39 indexable pages, 34 releases, 4 noindex routes, 105 local tracks) passed.
  desktop/phone gallery interactions, focus/escape, animated art controls and
  ambient pause/resume were checked. physical-device and os preference tests,
  remote ci and final publishing remain undone. no commit, push or deployment.

the 1.9-second motion candidate remains implemented at localhost:3000.
a screen-captured recording is saved at
`S:\tmp\codex\site-motion-20260912\opening-preview.mp4`; the footer has a
`replay opening` button. the homepage opens with a 1.9-second split sleeve using
real commissioned artwork, then settles into the existing composition.
see `docs/WEBSITE-RELEASE-REVIEW.md` for scope and verification limits.

## video return recovery / 2026-09-12

- user clarified that switching browser tabs/codex tasks, not website routes,
  triggers the intermittent picture loss while sound continues. selecting another
  video restores it. this points toward rendering, but the root cause is unproven.
- inspected the existing running player without reloading first: original mov
  source, readyState 4, 1920 x 1080 video, advancing time and visible frames; no
  captured player warnings/errors. hiding the in-app browser through its tools
  still reported `document.hidden === false`, so that was not a valid simulation
  of a normal hidden browser tab. a temporary tab in the same browser was closed.
- added `src/lib/videoRecovery.ts` and six deterministic regression tests. a
  focus/visibility/pageshow probe waits for continuing video-frame callbacks. it
  rebuilds the media element once only if playback advances with future data but
  frames do not arrive. paused, seeking, hidden, offscreen and buffering media are
  excluded; timers/callbacks are cleaned up on source changes and unmount.
- `restore video picture` (circular-arrow control) performs the same replacement
  on demand, keeping position, play/pause intent, volume, mute and playback rate.
  the same source is reattached through the existing hls/native setup. no video
  switch is required. actual media events drive play state, and rejected play
  requests provide an actionable message instead of an unhandled promise.
- tests cover settings preservation, paused/playing restoration, valid seek
  bounds, missing frames, healthy frames, duplicate return events, excluded states
  and cleanup. `npm run test:design` includes these tests for existing ci coverage.
- newly passed explicit typecheck, all 31 tests, production export (50 generated
  resources, build types checked), seo (38 indexable pages, 34 release links,
  4 noindex routes, 105 local tracks) and scoped diff whitespace check.
- browser recovery checks: paused/muted at 84 seconds stayed paused/muted at 84
  with the actual picture visible; playing recovery continued from about 92.5 to
  93.5 seconds, preserving the selected video. these verify recovery behavior,
  not reproduction or elimination of the original codex rendering failure.
- automatic recovery cannot detect a host displaying a blank surface while still
  reporting healthy frame callbacks, or a host emitting no return events. the
  manual control remains available. no browser/profile switch, backend, asset,
  credential or deployment changes. logs: `S:\tmp\codex\site-video-recovery-20260912`.

## motion refinement / 2026-09-12

- replaced the previous fade/rise with a split sleeve opening: suyosuyo and sobu
  art enter with the okiso lettering, a red seam crosses, and two halves part to
  reveal the homepage. original assets are reused without changes or generation.
- first-paint css owns the 1.9-second deadline; slow images and hydration do not
  extend it. css hides the overlay even without javascript. keyboard, pointer,
  wheel and touch input dismiss it; reduced motion and anchor entry bypass it.
  it plays on a fresh homepage load, not on client-side return navigation.
- coordinated hero settling, one-time scroll entrances, release sleeve lifts,
  directional link feedback, menu stagger, page headings, gallery/deck changes,
  player arrival and short dialog exits share the same easing. existing vault
  expansion animation and standalone visual identities are retained.
- added `EditorialOpening.tsx`, `useEditorialMotion.ts` and
  `src/styles/editorial-motion.css`; changed the shared frame/dialog, homepage
  deck image key, css import and removed the old hero arrival rules.
- freshly passed explicit typecheck, all 25 tests, production build (50 generated
  pages/resources, types checked) and exported seo (38 indexable pages, 34 release
  links, 4 noindex routes, 105 tracks). lint remains skipped by existing config.
- browser checks covered the opening on desktop and 390px phone, no document
  overflow, immediate escape skip, replay, and no replay on return navigation.
  sampled opening frames at 283 through 1960ms; overlay was removed by the final
  sample. the 2.6-second recording includes the settled page after the opening.
- archive search, quick-listen focus containment/dismissal, mobile menu, public
  vault loading, and character-room close during loading and after canvas creation
  passed. canvas count returned to zero and focus returned to the opener.
- reduced-motion behavior is implemented in css and the observer/intro logic;
  os-level preference emulation and physical-device performance remain untested.
  no new dependencies, audio edits, original-art edits, backend changes, private
  vault actions, commits, pushes or deployment. preserve unrelated dirty files.
- preview retains the existing static server. only the export was rebuilt;
  no parallel next development server was started. build/test/typecheck logs and
  the motion recording are in `S:\tmp\codex\site-motion-20260912`.

## fresh continuation verification / 2026-09-12

- reread the current design, art, security and commission notes. old second-brain
  handoffs remain historical; no redesign or chat-bug investigation was done.
- verified branch/head `feat/home-tactical` / `9c7f516`. reused the existing
  loopback static server, pid 25544, listening on 127.0.0.1:3000. the preview is
  open in this task and returned to the homepage with playback stopped.
- newly ran all 25 tests: 25 passed. newly audited the existing export: 38
  indexable pages, 34 release links, 4 noindex routes and 105 local tracks passed.
  a fresh full npm audit reports zero known vulnerabilities; its json is in
  `S:\tmp\codex\site-preview-20260912\audit.json`.
- browser review: character loading, portrait, happy expression, wave, pause,
  escape, focus restoration and canvas removal; sobu selection and full-art
  attribution; archive search and quick-listen; phone menu, upcoming empty state,
  public vault counts (3 projects / 9 tracks / 3 open) and unlock-dialog dismissal.
  no private login or vault operation was exercised.
- at a 390 x 844 phone viewport, the model selected battery saver and its canvas
  matched its 311 x 403 display dimensions. checked views had no document
  overflow. temporary viewport override was reset. captured browser warnings and
  errors were empty at the end of those model/public-page checks.
- prodigy release-detail playback progressed past 10 seconds; pause and player
  close worked. playback was stopped before leaving the preview for the user.
- no application defect was reproduced in this pass; no application source,
  assets, packages, audio or workflows were changed. only release-review docs
  and this checkpoint were updated. scoped tracked website diff check passed.
- production build/typecheck still refer to sept 11, not a new run. no rebuild
  was needed for documentation-only progress. lint, physical-device profiling,
  os-level reduced-motion testing and remote ci are still unverified. no commit,
  push, deployment, credential, backend or analytics changes were made.

## environment

windows / powershell, npm, next.js 15, react 19, typescript. static export, with
a separate public api at `https://api.okiso.net`. local preview should use
`http://localhost:3000` because the api permits that origin. keep large temporary
files, builds, package caches and browser profiles under `S:\tmp\codex`.

## state

- current design: one shared white/red editorial language across home, releases,
  upcoming, vault, navigation, listening controls and dialogs. the user liked the
  latest preview and asked for more commissioned art, animation and vrm work.
- the old soft-orbit/tactical next steps in july/august handoffs are superseded
  by `docs/EDITORIAL-DIRECTION.md` and the actual implementation. do not restart
  the rejected sparse design. rouge noir and future standalone okiso grain are
  exceptions to the core visual system.
- commissioned artwork is integrated in the hero and art room, with selection,
  full-art dialogs and artist credits. sketch combo is by sobu (@sobsocks).
  other selected art is by suyosuyo and 7mmchan. no ai-generated art is allowed.
  originals under `D:\FOLDERS\Commissions\Bought\OKISO` are untouched.
- the character room is lazy-loaded and includes the user's real vrm, wave/idle
  poses, expressions, camera framing, turntable, pause, low-power rendering,
  loading/error/retry states, and graphics cleanup. the optimized model is
  9,065,872 bytes versus 15,698,600 original, with rig and geometry preserved.
- earlier sept 11 verification: 22 tests and typecheck passed; production export
  generated 50 pages/resources; seo audit passed for 38 indexable pages, 34 linked
  releases, 4 noindex routes and 105 local tracks. browser checks covered desktop,
  phone and tablet, galleries, model lifecycle, focus restoration and overflow.
  physical-device profiling and an os-level reduced-motion test remain undone.
- history diagnosis found the app history reader returning a sept 5 segment while
  the saved transcript contains the art/vrm completion at sept 11 08:28 jst. no
  intervening continuation before the user's history complaint was found. the
  underlying app fault is not fixed; no session history was reset or deleted.
- this checkpoint and the entry pointers in `AGENTS.md` / `docs/HANDOFF.md` are
  the practical recovery mechanism for fresh chats. older second-brain notes
  are useful history, not current instructions. no external memory was edited.

## next steps

1. the compatible security update is implemented: next/eslint-config-next
   15.5.25, react/react-dom 19.1.9, postcss 8.5.28, and compatible transitive
   security updates. the postcss override references the direct dependency to
   prevent next's old nested copy from being installed. full `npm audit`,
   including development dependencies, reports zero known vulnerabilities.
2. all 25 tests pass after the update (including three new deployment checks).
   production export passes with type
   checking restored (removed `ignoreBuildErrors: true`); the seo audit again
   passes for 38 indexable pages, 34 releases, 4 noindex routes, 105 local tracks.
   lint is still skipped by the existing config; do not claim a lint pass.
3. review the rebuilt static preview at `http://localhost:3000/` with the user.
   no website visual/component/art changes were made in the recovery pass.
4. the deployment and release-refresh workflows now use the verified node
   22.19.0 runtime. deployment runs all four test suites, builds, then audits the
   exported seo before publishing. the old sitemap generation/removal steps
   were removed; `src/app/sitemap.ts` remains the single export source. changes
   to public assets, scripts and next.config.ts now trigger deployment. yaml
   parsing and the new workflow regression tests pass locally; remote ci has
   not run. scope the exact release changes before publishing; no deployment
   approval has been given for this candidate.
5. seo foundations exist, but real okara/search-console measurement and the
   approved too lost sandbox oauth setup must be verified separately; do not
   claim those integrations complete or fabricate credentials/metrics.

## constraints / gotchas

- white/red, neutral graphite/silver; no yellow or lavender brand substitution.
  use the dense character-led editorial reference for composition, not its art.
- one visual system for the whole core site, including vault. no unnecessary
  redesign while completing hardening and review.
- no commits, push, deployment, private vault edits, api-server changes or
  credential changes were authorized by this recovery request.
- never run a build while a next development server is running. prefer the
  loopback-only static preview while reviewing the production output.
- use `npm run dev:webpack` if development is needed; turbopack previously broke
  next/font. build-time type checking was restored in the sept 11 security pass.
- `.next` points to `S:\tmp\codex\site-seo-design-20260905\.next`; `build` points
  to `S:\tmp\codex\site-seo-design-20260905\export-root`; `out` points to its
  `site` child. do not recursively delete these junctions or build during dev.
- build with process-local `OKISO_EXPORT_DIR=build/site`; use process-local
  `TEMP`, `TMP`, and `npm_config_cache` under `S:\tmp\codex\site-finish-20260911`.
  the default npm cache hit an existing-file error; the s: task cache works.
- never use generic gltf conversion on the vrm; it can strip avatar extensions.
  use the existing preparation scripts and preservation tests.
- old scratch cleanup under `S:\tmp\codex\site-art-room-20260911` was rejected
  by tool safety policy; about 2.82 mib remains. do not evade that restriction.
- recovery install-cache cleanup was also rejected by tool safety policy, not
  a detected file lock. `S:\tmp\codex\site-finish-20260911\npm-cache` retains
  1,106 files / 407,057,528 bytes (388.2 mib). no deletion was performed; do not
  retry through a different shell or filesystem mechanism.

## relevant files

- `docs/EDITORIAL-DIRECTION.md` — current visual contract and site-wide scope.
- `docs/ART-AND-CHARACTER-REVIEW.md` — feature details, prior verification, limits.
- `docs/SECURITY-READINESS.md` — current dependency remediation and validation.
- `docs/COMMISSION-ASSETS.md` — source/artist/derivative inventory.
- `docs/SEO-WORKPLAN.md` — seo work and integration boundaries.
- `src/Components/Editorial/EditorialHome.tsx`, `ArtRoom.tsx`,
  `CharacterStudio.tsx`, `SiteFrame.tsx`, `EditorialDialog.tsx` — current ui.
- `src/styles/editorial.css`, `src/lib/siteDesign.ts` — shared design language.
- `scripts/prepare-commission-assets.mjs`, `scripts/prepare-vrm.mjs` — existing
  asset preparation; original art/model files must remain untouched.
- `scripts/perf/static-server.mjs` — preview the existing export on localhost.
- `src/lib/artAssets.test.ts`, `siteDesign.test.ts` and release tests — guards.
- `src/lib/deploymentConfig.test.ts` — runtime, export and publishing guards.

## git state

verified on recovery: branch `feat/home-tactical`, head `9c7f516`. many uncommitted
website changes and untracked feature/art files are intentional. roughly 100+
audio binary modifications and unrelated utility files predate this work. keep
them untouched and do not stage the entire tree. a fresh checkout from the last
commit will not contain the current website: continue from this working directory.

## Local simplified downloads page — continuation checkpoint

The source page `/commissions/downloads` and `/api/commission-downloads` are local and unpublished. They reuse the private catalog and Vault owner authentication, display files grouped by artist with thumbnails, original filenames, format/size and individual downloads, and retain independent unknown rights. No live collaborator grant or permanent access key was created. Production access policy and the proposed 128 MiB upload ceiling remain unapproved; the existing 64 MiB ceiling is unchanged.

The API defaults to owner-only access. A future explicitly approved stable link requires all three settings: COMMISSION_DOWNLOADS_PUBLIC_ENABLED=true, COMMISSION_DOWNLOADS_COLLECTION_ID and a 64-hex COMMISSION_DOWNLOADS_PAGE_KEY. The credential stays in the browser fragment and travels only in an Authorization header. Existing Authelia still applies; any narrow proxy read allowance requires separate approval. Do not mint/persist this key, enable the gate or deploy as part of local review. Access never grants merchandise permission, and files already downloaded cannot be recalled.

Dummy-only preview: http://127.0.0.1:3132/downloads. Normal owner-authenticated real-data preview: http://127.0.0.1:3130/owner-review. The latter uses a loopback SSH tunnel and an HttpOnly SameSite=Strict in-memory cookie; current owner authority is checked on every read. Use normal Vault sign-in. Automatic approval review rejected extracting the VPS owner password for automated verification; do not read secrets or fabricate a session to bypass that rejection. Actual real-thumbnail browser verification remains pending owner sign-in.

Verification: test:originals (owner/nonowner, scope, expiry, revocation, exact bytes, public exclusion, 64 MiB boundary), test:downloads (default-private gate, filenames, selected membership, write denial, unsafe storage), the isolated owner-review bridge test, and API tsc all pass. Full website production build/export passed for 57 pages, with existing asset/deployment/design/release checks and SEO audit. Lint was skipped by the existing build configuration. Static downloads shell is noindex and absent from the sitemap; no catalog is embedded. Browser fixture status is recorded separately in the S: scratch receipt.
Final visual-verification limit: Chrome private debugging-pipe Page.enable timed out during the fixture check. The fixture page serves three synthetic assets and its PSD endpoint returns the expected original filename and dummy bytes, but rendered thumbnail/browser verification is not claimed. Real thumbnails likewise await normal owner sign-in. See S:/SymLinks/AppDataRelocated/Temp/okiso-private-local/DOWNLOADS-PAGE-LOCAL-VERIFICATION.md.

## Owner preview blank-page fix
The standalone scratch preview left process.env.NEXT_PUBLIC_COMMISSION_DOWNLOADS_API unresolved, crashing before React mounted. Its esbuild configuration now defines the value explicitly. Browser DOM, network and screenshots verified the former blank page and the corrected visible owner sign-in form with zero JavaScript exceptions. Owner-review access tests pass; anonymous catalog/session remain 401. Actual uploaded thumbnails still require normal owner sign-in. Evidence is S:/SymLinks/AppDataRelocated/Temp/okiso-private-local/owner-review-after.png and owner-review-after.json. No deployment or sharing change.
