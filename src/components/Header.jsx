import { useState } from "react";
import { NavLink } from "react-router-dom";
import Logo from "./Logo";
import { WhatsAppLink } from "./WhatsApp";
import { nav } from "../data/siteConfig";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="container header-row">
        <Logo />
        <nav className={`nav ${open ? "open" : ""}`} aria-label="Main">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === "/"} onClick={() => setOpen(false)}>
              {n.label}
            </NavLink>
          ))}
          <WhatsAppLink event="whatsapp_header_click" className="btn btn-gold nav-cta">Chat on WhatsApp</WhatsAppLink>
        </nav>
        <button className="burger" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
