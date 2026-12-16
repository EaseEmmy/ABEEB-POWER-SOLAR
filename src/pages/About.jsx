import Seo from "../components/Seo";
import { SectionHeading, CTASection } from "../components/Pieces";
import { siteConfig as s } from "../data/siteConfig";
import { messages } from "../lib/whatsapp";

export default function About() {
  return (
    <>
      <Seo title="About Us" path="/about" description="Learn about Abeeb Power Technology: solar products and installation for homes, businesses and organisations across Nigeria." />
      <section className="page-hero"><div className="container"><h1>About {s.name}</h1><p className="lead">Solar products and installation, backed by competitive pricing and responsive after-sales service.</p></div></section>

      <section className="section">
        <div className="container prose">
          <h2>Who we are</h2>
          <p>{s.name} provides solar products and installation solutions for homes, businesses, and organisations. We help customers explore practical options for their power needs.</p>
          <h2>What we do</h2>
          <p>We supply lithium batteries, inverters and solar charge controllers, and we install solar power systems.</p>
          <h2>Where our products come from</h2>
          <p>We produce some of our products ourselves and source others from suppliers. Ask us on WhatsApp about any specific item.</p>
          <h2>Our service approach</h2>
          <p>We keep pricing competitive and stay available after the sale, so customers have support when they need it.</p>
          <h2>Where we serve</h2>
          <p>{s.coverage}. Our workshop is at {s.address}.</p>
        </div>
      </section>
      <CTASection title="Speak with our team" text="Ask about products, prices or installation." message={messages.general} event="whatsapp_header_click" label="Chat on WhatsApp" />
    </>
  );
}
