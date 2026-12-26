"use client";

import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, Search, X } from "lucide-react";
import { galleryWorks, type GalleryVariant, type GalleryWork } from "@/data/gallery";
import { EditorialDialog } from "./EditorialDialog";
import { AmbientMotionContext, useAmbientVisibility, useMotionAssetsReady } from "./AmbientMotion";

const PAGE_SIZE = 12;
// Caption height relative to column width, so the column balance accounts for it.
const CAPTION_RATIO = .2;

// Null until measured: the static HTML then carries one packing per breakpoint and CSS shows the
// matching one, so hydration never re-packs what is already on screen.
function useColumnCount() {
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    const phone = window.matchMedia("(max-width: 700px)"), wide = window.matchMedia("(min-width: 1180px)");
    const sync = () => setCount(phone.matches ? 2 : wide.matches ? 4 : 3);
    sync();
    phone.addEventListener("change", sync); wide.addEventListener("change", sync);
    return () => { phone.removeEventListener("change", sync); wide.removeEventListener("change", sync); };
  }, []);
  return count;
}

// Pinterest-style packing: each piece drops into the currently shortest column, in catalog order.
function packColumns(works: GalleryWork[], count: number) {
  const columns = Array.from({ length: count }, () => ({ height: 0, works: [] as { work: GalleryWork; index: number }[] }));
  works.forEach((work, index) => {
    const shortest = columns.reduce((best, column) => column.height < best.height - .001 ? column : best);
    shortest.works.push({ work, index });
    shortest.height += work.height / work.width + CAPTION_RATIO;
  });
  return columns;
}

function GalleryThumbnail({ work, eager }: { work: GalleryWork; eager: boolean }) {
  const { ref, active } = useAmbientVisibility();
  // The still thumb paints first; the animation swaps in after load and idle.
  const motionReady = useMotionAssetsReady();
  const animation = work.variants.find((variant) => variant.motion)?.motion;
  return <div ref={ref} className={`ed-gallery-mount ${animation ? "ed-gallery-mount-animation" : ""}`}>
    <img src={active && motionReady && animation ? animation : work.small} alt={work.description} width={work.width} height={work.height} loading={eager ? "eager" : "lazy"} decoding="async" />
    <span className="ed-gallery-expand"><ArrowUpRight size={20} /></span>
    {work.medium === "animation" && <span className="ed-gallery-badge"><Play size={11} /> animated</span>}
  </div>;
}

function GalleryCard({ work, eager, onOpen }: { work: GalleryWork; eager: boolean; onOpen: () => void }) {
  // "name · @handle" credits keep the handle on the mono line, so it never orphans the middot.
  const [name, handle] = work.artist.split(" · ");
  return <article className="ed-gallery-card">
    <button className="ed-gallery-open" aria-label={`View ${work.title} by ${work.artist}`} onClick={onOpen}>
      <GalleryThumbnail work={work} eager={eager} />
      <div className="ed-gallery-card-caption"><span className="ed-gallery-card-title">{name}</span><span className="ed-gallery-version-count">{handle && <>{handle} · </>}{work.variants.length} {work.variants.length === 1 ? 'version' : 'versions'}</span></div>
    </button>
  </article>;
}

function Artwork({ work, variant, animate = false }: { work: GalleryWork; variant: GalleryVariant; animate?: boolean }) {
  const { ref, active } = useAmbientVisibility();
  return <div ref={ref} className="ed-gallery-artwork">
    {variant.video ? <video key={variant.video} controls playsInline preload="metadata" poster={variant.src}
      src={variant.video} aria-label={`${work.title} — ${variant.label}, by ${work.artist}`} />
      : <img src={animate && active && variant.motion ? variant.motion : variant.src} alt={`${work.title} — ${variant.label}, by ${work.artist}`}
      width={variant.width} height={variant.height} decoding="async" />}
  </div>;
}

function ArtworkViewer({ work, onClose, previous, next, position, total }: {
  work: GalleryWork; onClose: () => void; previous: () => void; next: () => void; position: number; total: number;
}) {
  const [variantIndex, setVariantIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const ambient = useContext(AmbientMotionContext);
  const variant = work.variants[variantIndex];
  useEffect(() => { setVariantIndex(0); setPlaying(true); }, [work.id]);
  useEffect(() => {
    const handle = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLVideoElement || event.altKey || event.ctrlKey || event.metaKey || /INPUT|SELECT|TEXTAREA/.test((event.target as HTMLElement)?.tagName)) return;
      if (event.key === "ArrowLeft") { event.preventDefault(); previous(); }
      if (event.key === "ArrowRight") { event.preventDefault(); next(); }
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [previous, next]);
  // Work changes can briefly retain a previous work's variant index.
  const selected = variant || work.variants[0];
  return <EditorialDialog title={work.title} className="ed-gallery-dialog" onClose={onClose}>
    <div className="ed-gallery-viewer">
      <Artwork work={work} variant={selected} animate={playing} />
      <aside className="ed-gallery-details">
        <span className="ed-label">commissioned for okiso</span>
        <h3>{work.artist}</h3>
        {work.artistUrl && <a className="ed-text-link" href={work.artistUrl} target="_blank" rel="noopener noreferrer">artist profile <ArrowUpRight size={16} /></a>}
        {work.workUrl && <a className="ed-text-link" href={work.workUrl} target="_blank" rel="noopener noreferrer">original on skeb <ArrowUpRight size={16} /></a>}
        {work.variants.length > 1 && <div className="ed-gallery-variants" role="group" aria-label="Artwork versions">
          <span className="ed-label">versions</span>
          {work.variants.map((item, index) => <button key={item.src} aria-pressed={index === variantIndex} onClick={() => { setVariantIndex(index); setPlaying(true); }}
            onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" }); }}>
            <img src={item.small || item.src} alt="" width="48" height="48" loading="lazy" /><span>{item.label}</span>
          </button>)}
        </div>}
        {selected.motion && <button className="ed-button" disabled={!ambient} onClick={() => setPlaying(!playing)}>
          {playing && ambient ? <Pause size={15} /> : <Play size={15} />}{!ambient ? "animation paused" : playing ? "pause animation" : "play animation"}
        </button>}
        <div className="ed-gallery-paging"><button className="ed-icon-button" onClick={previous} aria-label="Previous artwork" disabled={total < 2}><ChevronLeft size={18} /></button>
          <span className="ed-label" role="status">{position + 1} / {total}</span><button className="ed-icon-button" onClick={next} aria-label="Next artwork" disabled={total < 2}><ChevronRight size={18} /></button></div>
      </aside>
    </div>
  </EditorialDialog>;
}

export default function CommissionGallery() {
  const [query, setQuery] = useState("");
  const [artist, setArtist] = useState("all");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const columnCount = useColumnCount();
  const search = useRef<HTMLInputElement>(null);
  const artists = useMemo(() => [...new Set(galleryWorks.map((work) => work.artist))], []);
  const filtered = galleryWorks.filter((work) => (artist === "all" || work.artist === artist)
    && `${work.title} ${work.artist} ${work.description}`.toLowerCase().includes(query.trim().toLowerCase()));
  const selectedIndex = filtered.findIndex((work) => work.id === selectedId);
  const selected = filtered[selectedIndex];
  const navigate = (delta: number) => setSelectedId(filtered[(selectedIndex + delta + filtered.length) % filtered.length].id);

  return <div className="ed-page ed-gallery">
    <header className="ed-page-heading ed-gallery-heading"><div><h1>gallery</h1>
      <p>art i’ve commissioned</p></div>
      <div className="ed-gallery-count"><strong>{String(galleryWorks.length).padStart(2, "0")}</strong><span className="ed-label">commissions</span></div>
    </header>
    <div className="ed-gallery-tools">
      <label className="ed-gallery-search"><Search size={17} /><input ref={search} type="search" aria-label="Search commissioned artwork" placeholder="find an artist or artwork" value={query} onChange={(event) => { setQuery(event.target.value); setLimit(PAGE_SIZE); }} />
        {query && <button type="button" aria-label="Clear artwork search" onClick={() => { setQuery(""); search.current?.focus(); }}><X size={16} /></button>}</label>
      <label className="ed-gallery-filter"><span className="ed-label">artist</span><select aria-label="Filter by artist" value={artist} onChange={(event) => { setArtist(event.target.value); setLimit(PAGE_SIZE); }}>
        <option value="all">all artists</option>{artists.map((name) => <option key={name}>{name}</option>)}</select></label>
      <span className="ed-label" role="status">{filtered.length} {filtered.length === 1 ? "work" : "works"}</span>
    </div>
    {filtered.length ? (columnCount ? [columnCount] : [2, 3, 4]).map((count) => <div key={count} className="ed-gallery-grid" data-columns={columnCount ? undefined : count}>{packColumns(filtered.slice(0, limit), count).map((column, columnIndex) => <div key={columnIndex} className="ed-gallery-column">
      {column.works.map(({ work, index }) => <GalleryCard key={work.id} work={work} eager={index < 4} onOpen={() => setSelectedId(work.id)} />)}
    </div>)}</div>) : <div className="ed-empty"><h2>no matches</h2><button className="ed-button" onClick={() => { setArtist("all"); setQuery(""); }}>clear filters</button></div>}
    {limit < filtered.length && <div className="ed-gallery-more"><button className="ed-button" onClick={() => setLimit(limit + PAGE_SIZE)}>show more <ArrowUpRight size={16} /></button></div>}
    {selected && <ArtworkViewer work={selected} onClose={() => setSelectedId(null)} previous={() => navigate(-1)} next={() => navigate(1)} position={selectedIndex} total={filtered.length} />}
  </div>;
}
