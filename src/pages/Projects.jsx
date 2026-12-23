import Seo from "../components/Seo";
import { WhatsAppLink } from "../components/WhatsApp";
import { projects } from "../data/projects";
import { publicAsset } from "../data/siteConfig";
import { messages } from "../lib/whatsapp";

const projectDetails = [
  {
    title: "Plan for the roof and the site",
    text: "A rooftop layout depends on usable space, roof condition and the way the property is used.",
    focus: ["Available roof area", "Panel placement", "Site access"],
  },
  {
    title: "Make the panel layout work for the property",
    text: "The installation setting and roof shape help guide the discussion about a suitable panel arrangement.",
    focus: ["Roof shape", "Mounting approach", "Installation requirements"],
  },
  {
    title: "Consider the details during installation",
    text: "Solar projects involve more than panels. Talk through the equipment, location and work involved.",
    focus: ["Equipment options", "Property requirements", "Project scope"],
  },
  {
    title: "Bring solar and storage together",
    text: "Explore how panels, batteries and inverters can be considered together for your power needs.",
    focus: ["Battery storage", "Inverter options", "Backup priorities"],
  },
];

const planningTopics = [
  {
    title: "Your property",
    text: "Roof space, site access and the intended installation area help shape the conversation.",
  },
  {
    title: "Your energy needs",
    text: "Think about the appliances and everyday activities you want a solar system to support.",
  },
  {
    title: "The system options",
    text: "Ask about panels, inverters and batteries, and how the different parts work together.",
  },
];

export default function Projects() {
  return (
    <>
      <Seo
        title="Solar Project Gallery"
        path="/projects"
        description="Explore solar installation and equipment imagery, plus practical considerations for planning a solar project in Nigeria."
      />

      <section className="projects-hero" aria-labelledby="projects-title">
        <div className="container projects-hero-layout">
          <div className="projects-hero-copy">
            <h1 id="projects-title">Solar project ideas for your property.</h1>
            <p>
              Explore solar installation and equipment imagery, then start a conversation about
              what could work for your home or business.
            </p>
            <div className="projects-hero-actions">
              <a className="btn btn-gold" href="#project-gallery">Explore the gallery</a>
              <WhatsAppLink
                className="btn btn-outline"
                message={messages.installation()}
                event="whatsapp_projects_click"
              >
                Discuss your project
              </WhatsAppLink>
            </div>
          </div>
          <div className="projects-hero-visual">
            <img src={projects[1].src} alt={projects[1].alt} fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="projects-highlights" aria-label="Solar project topics">
        <div className="container projects-highlights-grid">
          <p>Rooftop solar</p>
          <p>Installation planning</p>
          <p>Panels and energy storage</p>
        </div>
      </section>

      <section className="projects-gallery section" id="project-gallery">
        <div className="container">
          <div className="projects-section-heading">
            <h2>Explore the parts of a solar project.</h2>
            <p>
              These images illustrate common solar setups and installation settings. Your own
              project will depend on the property and its energy needs.
            </p>
          </div>
          <div className="projects-gallery-list">
            {projects.map((project, index) => {
              const details = projectDetails[index];
              return (
                <article className="projects-gallery-card" key={project.id}>
                  <img src={project.src} alt={project.alt} loading="lazy" decoding="async" />
                  <div className="projects-gallery-copy">
                    <div className="projects-gallery-label">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <span>{project.category}</span>
                    </div>
                    <h3>{details.title}</h3>
                    <p>{details.text}</p>
                    <ul>
                      {details.focus.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="projects-planning section section-soft">
        <div className="container">
          <div className="projects-section-heading">
            <h2>Good solar planning starts with good questions.</h2>
            <p>Use these topics to start thinking about the right next step for your property.</p>
          </div>
          <div className="projects-planning-grid">
            {planningTopics.map((topic, index) => (
              <article key={topic.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{topic.title}</h3>
                <p>{topic.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-recommendation section">
        <div className="container">
          <div className="projects-recommendation-panel">
            <div>
              <h2>Not sure where to start?</h2>
              <p>
                Tell Abeeb Power about your property and what you want to power. We can help you
                explore the questions and options to consider.
              </p>
              <WhatsAppLink
                className="btn btn-gold"
                message={messages.installation()}
                event="whatsapp_projects_click"
              >
                Talk about your project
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
