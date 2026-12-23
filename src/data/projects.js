// User-supplied installation imagery for visual reference; client-specific project details are not provided.
import { publicAsset } from "./siteConfig";

export const projects = [
  {
    id: "installation-01",
    src: "/images/projects/installation-project-01.jpg",
    alt: "Installers positioning a solar panel on a residential rooftop.",
    category: "Roof installation in progress",
    title: null,
    location: null,
  },
  {
    id: "installation-02",
    src: "/images/projects/installation-project-02.jpg",
    alt: "Solar panels installed across a corrugated rooftop.",
    category: "Rooftop solar array",
    title: null,
    location: null,
  },
  {
    id: "installation-03",
    src: "/images/projects/installation-project-03.jpg",
    alt: "Technician working beside solar panels on a pitched residential roof.",
    category: "Solar panel fitting",
    title: null,
    location: null,
  },
  {
    id: "installation-04",
    src: "/images/projects/installation-project-04.jpg",
    alt: "Hybrid inverters and battery storage systems installed indoors.",
    category: "Inverter and battery storage",
    title: null,
    location: null,
  },
].map((project) => ({
  ...project,
  src: publicAsset(project.src),
}));
