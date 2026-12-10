import React from "react";
import {
  Activity,
  BarChart3,
  Building2,
  Code2,
  Database,
  Layers,
  Lock,
  Monitor,
  Server,
  ShieldCheck,
  Users,
  Warehouse,
} from "lucide-react";

import ProjectHero from "../components/Projects/CaseStudy/ProjectHero";
import ProjectDemo from "../components/Projects/CaseStudy/ProjectDemo";
import ProjectFeatures from "../components/Projects/CaseStudy/ProjectFeatures";
import ProjectTechStack from "../components/Projects/CaseStudy/ProjectTechStack";
import RequirementAnalysis from "../components/Projects/IMS/RequirementAnalysis";
import WorkflowSection from "../components/Projects/IMS/WorkflowSection";
import ProjectFooterNav from "../components/Projects/ProjectFooterNav";

import IMSVideo from "../assets/Images/IMS/IMSvedio.mp4";
import IMSPoster from "../assets/Images/IMS.png";

const GITHUB_URL = "https://github.com/karenthiran/Inventory-Management-System.git";

const facts = [
  { icon: Building2, label: "Client", value: "University of Jaffna" },
  { icon: Layers, label: "Type", value: "Full-Stack Web App" },
  { icon: Users, label: "Team", value: "Group Project" },
  { icon: Code2, label: "Stack", value: "React · Spring Boot · PostgreSQL" },
];

const features = [
  {
    icon: ShieldCheck,
    title: "Role-based access",
    text: "Secure authentication and authorization so each user only sees what their role allows.",
  },
  {
    icon: Activity,
    title: "Real-time tracking",
    text: "Live inventory status for every item, including issues and returns.",
  },
  {
    icon: Warehouse,
    title: "Multi-location",
    text: "Manage stock across multiple locations from a single system.",
  },
  {
    icon: BarChart3,
    title: "Reporting & analytics",
    text: "A dashboard with reports that turn inventory data into insights.",
  },
];

const techStack = [
  { icon: Monitor, group: "Frontend", items: ["React.js", "HTML", "Tailwind CSS", "JavaScript"] },
  { icon: Server, group: "Backend", items: ["Java", "Spring Boot"] },
  { icon: Database, group: "Database", items: ["PostgreSQL", "AWS RDS"] },
  { icon: Lock, group: "Security", items: ["Spring Security", "JWT Authentication", "BCrypt Encryption"] },
];

// Case-study flow: intro → demo → what it does → stack → how it was built → next
const ProjectIMS = () => {
  return (
    <div>
      <ProjectHero
        eyebrow="Case Study · Web App"
        title="Inventory Management"
        highlight="System"
        summary="A full-stack inventory platform built for the University of Jaffna — secure role-based access, item issue & return tracking, and reporting across multiple locations."
        facts={facts}
        githubUrl={GITHUB_URL}
      />

      <ProjectDemo
        video={IMSVideo}
        poster={IMSPoster}
        frameLabel="Inventory Management System"
        title="System Demo"
        description="A quick walkthrough of the key features, user interface, and workflow in action."
      />

      <ProjectFeatures
        title="What the system does"
        intro="Designed to streamline item tracking, enforce secure role-based access, and provide reliable reporting — built on a scalable architecture for performance and security."
        features={features}
      />

      <ProjectTechStack groups={techStack} />

      <RequirementAnalysis />
      <WorkflowSection />

      <ProjectFooterNav
        next={{ title: "Lookup Gift Store Website", to: "/project-lookup" }}
      />
    </div>
  );
};

export default ProjectIMS;
