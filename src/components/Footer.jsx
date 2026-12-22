import { Link } from "react-router-dom";
import { nav, siteConfig as s } from "../data/siteConfig";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="footer-wordmark" aria-label="Abeeb Power home">
            ABEEB <strong>POWER</strong>
          </Link>
          <p className="muted-on-dark">{s.tagline}</p>
          <p className="muted-on-dark small">
            Solar products and installation for homes, businesses and organisations. {s.coverage}.
          </p>
        </div>
        <div>
          <h3>Pages</h3>
          <ul>{nav.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}</ul>
        </div>
        <div>
          <h3>Contact</h3>
          <ul>
            <li><a href={`tel:${s.phone.tel}`}>Call {s.phone.display}</a></li>
            <li><a href={`https://wa.me/${s.whatsapp.intl}`} target="_blank" rel="noopener noreferrer">WhatsApp {s.whatsapp.display}</a></li>
            <li><a href={`mailto:${s.email}`}>{s.email}</a></li>
            <li>{s.address}</li>
          </ul>
        </div>
      </div>
      <div className="container footer-base">
        <span>© {new Date().getFullYear()} {s.name}. All rights reserved.</span>
      </div>
    </footer>
  );
}
