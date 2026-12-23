import Seo from "../components/Seo";
import { WhatsAppLink } from "../components/WhatsApp";
import { publicAsset } from "../data/siteConfig";
import { messages } from "../lib/whatsapp";

const reasons = [
  {
    title: "Recommendations for your property",
    text: "Start with your space, energy use and the appliances you want to power.",
  },
  {
    title: "Practical product guidance",
    text: "Explore panels, batteries and inverters in terms you can understand.",
  },
  {
    title: "A clear way forward",
    text: "Discuss the scope, location and next steps before deciding how to proceed.",
  },
  {
    title: "Support beyond the enquiry",
    text: "Get in touch with questions about your products or installation.",
  },
];

const installationServices = [
  {
    label: "Residential",
    title: "Solar panel installation",
    text: "Discuss a rooftop or ground-mounted solar setup for your property.",
    image: "/images/installation/installation-roof-system.jpg",
    alt: "A home rooftop fitted with solar panels.",
    focus: ["Roof and available space", "Energy priorities", "System options"],
  },
  {
    label: "Storage",
    title: "Battery storage and backup",
    text: "Explore energy storage for the times your property needs backup power.",
    image: "/images/installation/installation-teamwork.jpg",
    alt: "Solar inverter and battery equipment installed beside a building.",
    focus: ["Backup needs", "Battery options", "Inverter compatibility"],
  },
  {
    label: "Installation planning",
    title: "Installation planning",
    text: "Talk through your property, the installation scope and equipment options.",
    image: "/images/projects/installation-project-03.jpg",
    alt: "Workers fitting solar panels on a residential roof.",
    focus: ["Site requirements", "Equipment placement", "Installation scope"],
  },
  {
    label: "Commercial",
    title: "Commercial solar",
    text: "Discuss solar options for a business, workplace or institution.",
    image: "/images/installation/installation-inverter-system.jpg",
    alt: "Solar panels arranged across an expansive rooftop.",
    focus: ["Property requirements", "Energy priorities", "System planning"],
  },
];

const steps = [
  {
    title: "Tell us what you need",
    text: "Share your location, property type and the appliances you want to power.",
  },
  {
    title: "Explore suitable options",
    text: "Discuss products, installation requirements and the quotation for your project.",
  },
  {
    title: "Plan the next step",
    text: "Review the proposal and decide how you would like to continue.",
  },
];

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 12 4 4 8-8" />
    </svg>
  );
}

export default function InstallationServices() {
  return (
    <>
      <Seo
        title="Solar Installation"
        path="/solar-installation"
        description="Explore solar panel installation, battery storage and solar options for homes, businesses and institutions across Nigeria."
      />

      <section className="installation-hero" aria-labelledby="installation-title">
        <div className="container installation-hero-layout">
          <div className="installation-hero-copy">
            <h1 id="installation-title">Solar installation, planned around you.</h1>
            <p>
              Explore a practical solar solution for your property, power needs and plans for
              reliable energy.
            </p>
            <div className="installation-hero-actions">
              <WhatsAppLink
                className="btn btn-gold"
                message={messages.installation()}
                event="whatsapp_installation_click"
              >
                Request an installation quote
              </WhatsAppLink>
              <a className="btn btn-outline" href="#installation-services">
                Explore installation options
              </a>
            </div>
          </div>
          <div className="installation-hero-visual">
            <img
              src={publicAsset("/images/installation/installation-residential.jpg")}
              alt="A worker stands beneath a solar panel array at an installation site."
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className="installation-guidance section" id="installation-guidance">
        <div className="container installation-guidance-grid">
          <div className="installation-guidance-image">
            <img
              src={publicAsset("/images/installation/installation-guidance.jpg")}
              alt="A worker holding a hard hat during project planning."
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="installation-guidance-panel">
            <h2>Why choose Abeeb Power?</h2>
            <ul className="installation-reasons">
              {reasons.map((reason) => (
                <li key={reason.title}>
                  <span className="installation-check"><CheckIcon /></span>
                  <span>
                    <strong>{reason.title}</strong>
                    <span>{reason.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="installation-clarity section section-soft">
        <div className="container">
          <div className="installation-section-heading">
            <h2>Make your next solar decision with more clarity.</h2>
            <p>
              Solar can feel complicated at first. Start with what matters at your property and
              explore the options one conversation at a time.
            </p>
          </div>
          <div className="installation-clarity-grid">
            <article>
              <span>01</span>
              <h3>Understand your energy use</h3>
              <p>List the appliances and spaces you want your system to support.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Compare the right options</h3>
              <p>Talk through system types, storage and the details that matter to you.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Know what happens next</h3>
              <p>Ask about the installation scope, location and quotation before proceeding.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="installation-why section">
        <div className="container installation-why-grid">
          <div className="installation-why-image">
            <img
              src={publicAsset("/images/installation/installation-roof-system.jpg")}
              alt="Solar panels installed on the roof of a home."
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="installation-why-copy">
            <h2>Solar that starts with what matters to you.</h2>
            <p>
              Your property, energy use and priorities shape the conversation. Abeeb Power helps
              you explore products and installation options before you choose a way forward.
            </p>
            <ol>
              <li><span>01</span><strong>A plan shaped around your property</strong></li>
              <li><span>02</span><strong>Clear, practical product guidance</strong></li>
              <li><span>03</span><strong>Options for solar and battery storage</strong></li>
              <li><span>04</span><strong>A point of contact for your questions</strong></li>
            </ol>
          </div>
        </div>
      </section>

      <section className="installation-services section section-soft" id="installation-services">
        <div className="container">
          <div className="installation-section-heading">
            <h2>Practical solar solutions for the way you live and work.</h2>
            <p>
              From a family home to a commercial site, start with the needs of your space and
              discuss the options with our team.
            </p>
          </div>
          <div className="installation-service-list">
            {installationServices.map((service, index) => (
              <article className="installation-service-card" key={service.title}>
                <img
                  src={publicAsset(service.image)}
                  alt={service.alt}
                  loading="lazy"
                  decoding="async"
                />
                <div className="installation-service-copy">
                  <div className="installation-service-label">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span>{service.label}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <ul>
                    {service.focus.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <WhatsAppLink
                    className="btn btn-navy"
                    message={messages.installation()}
                    event="whatsapp_installation_click"
                  >
                    Ask about this option
                  </WhatsAppLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="installation-process section section-soft">
        <div className="container">
          <div className="installation-section-heading">
            <h2>From first conversation to next steps.</h2>
            <p>Tell us what you are planning and we can take it from there together.</p>
          </div>
          <ol className="installation-steps">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="installation-recommendation section">
        <div className="container">
          <div className="installation-recommendation-panel">
            <div>
              <h2>Not sure which solar option you need?</h2>
              <p>
                Tell us what you are trying to power. We can help you understand the options to
                consider for your property.
              </p>
              <WhatsAppLink
                className="btn btn-gold"
                message={messages.installation()}
                event="whatsapp_installation_click"
              >
                Get guidance on WhatsApp
              </WhatsAppLink>
            </div>
            <img
              src={publicAsset("/images/installation/installation-solar-array.jpg")}
              alt=""
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>
    </>
  );
}
