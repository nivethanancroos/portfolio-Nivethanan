import React from "react";
import { useNavigate } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, ExternalLink, Play } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { reveal, SECTION_X } from "./motion";

const scrollToDemo = (e) => {
  e.preventDefault();
  document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
};

/**
 * Case-study header.
 * - title / highlight: highlight is the gold last word(s) of the title
 * - facts: [{ icon, label, value }]
 * - liveUrl (optional): when present, "Visit Live Site" is the main button
 * - githubUrl (optional)
 */
const ProjectHero = ({
  eyebrow,
  title,
  highlight,
  summary,
  facts = [],
  liveUrl,
  githubUrl,
}) => {
  const navigate = useNavigate();
  const anim = (i) => ({ variants: reveal, initial: "hidden", animate: "show", custom: i });

  return (
    <section
      className={`relative overflow-hidden bg-gradient-to-b from-[#fcfaf8] to-white pt-28 md:pt-36 pb-10 md:pb-14 ${SECTION_X} dark:from-[#151310] dark:to-[#0f0e0c]`}
    >
      {/* soft gold glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[70%] rounded-full bg-[#d4a017] opacity-10 blur-[100px]" />

      <div className="relative max-w-5xl mx-auto">
        <Motion.button
          type="button"
          {...anim(0)}
          onClick={() => navigate("/", { state: { scrollTo: "projects" } })}
          className="group inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#2f2a26] transition-colors dark:text-[#8f867c] dark:hover:text-[#f3efe9]"
        >
          <ArrowLeft
            size={16}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          Back to projects
        </Motion.button>

        <Motion.p
          {...anim(1)}
          className="mt-8 text-[11px] md:text-xs font-bold tracking-[0.2em] uppercase text-[#d4a017]"
        >
          {eyebrow}
        </Motion.p>

        <Motion.h1
          {...anim(2)}
          className="mt-3 text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tight text-[#2f2a26] leading-[1.1] dark:text-[#f3efe9]"
        >
          {title}
          {highlight && <span className="text-[#d4a017]"> {highlight}</span>}
        </Motion.h1>

        <Motion.p
          {...anim(3)}
          className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-gray-600 dark:text-[#b8afa4]"
        >
          {summary}
        </Motion.p>

        {/* Actions */}
        <Motion.div
          {...anim(4)}
          className="mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4"
        >
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#2f2a26] text-white text-sm font-bold shadow-lg btn-sweep dark:bg-[#f3efe9] dark:text-[#1a1714]"
            >
              Visit Live Site
              <ExternalLink size={16} />
            </a>
          ) : (
            <a
              href="#demo"
              onClick={scrollToDemo}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#2f2a26] text-white text-sm font-bold shadow-lg btn-sweep dark:bg-[#f3efe9] dark:text-[#1a1714]"
            >
              <Play size={16} className="fill-current" />
              Watch Demo
            </a>
          )}

          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border-2 border-[#2f2a26]/15 text-sm font-bold text-[#2f2a26] btn-arrow dark:border-white/20 dark:text-[#f3efe9]"
            >
              <FaGithub size={18} className="mr-2" />
              View Code
              <ArrowUpRight size={16} className="btn-arrow-icon" />
            </a>
          )}

          {/* With a live site, the demo becomes a lighter secondary link */}
          {liveUrl && (
            <a
              href="#demo"
              onClick={scrollToDemo}
              className="group inline-flex items-center justify-center gap-2 px-2 py-2 text-sm font-semibold text-[#2f2a26] hover:text-[#d4a017] transition-colors dark:text-[#f3efe9]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d4a017]/15 text-[#d4a017] transition-transform duration-300 group-hover:scale-110">
                <Play size={14} className="fill-current" />
              </span>
              Watch Demo
            </a>
          )}
        </Motion.div>

        {/* Key facts */}
        {facts.length > 0 && (
          <Motion.dl
            {...anim(5)}
            className="mt-10 md:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4"
          >
            {facts.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="rounded-2xl border border-gray-100 bg-white/80 backdrop-blur p-4 dark:border-white/10 dark:bg-[#1c1a17]/80"
              >
                <dt className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-[#8f867c]">
                  <Icon size={14} className="text-[#d4a017]" />
                  {label}
                </dt>
                <dd className="mt-1.5 text-sm md:text-[15px] font-semibold text-[#2f2a26] dark:text-[#f3efe9]">
                  {value}
                </dd>
              </div>
            ))}
          </Motion.dl>
        )}
      </div>
    </section>
  );
};

export default ProjectHero;
