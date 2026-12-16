import Seo from "../components/Seo";
import { SectionHeading, CTASection } from "../components/Pieces";
import { messages } from "../lib/whatsapp";

// Proposed process: client to confirm before launch.
const steps = [
  ["Customer enquiry", "You contact us on WhatsApp."],
  ["Discussion of power needs", "We learn what you need to power."],
  ["Site or project assessment", "Where required, we assess the site."],
  ["Product and system recommendation", "We recommend suitable products."],
  ["Quotation and approval", "You review the quote and approve."],
  ["Installation and handover", "We install and hand over the system."],
  ["After-sales support", "We remain available afterwards."],
];
const audiences = ["Homes", "Businesses", "Factories", "Churches", "Schools", "Hospitals", "Contractors", "Institutions"];

export default function InstallationServices() {
  return (
    <>
      <Seo title="Solar Installation" path="/solar-installation" description="Solar installation for homes, businesses, factories, churches, schools, hospitals and institutions across Nigeria. Request a quote on WhatsApp." />
      <section className="page-hero"><div className="container"><h1>Solar installation</h1><p className="lead">Tell us about your property and power needs. We will guide you on the next step.</p></div></section>

      <section className="section">
        <div className="container">
          <SectionHeading title="Who the service is for" />
          <ul className="chips">{audiences.map((a) => <li key={a}>{a}</li>)}</ul>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeading title="How it works" intro="A proposed process, shared so you know what to expect." />
          <ol className="steps">
            {steps.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Coverage</h2>
          <p>We take on projects across all 36 states in Nigeria.</p>
        </div>
      </section>

      <CTASection title="Ready to explore solar for your property?" text="Share your location and power needs to get started."
        message={messages.installation()} event="whatsapp_installation_click" label="Request an Installation Quote" />
    </>
  );
}
