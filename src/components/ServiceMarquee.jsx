import { useEffect, useRef, useState } from "react";

const serviceHighlights = [
  {
    title: "Solar system planning",
    description: "Share your property and power needs to explore suitable products and installation options.",
    icon: "planning",
  },
  {
    title: "Installation support",
    description: "Discuss solar installation options for your home, business or organisation.",
    icon: "installation",
  },
  {
    title: "After-sales support",
    description: "Get in touch with questions about your products or installation after purchase.",
    icon: "support",
  },
];

function ServiceIcon({ name }) {
  if (name === "planning") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M8 12h32v24H8zM14 19h6m4 0h10M14 25h20M14 31h12" />
        <path d="M17 7v5m14-5v5" />
      </svg>
    );
  }

  if (name === "installation") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M7 21 24 8l17 13M12 19v21h24V19M20 40V27h8v13" />
        <path d="M18 18h12M18 22h12" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M10 26v-4a14 14 0 0 1 28 0v4M10 25h5v11h-5a3 3 0 0 1-3-3v-5a3 3 0 0 1 3-3Zm28 0h-5v11h5a3 3 0 0 0 3-3v-5a3 3 0 0 0-3-3Z" />
      <path d="M33 36a9 9 0 0 1-9 5h-3" />
    </svg>
  );
}

export default function ServiceMarquee() {
  const marqueeRef = useRef(null);
  const dragRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  const motionPaused = paused || reducedMotion;

  function startDrag(event) {
    if (reducedMotion || event.button !== 0 || !marqueeRef.current) return;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: marqueeRef.current.scrollLeft,
    };
    marqueeRef.current.setPointerCapture(event.pointerId);
    setDragging(true);
  }

  function moveDrag(event) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId || !marqueeRef.current) return;
    marqueeRef.current.scrollLeft = drag.startScroll - (event.clientX - drag.startX);
  }

  function stopDrag(event) {
    if (!dragRef.current || dragRef.current.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setDragging(false);
  }

  return (
    <section className="home-services section section-soft" aria-labelledby="home-services-title">
      <div className="container">
        <div className="home-services-heading" data-scroll-reveal="ready">
          <div>
            <h2 id="home-services-title">Support from planning to installation.</h2>
            <p>Explore practical help for your solar product and installation enquiry.</p>
          </div>
          <button
            className="home-services-motion-control"
            type="button"
            aria-pressed={paused}
            disabled={reducedMotion}
            onClick={() => setPaused((current) => !current)}
          >
            {reducedMotion ? "Motion reduced" : paused ? "Resume movement" : "Pause movement"}
          </button>
        </div>
        <div
          ref={marqueeRef}
          className="home-services-marquee"
          data-paused={motionPaused}
          data-dragging={dragging}
          role="group"
          aria-label="Abeeb Power service highlights"
          tabIndex={0}
          data-scroll-reveal="ready"
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={stopDrag}
          onPointerCancel={stopDrag}
          onLostPointerCapture={stopDrag}
        >
          <div className="home-services-track">
            {[0, 1].map((copy) => (
              <div className="home-services-group" role="list" aria-hidden={copy === 1} key={copy}>
                {serviceHighlights.map((service) => (
                  <article className="home-service-card" role="listitem" key={service.title}>
                    <span className="home-service-icon"><ServiceIcon name={service.icon} /></span>
                    <div className="home-service-copy">
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
