import React, { useRef, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";

const educationData = [
  {
    id: 1,
    title: "B.Sc. Eng. (Hons) in Computer Engineering",
    place: "University of Jaffna",
    period: "April 2021 — Aug 2026",
    desc: "Pursuing Computer Engineering with a solid foundation in computing, focused on developing scalable software solutions and intuitive user experiences while strengthening problem-solving and practical development skills.",
    highlights: [
      "Software Engineering",
      "Software Construction",
      "Data Structures & Algorithms",
      "Database Systems",
      "Human Computer Interaction",
      "Operating Systems",
      "Computer Network Security",
      "Computer Architecture",
      "Machine Learning",
      "Deep Learning",
      "Artificial Intelligence",
    ],
  },
  {
    id: 2,
    title: "G.C.E. Advanced Level",
    place: "Mn/St. Anne’s National College",
    period: "May 2017 — Aug 2019",
    result: "Results: 3B (Physical Science)",
    desc: "Built a strong foundation in mathematics, physics, and analytical problem-solving.",
    highlights: ["Combined Mathematics", "Physics", "Chemistry"],
  },
  {
    id: 3,
    title: "G.C.E. Ordinary Level",
    place: "Mn/St. Anne’s National College",
    period: "Jan 2015 — Dec 2016",
    result: "Results: 8A, C",
    desc: "Foundational education with a focus on well-rounded academic development and versatile learning across core subjects.",
    highlights: [
      "Mathematics",
      "Science",
      "English Language",
      "Tamil Language & Literature",
      "Catholicism",
      "History",
      "ICT",
      "Art",
      "Business Studies",
    ],
  },
];

const PANEL_ID = "education-details";

/* Arrow-key navigation between tabs (Up/Down on desktop, Left/Right on mobile) */
const useTabKeys = (activeIndex, select, refs) => (e) => {
  const keys = {
    ArrowDown: 1,
    ArrowRight: 1,
    ArrowUp: -1,
    ArrowLeft: -1,
  };
  let next = null;
  if (e.key in keys) {
    next = (activeIndex + keys[e.key] + educationData.length) % educationData.length;
  } else if (e.key === "Home") next = 0;
  else if (e.key === "End") next = educationData.length - 1;
  if (next === null) return;
  e.preventDefault();
  select(next);
  refs.current[next]?.focus();
};

const Education = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = educationData[activeIndex];

  const desktopRefs = useRef([]);
  const mobileRefs = useRef([]);

  const selectMobile = (i) => {
    setActiveIndex(i);
    mobileRefs.current[i]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  const onDesktopKeys = useTabKeys(activeIndex, setActiveIndex, desktopRefs);
  const onMobileKeys = useTabKeys(activeIndex, selectMobile, mobileRefs);

  return (
    <section
      id="education"
      className="bg-[#f9fafb] py-10 md:py-20 px-4 sm:px-6 md:px-12 lg:px-20 dark:bg-[#151310]"
    >
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="mb-10 md:mb-16">
          <p className="text-xs md:text-sm font-bold tracking-widest text-[#d4a017] uppercase mb-2">
            Academic Background
          </p>
          <div className="flex items-center gap-4">
            <h2 className="text-2xl md:text-4xl font-extrabold text-[#1a1a1a] dark:text-[#f3efe9]">
              Education
            </h2>
            <div className="h-0.5 grow bg-slate-200 mt-2 dark:bg-[#3a352f]"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 lg:gap-24">
          {/* ---------- SELECTOR ---------- */}
          <div>
            {/* MOBILE: swipeable cards */}
            <div className="md:hidden">
              <div className="relative">
                <div
                  role="tablist"
                  aria-label="Education"
                  aria-orientation="horizontal"
                  onKeyDown={onMobileKeys}
                  className="flex gap-3 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-1 pr-10"
                >
                  {educationData.map((edu, i) => {
                    const isActive = i === activeIndex;
                    return (
                      <button
                        key={edu.id}
                        ref={(el) => (mobileRefs.current[i] = el)}
                        type="button"
                        role="tab"
                        id={`edu-tab-m-${edu.id}`}
                        aria-selected={isActive}
                        aria-controls={PANEL_ID}
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => selectMobile(i)}
                        className={`snap-start min-w-[250px] max-w-[260px] shrink-0 text-left p-4 rounded-2xl border-2 transition-colors duration-300 active:scale-100 ${
                          isActive
                            ? "border-[#d4a017] bg-[#d4a017]/5"
                            : "border-slate-200 bg-white dark:border-white/10 dark:bg-[#1c1a17]"
                        }`}
                      >
                        <p className="text-xs text-slate-500 mb-1 dark:text-[#8f867c]">
                          {edu.period}
                        </p>
                        <h3 className="font-bold text-sm text-[#2f2a26] dark:text-[#f3efe9]">
                          {edu.title}
                        </h3>
                        <p className="text-xs text-slate-600 mt-0.5 dark:text-[#b8afa4]">
                          {edu.place}
                        </p>
                        {edu.result && (
                          <span
                            className={`inline-block mt-2 text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                              isActive
                                ? "bg-[#d4a017]/10 text-[#2f2a26] border-[#d4a017]/30 dark:text-[#f3efe9]"
                                : "bg-slate-100 text-slate-600 border-slate-200 dark:bg-[#26221e] dark:text-[#b8afa4] dark:border-white/10"
                            }`}
                          >
                            {edu.result}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Right-edge fade: hints that there's more to swipe */}
                <div className="pointer-events-none absolute right-0 top-0 bottom-1 w-12 bg-gradient-to-l from-[#f9fafb] to-transparent dark:from-[#151310]" />
              </div>

              {/* Dots: position indicator + tap to jump */}
              <div className="mt-4 flex justify-center gap-2" aria-hidden="true">
                {educationData.map((edu, i) => (
                  <button
                    key={edu.id}
                    type="button"
                    tabIndex={-1}
                    onClick={() => selectMobile(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === activeIndex
                        ? "w-6 bg-[#d4a017]"
                        : "w-2 bg-slate-300 dark:bg-[#4a443d]"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* DESKTOP: vertical timeline list (hover or click to show details) */}
            <div
              role="tablist"
              aria-label="Education"
              aria-orientation="vertical"
              onKeyDown={onDesktopKeys}
              className="hidden md:flex flex-col gap-4"
            >
              {educationData.map((edu, i) => {
                const isActive = i === activeIndex;
                return (
                  <button
                    key={edu.id}
                    ref={(el) => (desktopRefs.current[i] = el)}
                    type="button"
                    role="tab"
                    id={`edu-tab-d-${edu.id}`}
                    aria-selected={isActive}
                    aria-controls={PANEL_ID}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveIndex(i)}
                    onMouseEnter={() => setActiveIndex(i)}
                    className={`group relative w-full text-left pl-8 pr-4 py-4 border-l-2 rounded-r-2xl transition-all duration-300 active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4a017] ${
                      isActive
                        ? "border-[#d4a017] bg-white shadow-sm dark:bg-[#1c1a17]"
                        : "border-slate-200 hover:border-[#d4a017]/50 hover:bg-white/60 dark:border-white/10 dark:hover:bg-white/5"
                    }`}
                  >
                    {/* Timeline dot */}
                    <span
                      className={`absolute -left-[6px] top-6 h-[10px] w-[10px] rounded-full transition-all duration-300 ${
                        isActive
                          ? "bg-[#d4a017] scale-125 ring-4 ring-[#d4a017]/15"
                          : "bg-slate-300 group-hover:bg-[#d4a017]/60 dark:bg-[#4a443d]"
                      }`}
                    />

                    <p className="text-sm font-semibold text-slate-500 mb-1.5 dark:text-[#8f867c]">
                      {edu.period}
                    </p>

                    <h3 className="text-xl font-bold text-[#2f2a26] dark:text-[#f3efe9]">
                      {edu.title}
                    </h3>

                    <p className="text-base text-slate-600 mt-1 dark:text-[#b8afa4]">
                      {edu.place}
                    </p>

                    {edu.result && (
                      <span
                        className={`inline-block mt-3 text-sm font-semibold px-2.5 py-0.5 rounded-md border ${
                          isActive
                            ? "bg-[#d4a017]/10 text-[#2f2a26] border-[#d4a017]/30 dark:text-[#f3efe9]"
                            : "bg-slate-100 text-slate-700 border-slate-200 dark:bg-[#26221e] dark:text-[#b8afa4] dark:border-white/10"
                        }`}
                      >
                        {edu.result}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ---------- DETAILS (one panel for mobile + desktop) ---------- */}
          <div className="relative">
            <div className="md:sticky md:top-24">
              <DetailsCard active={active} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const DetailsCard = ({ active }) => {
  return (
    <div
      id={PANEL_ID}
      role="tabpanel"
      aria-live="polite"
      className="overflow-hidden bg-white p-6 md:p-8 rounded-3xl border border-gray-200 shadow-md dark:bg-[#1c1a17] dark:border-white/10"
    >
      <AnimatePresence mode="wait" initial={false}>
        <Motion.div
          key={active.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h4 className="text-lg md:text-xl font-semibold text-[#2f2a26] dark:text-[#f3efe9]">
                Learning Highlights
              </h4>
              <p className="mt-1 text-xs md:text-sm text-slate-500 dark:text-[#8f867c]">
                {active.title}
              </p>
            </div>
            <div className="mt-2 h-1 w-10 shrink-0 bg-[#d4a017] rounded-full"></div>
          </div>

          {/* Description */}
          <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-6 dark:text-[#b8afa4]">
            <span className="text-[#d4a017] text-lg">“</span>
            {active.desc}
            <span className="text-[#d4a017] text-lg">”</span>
          </p>

          {/* Skills */}
          <ul className="flex flex-wrap gap-1.5 md:gap-2">
            {active.highlights.map((skill) => (
              <li
                key={skill}
                className="px-2.5 py-1 text-[11px] md:px-3 md:py-1.5 md:text-sm font-medium text-[#2f2a26] bg-[#f8f6f2] border border-gray-200 rounded-full whitespace-nowrap hover:bg-[#d4a017]/10 hover:border-[#d4a017] transition-colors duration-200 dark:text-[#f3efe9] dark:bg-[#26221e] dark:border-white/10"
              >
                {skill}
              </li>
            ))}
          </ul>
        </Motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Education;
