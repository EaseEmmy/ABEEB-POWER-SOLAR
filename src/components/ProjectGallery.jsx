import { useEffect, useRef, useState } from "react";
import { Img } from "./Pieces";

export default function ProjectGallery({ items }) {
  const [active, setActive] = useState(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((i) => (i + 1) % items.length);
      if (e.key === "ArrowLeft") setActive((i) => (i - 1 + items.length) % items.length);
    };
    document.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [active, items.length]);

  return (
    <>
      <ul className="gallery">
        {items.map((p, i) => (
          <li key={p.id}>
            <button className="gallery-item" onClick={() => setActive(i)} aria-label={`View larger: ${p.alt}`}>
              <Img src={p.src} alt={p.alt} ratio="4 / 3" />
              {(p.title || p.location) && <span className="caption">{[p.title, p.location].filter(Boolean).join(" · ")}</span>}
            </button>
          </li>
        ))}
      </ul>
      {active !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Project photo" onClick={() => setActive(null)}>
          <button ref={closeRef} className="lb-close" onClick={() => setActive(null)} aria-label="Close">×</button>
          {items.length > 1 && <button className="lb-nav lb-prev" onClick={(e) => { e.stopPropagation(); setActive((active - 1 + items.length) % items.length); }} aria-label="Previous photo">‹</button>}
          <div onClick={(e) => e.stopPropagation()}><Img src={items[active].src} alt={items[active].alt} ratio="auto" /></div>
          {items.length > 1 && <button className="lb-nav lb-next" onClick={(e) => { e.stopPropagation(); setActive((active + 1) % items.length); }} aria-label="Next photo">›</button>}
        </div>
      )}
    </>
  );
}
