import Seo from "../components/Seo";
import { CTASection } from "../components/Pieces";
import { publicAsset } from "../data/siteConfig";
import { messages } from "../lib/whatsapp";

const principles = [
  {
    title: "Solar products",
    text: "Explore lithium batteries, solar inverters and charge controllers.",
  },
  {
    title: "Installation options",
    text: "Discuss solar installation for your home, business or organisation.",
  },
  {
    title: "Recommendations",
    text: "Share your property and power needs to find a suitable way forward.",
  },
  {
    title: "After-sales support",
    text: "Get in touch with questions after your product purchase or installation.",
  },
];

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        path="/about"
        description="Learn about Abeeb Power Technology and our solar products and installation options for homes, businesses and organisations across Nigeria."
      />

      <section className="about-hero" aria-labelledby="about-title">
        <div className="container">
          <div className="about-hero-copy">
            <h1 id="about-title">Solar power, made more practical.</h1>
            <p>
              We help homes, businesses and organisations explore solar products and installation
              options for the way they use power.
            </p>
          </div>
          <div className="about-opening-gallery" aria-label="Solar installation photography">
            <img
              src={publicAsset("/images/about/about-solar-planning.jpg")}
              alt="Installers preparing a ground-mounted solar panel array."
              fetchpriority="high"
            />
            <img
              src={publicAsset("/images/about/about-solar-installation-01.jpg")}
              alt="Technicians positioning solar panels on a tiled rooftop."
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section className="about-story section">
        <div className="container">
          <div className="about-section-heading">
            <h2>Providing practical solar solutions for lasting value.</h2>
          </div>
          <div className="about-story-grid">
            <div className="about-story-image">
              <img
                src={publicAsset("/images/about/about-solar-installation-02.jpg")}
                alt="Solar panels being installed on a residential rooftop."
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="about-story-copy">
              <p>
                Abeeb Power Technology supplies solar products and installation options for
                customers across Nigeria. We make it easier to explore equipment and discuss what
                could suit a property and its power needs.
              </p>
              <p>
                From choosing batteries, inverters or charge controllers to asking about an
                installation, our team helps customers take the next step with clear information.
              </p>
              <p>
                We serve enquiries from homes, businesses and organisations, with after-sales
                support available when customers have questions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-principles section section-soft" aria-labelledby="about-principles-title">
        <div className="container">
          <div className="about-principles-heading">
            <div>
              <h2 id="about-principles-title">Support from the first question onward.</h2>
            </div>
            <p>
              Explore products, talk through your requirements and get support after purchase or
              installation.
            </p>
          </div>
          <div className="about-principles-grid">
            {principles.map((principle, index) => (
              <article className="about-principle" key={principle.title}>
                <span className="about-principle-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-systems section">
        <div className="container about-systems-grid">
          <div className="about-systems-image">
            <img
              src={publicAsset("/images/about/about-solar-installation-03.jpg")}
              alt="Installed solar inverters and battery storage equipment."
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="about-systems-copy">
            <h2>Powering homes and businesses with considered choices.</h2>
            <p>
              Solar systems bring together products that need to work for a property and its
              appliances. Abeeb Power can help you explore batteries, inverters, charge controllers
              and installation options in one conversation.
            </p>
            <ul>
              <li>Discuss your appliances and energy needs</li>
              <li>Explore available solar product options</li>
              <li>Ask about installation and ongoing support</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="about-purpose section section-soft">
        <div className="container about-purpose-grid">
          <div className="about-purpose-copy">
            <h2>Making the move to solar easier to understand.</h2>
            <p>
              Every home and business uses power differently. We start by listening to what you
              need, then help you explore practical product and installation options for your
              situation.
            </p>
          </div>
          <div className="about-purpose-gallery" aria-label="Solar power equipment and installation">
            <img
              src={publicAsset("/images/about/about-solar-installation-04.jpg")}
              alt="Solar inverter and battery equipment installed indoors."
              loading="lazy"
              decoding="async"
            />
            <img
              src={publicAsset("/images/about/about-solar-installation-05.jpg")}
              alt="Solar panels connected to an inverter and lithium battery storage."
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <CTASection
        title="Let’s talk about your power needs."
        text="Ask Abeeb Power about solar products, prices or installation options."
        message={messages.general}
        event="whatsapp_header_click"
        label="Chat on WhatsApp"
      />
    </>
  );
}
