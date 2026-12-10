import React, { useState } from "react";
import { Briefcase, Calendar, ChevronDown } from "lucide-react";

// Newest first. `start` / `end` are "YYYY-MM"; leave `end` out for a current role.
const experiences = [
  {
    id: 2,
    role: "Software Engineering Intern",
    company: "Amplaz (Pvt) Ltd",
    category: "Software Engineering",
    start: "2026-11",
    responsibilities: [
      "Developing scalable web and mobile applications with Flutter and React, working across frontend development, API integration, and state management.",
      "Building GraphQL services and backend workflows, including asynchronous processing with AWS SQS and data management with DynamoDB.",
      "Working with AWS cloud infrastructure (AWS CDK, Amazon S3) and Algolia, gaining hands-on experience in scalable system architecture and real-world software engineering practices.",
    ],
    technologies: [
      "Flutter",
      "React",
      "GraphQL",
      "AWS CDK",
      "AWS SQS",
      "Amazon S3",
      "DynamoDB",
      "Algolia",
      "Cloud Infrastructure",
      "API Integration",
      "State Management",
      "Backend Workflows",
    ],
  },
  {
    id: 1,
    role: "UI/UX Designer Intern",
    company: "Qubitz Solutions",
    category: "UI/UX Design",
    start: "2025-12",
    end: "2026-03",
    responsibilities: [
      "Designed and prototyped responsive web interfaces for the Amazly Gift E-Commerce Website using Figma, creating user flows, wireframes, high-fidelity mockups, and interactive prototypes.",
      "Translated Figma designs into reusable React.js components with Tailwind CSS, ensuring pixel-perfect implementation, responsive layouts, and consistent user experience across devices.",
      "Collaborated with developers and stakeholders to iterate on designs, improve usability, maintain design systems, and ensure design-to-development consistency.",
    ],
    technologies: [
      "Figma",
      "FigJam",
      "React.js",
      "Tailwind CSS",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Canva",
    ],
  },
];

const VISIBLE_CHIPS = 6;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const parseMonth = (ym) => {
  const [y, m] = ym.split("-").map(Number);
  return { y, m };
};

const formatMonth = (ym) => {
  const { y, m } = parseMonth(ym);
  return `${MONTHS[m - 1]} ${y}`;
};

// Inclusive month count, e.g. Dec 2025 → Mar 2026 = 4 mos
const getDuration = (start, end) => {
  const s = parseMonth(start);
  const now = new Date();
  const e = end ? parseMonth(end) : { y: now.getFullYear(), m: now.getMonth() + 1 };
  const months = Math.max(1, (e.y - s.y) * 12 + (e.m - s.m) + 1);
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts = [];
  if (years) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (rest) parts.push(`${rest} mo${rest > 1 ? "s" : ""}`);
  return parts.join(" ");
};

const ExperienceItem = ({ exp, isOpen, onToggle }) => {
  const [showAllChips, setShowAllChips] = useState(false);
  const isCurrent = !exp.end;
  const hiddenCount = exp.technologies.length - VISIBLE_CHIPS;
  const chips = showAllChips
    ? exp.technologies
    : exp.technologies.slice(0, VISIBLE_CHIPS);

  return (
    <li className="relative pl-10 md:pl-14">
      {/* Timeline dot */}
      <span className="absolute left-0 top-6 md:top-7 flex h-6 w-6 items-center justify-center">
        {isCurrent && (
          <span className="absolute inline-flex h-full w-full rounded-full bg-[#d4a017] opacity-40 animate-ping motion-reduce:animate-none" />
        )}
        <span
          className={`relative inline-flex h-3.5 w-3.5 rounded-full border-2 ${
            isCurrent
              ? "bg-[#d4a017] border-[#d4a017]"
              : "bg-[#f8f9fb] border-[#d4a017] dark:bg-[#151310]"
          }`}
        />
      </span>

      <article
        className={`bg-white rounded-xl md:rounded-2xl border shadow-sm transition-all duration-300 dark:bg-[#1c1a17] ${
          isOpen
            ? "border-[#d4a017]/30 shadow-md dark:border-[#d4a017]/30"
            : "border-gray-100 hover:border-[#d4a017]/30 hover:shadow-md dark:border-white/10"
        }`}
      >
        {/* Header (always visible, click to expand/collapse) */}
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className="w-full text-left p-4 md:p-6 flex justify-between items-start gap-4 active:scale-100"
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="flex items-center gap-1.5 text-[#d4a017]">
                <Briefcase className="w-4 h-4 md:w-[18px] md:h-[18px]" />
                <span className="text-[10px] md:text-xs font-semibold uppercase tracking-wide">
                  {exp.category}
                </span>
              </span>

              {isCurrent && (
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] md:text-xs font-semibold dark:bg-emerald-400/10 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Current
                </span>
              )}
            </div>

            <h3 className="text-lg md:text-2xl font-bold text-[#2f2a26] dark:text-[#f3efe9]">
              {exp.role}
            </h3>

            <p className="text-sm md:text-lg text-gray-600 mt-1 dark:text-[#b8afa4]">
              {exp.company}
            </p>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs md:text-sm text-gray-500 mt-2 dark:text-[#8f867c]">
              <Calendar className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>
                {formatMonth(exp.start)} — {exp.end ? formatMonth(exp.end) : "Present"}
              </span>
              <span className="text-gray-300 dark:text-[#5e574f]">·</span>
              <span>{getDuration(exp.start, exp.end)}</span>
            </div>
          </div>

          <span
            className={`shrink-0 mt-1 flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-300 ${
              isOpen
                ? "rotate-180 border-[#d4a017] text-[#d4a017]"
                : "border-gray-200 text-gray-400 dark:border-white/10 dark:text-[#8f867c]"
            }`}
          >
            <ChevronDown className="w-4 h-4" />
          </span>
        </button>

        {/* Expandable body: grid-rows trick gives a smooth height animation */}
        <div
          className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <div
              className={`px-4 pb-5 md:px-6 md:pb-6 transition-opacity duration-300 ${
                isOpen ? "opacity-100 delay-100" : "opacity-0"
              }`}
            >
              <div className="h-px bg-gray-100 mb-5 dark:bg-white/10" />

              {/* Responsibilities */}
              <h4 className="font-semibold text-[#2f2a26] text-xs md:text-base mb-3 md:mb-4 dark:text-[#f3efe9]">
                Key Responsibilities
              </h4>

              <ul className="space-y-2 md:space-y-3">
                {exp.responsibilities.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 md:gap-3 text-[13px] md:text-base text-gray-600 leading-5 md:leading-7 dark:text-[#b8afa4]"
                  >
                    <span className="mt-1.5 md:mt-2.5 h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-[#d4a017] shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Technologies */}
              <h4 className="font-semibold text-[#2f2a26] text-xs md:text-base mt-5 md:mt-8 mb-3 md:mb-4 dark:text-[#f3efe9]">
                Tools & Technologies
              </h4>

              <div className="flex flex-wrap gap-2 md:gap-3">
                {chips.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 md:px-4 py-1 md:py-2 rounded-full bg-[#f3f1eb] text-[#2f2a26] text-[11px] md:text-sm font-medium border border-[#ece8dd] dark:bg-[#26221e] dark:text-[#f3efe9] dark:border-white/10"
                  >
                    {tech}
                  </span>
                ))}

                {hiddenCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowAllChips((v) => !v)}
                    className="px-2.5 md:px-4 py-1 md:py-2 rounded-full text-[11px] md:text-sm font-semibold text-[#2f2a26] border border-dashed border-[#d4a017] hover:bg-[#d4a017]/10 transition-colors dark:text-[#f3efe9]"
                  >
                    {showAllChips ? "Show less" : `+${hiddenCount} more`}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>
    </li>
  );
};

const Experience = () => {
  // Latest role open by default; older roles start collapsed
  const [openIds, setOpenIds] = useState(() => new Set([experiences[0].id]));

  const toggle = (id) =>
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <section id="experience" className="py-6 md:py-14 bg-[#f8f9fb] dark:bg-[#151310]">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-6 md:mb-10">
          <p className="text-[10px] md:text-sm font-bold tracking-[0.18em] uppercase text-[#d4a017]">
            Professional Background
          </p>

          <h2 className="text-xl md:text-4xl font-bold text-[#2f2a26] mt-2 dark:text-[#f3efe9]">
            Experience
          </h2>

          <div className="w-16 md:w-24 h-[2px] bg-gray-200 mx-auto mt-3 md:mt-5 dark:bg-[#3a352f]"></div>
        </div>

        {/* Timeline */}
        <ol className="relative space-y-5 md:space-y-8 before:absolute before:left-[11px] before:top-8 before:bottom-8 before:w-0.5 before:rounded-full before:bg-gradient-to-b before:from-[#d4a017] before:via-[#d4a017]/40 before:to-[#d4a017]/10">
          {experiences.map((exp) => (
            <ExperienceItem
              key={exp.id}
              exp={exp}
              isOpen={openIds.has(exp.id)}
              onToggle={() => toggle(exp.id)}
            />
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
