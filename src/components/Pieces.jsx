import { useState } from "react";
import { WhatsAppLink } from "./WhatsApp";

export function SectionHeading({ title, intro, light = false, children }) {
  return (
    <div className={`section-heading ${light ? "on-dark" : ""}`}>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
      {children}
    </div>
  );
}

// Shows the real image if it loads; otherwise a neutral "photo to be added" slot.
export function Img({ src, alt, ratio = "4 / 3", label = "Photo to be added" }) {
  const [failed, setFailed] = useState(!src);
  return failed ? (
    <div className="img-slot" style={{ aspectRatio: ratio }} role="img" aria-label={label}><span>{label}</span></div>
  ) : (
    <img className="img" src={src} alt={alt} loading="lazy" style={{ aspectRatio: ratio }} onError={() => setFailed(true)} />
  );
}

export function CTASection({ title, text, message, event, label }) {
  return (
    <section className="cta">
      <div className="container cta-inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <WhatsAppLink message={message} event={event}>{label}</WhatsAppLink>
      </div>
    </section>
  );
}
