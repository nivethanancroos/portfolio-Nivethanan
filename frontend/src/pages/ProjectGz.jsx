import React from "react";
import {
  Code2,
  Database,
  Frame,
  LayoutDashboard,
  Monitor,
  MonitorSmartphone,
  Palette,
  PenTool,
  Plug,
  Rocket,
  Server,
  ShoppingBag,
} from "lucide-react";

import ProjectHero from "../components/Projects/CaseStudy/ProjectHero";
import ProjectDemo from "../components/Projects/CaseStudy/ProjectDemo";
import ProjectFeatures from "../components/Projects/CaseStudy/ProjectFeatures";
import ProjectDesign from "../components/Projects/CaseStudy/ProjectDesign";
import ProjectTechStack from "../components/Projects/CaseStudy/ProjectTechStack";
import ProjectFooterNav from "../components/Projects/ProjectFooterNav";

import GzVideo from "../assets/Images/Gz/Gzvedio.mp4";
import GzPoster from "../assets/Images/graz-gallery-art-portfolio.jpg";
import GzDesignBoard from "../assets/Images/GZUIUX.png";

const LIVE_URL = "https://www.grazartgallery.com/";
const GITHUB_URL = "https://github.com/nivethanancroos/graz-art-website.git";
const DESIGN_URL =
  "https://app.visily.ai/projects/e40fae56-d69b-4ac1-bf4e-00dd70f954db/boards/2498406";

const facts = [
  { icon: Palette, label: "Client", value: "Graz Art Gallery" },
  { icon: ShoppingBag, label: "Type", value: "E-commerce Art Gallery" },
  { icon: PenTool, label: "Scope", value: "UI/UX Design & Development" },
  { icon: Code2, label: "Stack", value: "React · Node.js · MongoDB" },
];

const features = [
  {
    icon: MonitorSmartphone,
    title: "Responsive on every device",
    text: "A modern interface optimized to look and work great on phones, tablets, and desktops.",
  },
  {
    icon: Frame,
    title: "Artwork & product showcase",
    text: "Dynamic display of artworks, portraits, and custom framing services for customers to explore.",
  },
  {
    icon: LayoutDashboard,
    title: "Admin dashboard",
    text: "Backend-driven gallery and product management so administrators can update the store easily.",
  },
  {
    icon: Rocket,
    title: "Fast & SEO-friendly",
    text: "A scalable architecture built for quick loading and search-engine discoverability.",
  },
];

const techStack = [
  { icon: Monitor, group: "Frontend", items: ["React.js", "Tailwind CSS", "JavaScript", "HTML5", "CSS3"] },
  { icon: Server, group: "Backend", items: ["Node.js", "Express.js"] },
  { icon: Database, group: "Database", items: ["MongoDB"] },
  { icon: Plug, group: "Integrations", items: ["REST API", "Responsive Design", "Cloud Image Storage"] },
];

// Case-study flow: intro → demo → what it does → stack → design → next
const ProjectGz = () => {
  return (
    <div>
      <ProjectHero
        eyebrow="Case Study · E-commerce"
        title="Graz Art Gallery"
        highlight="Website"
        summary="A modern full-stack e-commerce art gallery platform to showcase artworks, portraits, and custom framing services — with dynamic product management and an intuitive experience for customers and administrators."
        facts={facts}
        liveUrl={LIVE_URL}
        githubUrl={GITHUB_URL}
      />

      <ProjectDemo
        video={GzVideo}
        poster={GzPoster}
        frameLabel="grazartgallery.com"
        title="Website Demo"
        description="A quick walkthrough of the gallery's key features, user interface, and shopping experience."
      />

      <ProjectFeatures
        title="What the website does"
        intro="Built to give Graz Art Gallery a seamless online shopping experience, backed by secure backend integration and easy content management."
        features={features}
      />

      <ProjectTechStack groups={techStack} />

      <ProjectDesign
        title="From wireframes to high-fidelity"
        description="Designed a modern, user-centered interface focused on seamless product discovery, a personalized gifting experience, and smooth navigation — from reusable components to complete page layouts."
        image={GzDesignBoard}
        imageAlt="Graz Art Gallery design board: navbar and hero components, landing page, gallery pages, about, contact, and terms pages"
        tools={["Figma", "Adobe Photoshop", "Adobe Illustrator"]}
        boardUrl={DESIGN_URL}
      />

      <ProjectFooterNav
        next={{ title: "Inventory Management System", to: "/project-ims" }}
      />
    </div>
  );
};

export default ProjectGz;
