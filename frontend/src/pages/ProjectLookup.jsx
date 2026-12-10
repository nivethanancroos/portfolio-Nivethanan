import React from "react";
import {
  Cloud,
  CloudUpload,
  Code2,
  Database,
  Gauge,
  Globe,
  Images,
  Monitor,
  MonitorSmartphone,
  Server,
  ShoppingBag,
  Store,
} from "lucide-react";

import ProjectHero from "../components/Projects/CaseStudy/ProjectHero";
import ProjectDemo from "../components/Projects/CaseStudy/ProjectDemo";
import ProjectFeatures from "../components/Projects/CaseStudy/ProjectFeatures";
import ProjectTechStack from "../components/Projects/CaseStudy/ProjectTechStack";
import ProjectFooterNav from "../components/Projects/ProjectFooterNav";

import LookupVideo from "../assets/Images/Lookup/LookupVedio.mp4";
import LookupPoster from "../assets/Images/lookup-portfolio2.jpg";

const LIVE_URL = "https://www.lookuplk.com/";
const GITHUB_URL = "https://github.com/nivethanancroos/lookup-website.git";

const facts = [
  { icon: Store, label: "Client", value: "Lookup Gift Store" },
  { icon: ShoppingBag, label: "Type", value: "E-commerce Showcase" },
  { icon: Code2, label: "Stack", value: "React · Node.js · MongoDB" },
  { icon: Globe, label: "Hosting", value: "Vercel · Cloudinary" },
];

const features = [
  {
    icon: MonitorSmartphone,
    title: "Responsive modern UI",
    text: "A clean Tailwind CSS interface that adapts smoothly from phones to large desktops.",
  },
  {
    icon: Images,
    title: "Dynamic gallery & products",
    text: "Backend-driven gallery and product management, so the store can update its showcase without code changes.",
  },
  {
    icon: CloudUpload,
    title: "Cloud image handling",
    text: "Image upload and optimization through Cloudinary for fast, high-quality visuals.",
  },
  {
    icon: Gauge,
    title: "Fast & SEO-friendly",
    text: "Optimized performance and search-friendly pages for a quick, discoverable shopping experience.",
  },
];

const techStack = [
  { icon: Monitor, group: "Frontend", items: ["React.js", "Tailwind CSS", "JavaScript", "HTML5"] },
  { icon: Server, group: "Backend", items: ["Node.js", "Express.js"] },
  { icon: Database, group: "Database", items: ["MongoDB"] },
  { icon: Cloud, group: "Cloud & Deployment", items: ["Cloudinary", "Vercel"] },
];

// Case-study flow: intro → demo → what it does → stack → next
const ProjectLookup = () => {
  return (
    <div>
      <ProjectHero
        eyebrow="Case Study · E-commerce"
        title="Lookup Gift Store"
        highlight="Website"
        summary="A modern full-stack showcase website for Lookup — a personalized gift store specializing in digital art, photo frames, and custom gifts — with dynamic gallery management and cloud-based image handling."
        facts={facts}
        liveUrl={LIVE_URL}
        githubUrl={GITHUB_URL}
      />

      <ProjectDemo
        video={LookupVideo}
        poster={LookupPoster}
        frameLabel="lookuplk.com"
        title="Website Demo"
        description="A quick walkthrough of the store's key features, user interface, and browsing experience."
      />

      <ProjectFeatures
        title="What the website does"
        intro="Built to give Lookup an engaging online presence — showcasing their products beautifully while keeping the gallery easy to manage."
        features={features}
      />

      <ProjectTechStack groups={techStack} />

      <ProjectFooterNav
        next={{ title: "Graz Art Gallery Website", to: "/project-gz" }}
      />
    </div>
  );
};

export default ProjectLookup;
