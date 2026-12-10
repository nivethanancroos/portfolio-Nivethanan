import React from "react";
import { motion as Motion } from "framer-motion";
import {
  Cloud,
  Database,
  MonitorSmartphone,
  PenTool,
  Server,
  Wrench,
} from "lucide-react";
import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiFlutter,
  SiSpringboot,
  SiNodedotjs,
  SiExpress,
  SiGraphql,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiVercel,
  SiCloudinary,
  SiGit,
  SiGithub,
  SiPostman,
  SiFigma,
  SiCanva,
} from "react-icons/si";
import { FaAws, FaJava } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import {
  TbApi,
  TbBrandAdobePhotoshop,
  TbBrandAdobeIllustrator,
} from "react-icons/tb";
import visily from "../../assets/Images/visily-logo.png";

// Each logo sits on a white tile, so brand colours stay visible in dark mode.
// `color` omitted = uses the dark ink colour (for black logos like GitHub, Next.js).
const groups = [
  {
    title: "Frontend & Mobile",
    icon: MonitorSmartphone,
    items: [
      { name: "React", Icon: SiReact, color: "#149ECA" },
      { name: "Next.js", Icon: SiNextdotjs },
      { name: "JavaScript", Icon: SiJavascript, color: "#E5C400" },
      { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", Icon: SiCss, color: "#1572B6" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Flutter", Icon: SiFlutter, color: "#02569B" },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    items: [
      { name: "Java", Icon: FaJava, color: "#E76F00" },
      { name: "Spring Boot", Icon: SiSpringboot, color: "#6DB33F" },
      { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", Icon: SiExpress },
      { name: "GraphQL", Icon: SiGraphql, color: "#E10098" },
      { name: "REST APIs", Icon: TbApi },
    ],
  },
  {
    title: "Database",
    icon: Database,
    items: [
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
      { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
      { name: "DynamoDB", Icon: FaAws, color: "#FF9900" },
    ],
  },
  {
    title: "Cloud & Deployment",
    icon: Cloud,
    items: [
      { name: "AWS (CDK · S3 · CloudFront · CodePipeline)", Icon: FaAws, color: "#FF9900" },
      { name: "Vercel", Icon: SiVercel },
      { name: "Cloudinary", Icon: SiCloudinary, color: "#3448C5" },
    ],
  },
  {
    title: "Design",
    icon: PenTool,
    items: [
      { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
      { name: "Visily", image: visily },
      { name: "Photoshop", Icon: TbBrandAdobePhotoshop, color: "#31A8FF" },
      { name: "Illustrator", Icon: TbBrandAdobeIllustrator, color: "#FF9A00" },
      { name: "Canva", Icon: SiCanva, color: "#00C4CC" },
    ],
  },
  {
    title: "Dev Tools",
    icon: Wrench,
    items: [
      { name: "Git", Icon: SiGit, color: "#F05032" },
      { name: "GitHub", Icon: SiGithub },
      { name: "VS Code", Icon: VscVscode, color: "#007ACC" },
      { name: "Postman", Icon: SiPostman, color: "#FF6C37" },
    ],
  },
];

const allItems = groups.flatMap((g) => g.items);

const Logo = ({ item, size = 16 }) =>
  item.image ? (
    <img src={item.image} alt="" className="object-contain" style={{ width: size, height: size }} />
  ) : (
    <item.Icon size={size} style={{ color: item.color ?? "#2f2a26" }} aria-hidden="true" />
  );

// Thin decorative strip of logos (icons only) above the grid
const LogoStrip = () => (
  <div
    className="relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
    aria-hidden="true"
  >
    <div className="flex w-max gap-4 py-2 animate-marquee hover:[animation-play-state:paused]">
      {[...allItems, ...allItems].map((item, i) => (
        <span
          key={`${item.name}-${i}`}
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm border border-[#2f2a26]/5"
        >
          <Logo item={item} size={22} />
        </span>
      ))}
    </div>
  </div>
);

const TechTools = () => {
  return (
    <section
      id="tools"
      className="scroll-mt-20 py-12 md:py-16 bg-[#f8f5f0] overflow-hidden dark:bg-[#151310]"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        {/* Header — same pattern as the other sections */}
        {/* Header */}
        <div className="text-center">
          <p className="text-[10px] md:text-sm font-bold tracking-[0.18em] uppercase text-[#d4a017]">
            My Toolkit
          </p>
          <h2 className="text-xl md:text-4xl font-bold text-[#2f2a26] mt-2 dark:text-[#f3efe9]">
            Tech &amp; Tools
          </h2>
          <div className="w-16 md:w-24 h-[2px] bg-gray-200 mx-auto mt-3 md:mt-5 dark:bg-[#3a352f]"></div>
          <p className="text-[#2f2a26]/60 mt-4 text-sm max-w-xl mx-auto dark:text-[#f3efe9]/60">
            Technologies and tools I use to design, build, and ship modern
            applications.
          </p>
        </div>

        <LogoStrip />

        {/* Grouped categories */}
        <div className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {groups.map(({ title, icon: GroupIcon, items }, i) => (
            <Motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, margin: "-60px" }}
              className="rounded-2xl border border-[#2f2a26]/5 bg-white p-5 md:p-6 shadow-sm transition-shadow duration-300 hover:shadow-md dark:border-white/10 dark:bg-[#1c1a17]"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#d4a017]/10 text-[#d4a017]">
                  <GroupIcon size={16} />
                </span>
                <h3 className="text-xs md:text-sm font-bold uppercase tracking-wider text-[#2f2a26] dark:text-[#f3efe9]">
                  {title}
                </h3>
              </div>

              <ul className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item.name}
                    className="group flex items-center gap-2 rounded-full border border-[#ece8dd] bg-[#fcfaf8] py-1 pl-1 pr-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4a017]/50 hover:shadow-sm dark:border-white/10 dark:bg-[#26221e]"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_0_0_1px_rgba(47,42,38,0.06)]">
                      <Logo item={item} size={14} />
                    </span>
                    <span className="text-xs md:text-[13px] font-medium text-[#2f2a26] whitespace-nowrap dark:text-[#f3efe9]">
                      {item.name}
                    </span>
                  </li>
                ))}
              </ul>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechTools;
