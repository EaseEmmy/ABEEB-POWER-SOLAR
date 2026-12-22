import { useEffect, useState } from "react";

export default function InstallationShowcase({ items }) {
  const [offset, setOffset] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion || items.length < 2) return undefined;
    const interval = window.setInterval(() => {
      setOffset((current) => (current + 1) % items.length);
    }, 4800);
    return () => window.clearInterval(interval);
  }, [items.length, paused, reducedMotion]);

  const arrangedItems = items.map((_, slot) => items[(slot + offset) % items.length]);

  return (
    <div className="home-project-gallery">
      <div className="home-project-bento" role="group" aria-label="Completed solar installation photos">
        {arrangedItems.map((item, index) => (
          <figure
            className={`home-project-tile home-project-tile-${index + 1}`}
            key={`${item.id}-${offset}`}
            style={{ "--tile-index": index }}
          >
            <img className="home-project-image" src={item.src} alt={item.alt} loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
      <div className="home-project-gallery-footer">
        <button
          className="home-project-motion-control"
          type="button"
          aria-pressed={paused}
          disabled={reducedMotion}
          onClick={() => setPaused((current) => !current)}
        >
          {reducedMotion ? "Motion reduced" : paused ? "Resume image movement" : "Pause image movement"}
        </button>
      </div>
    </div>
  );
}
