import Seo from "../components/Seo";
import ContactForm from "../components/ContactForm";
import { WhatsAppLink } from "../components/WhatsApp";
import { siteConfig as s } from "../data/siteConfig";

export default function Contact() {
  return (
    <>
      <Seo title="Contact Us" path="/contact" description="Contact Abeeb Power Technology by WhatsApp, phone or email. Workshop at 22 Oshodi Road, Oshodi, Lagos. Serving all 36 states in Nigeria." />
      <section className="page-hero"><div className="container"><h1>Contact us</h1><p className="lead">The fastest way to reach us is WhatsApp.</p></div></section>
      <section className="section">
        <div className="container split">
          <div>
            <h2>Get in touch</h2>
            <ul className="contact-list">
              <li><strong>WhatsApp</strong><a href={`https://wa.me/${s.whatsapp.intl}`} target="_blank" rel="noopener noreferrer">{s.whatsapp.display}</a></li>
              <li><strong>Phone</strong><a href={`tel:${s.phone.tel}`}>{s.phone.display}</a></li>
              <li><strong>Email</strong><a href={`mailto:${s.email}`}>{s.email}</a></li>
              <li><strong>Address</strong><span>{s.address}</span></li>
              <li><strong>Coverage</strong><span>{s.coverage}</span></li>
            </ul>
            <WhatsAppLink event="whatsapp_contact_click">Chat on WhatsApp</WhatsAppLink>
            {s.mapUrl
              ? <p><a href={s.mapUrl} target="_blank" rel="noopener noreferrer">Get directions</a></p>
              : <p className="small">Map link will be added once the exact location is verified.</p>}
          </div>
          <div><h2>Send an enquiry</h2><ContactForm /></div>
        </div>
      </section>
    </>
  );
}
