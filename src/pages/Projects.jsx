import Seo from "../components/Seo";
import ProjectGallery from "../components/ProjectGallery";
import { CTASection } from "../components/Pieces";
import { projects } from "../data/projects";
import { messages } from "../lib/whatsapp";

export default function Projects() {
  return (
    <>
      <Seo title="Installation Projects" path="/projects" description="Solar installation projects completed by Abeeb Power Technology in Nigeria." />
      <section className="page-hero"><div className="container"><h1>Installation projects</h1><p className="lead">Explore completed solar and battery installations by Abeeb Power Technology.</p></div></section>
      <section className="section"><div className="container"><ProjectGallery items={projects} /></div></section>
      <CTASection title="Want a similar installation?" text="Tell us about your property and we will advise on next steps."
        message={messages.installation()} event="whatsapp_installation_click" label="Request an Installation Quote" />
    </>
  );
}
