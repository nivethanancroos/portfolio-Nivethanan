import React from "react";
import { Link } from "react-router-dom";
import { FaGithub } from "react-icons/fa";
import { FiArrowRight, FiArrowUpRight, FiExternalLink, FiPenTool } from "react-icons/fi";

const MAX_TECH = 4;

/**
 * Whole card is clickable. Its main destination, in order of preference:
 * details page → design/live link → GitHub.
 * Secondary links appear as small icon buttons on the image.
 */
const ProjectCard = ({ image, title, desc, tech = [], link, github, details, category }) => {
  const isDesign = category === "UI/UX";

  // Main destination for the whole card
  const primary = details
    ? { type: "internal", href: details, label: "View case study" }
    : link
      ? { type: "external", href: link, label: isDesign ? "View design" : "Visit live site" }
      : github
        ? { type: "external", href: github, label: "View code" }
        : null;

  // Quick-link icons (bottom-right): GitHub, live site, or design file
  // (design cards skip GitHub — that repo holds the dev code, not the design)
  const showGithub = github && !isDesign;
  const showLink = Boolean(link);

  const visibleTech = tech.slice(0, MAX_TECH);
  const hiddenTech = tech.length - visibleTech.length;

  const iconBtn =
    "relative z-20 flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-[#2f2a26] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d4a017] hover:bg-[#d4a017] hover:text-[#1a1714] dark:border-white/10 dark:text-[#f3efe9] dark:hover:border-[#d4a017] dark:hover:bg-[#d4a017] dark:hover:text-[#1a1714]";

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-within:-translate-y-1 focus-within:shadow-lg dark:border-white/10 dark:bg-[#1c1a17]">
      {/* Stretched link: makes the whole card clickable */}
      {primary &&
        (primary.type === "internal" ? (
          <Link
            to={primary.href}
            aria-label={`${title} — ${primary.label}`}
            className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4a017] active:scale-100"
          />
        ) : (
          <a
            href={primary.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} — ${primary.label}`}
            className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4a017]"
          />
        ))}

      {/* Image */}
      <div className="relative aspect-video overflow-hidden bg-[#f3f1eb] dark:bg-[#26221e]">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
            isDesign ? "object-top" : "object-center"
          }`}
        />

      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="text-lg md:text-xl font-semibold text-[#2f2a26] transition-colors duration-300 group-hover:text-[#d4a017] dark:text-[#f3efe9]">
          {title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#2f2a26]/70 line-clamp-3 dark:text-[#f3efe9]/70">
          {desc}
        </p>

        {/* Tech (max 4 + "+N") */}
        <ul className="mt-4 flex flex-wrap gap-2">
          {visibleTech.map((item) => (
            <li
              key={item}
              className="rounded-full border border-[#d4a017]/30 bg-[#d4a017]/10 px-3 py-1 text-xs text-[#2f2a26] dark:text-[#f3efe9]"
            >
              {item}
            </li>
          ))}
          {hiddenTech > 0 && (
            <li
              className="rounded-full border border-gray-200 px-2.5 py-1 text-xs font-medium text-[#2f2a26]/60 dark:border-white/10 dark:text-[#f3efe9]/60"
              title={tech.slice(MAX_TECH).join(", ")}
            >
              +{hiddenTech}
            </li>
          )}
        </ul>

        {/* Footer CTA (the whole card is the link; this just tells you where it goes) */}
        {(primary || showGithub || showLink) && (
          <div className="mt-auto pt-5">
            <div className="flex items-center justify-between gap-3 border-t border-gray-100 pt-4 dark:border-white/10">
              {/* Left: where the card goes */}
              {primary ? (
                <span className="flex items-center gap-1.5 text-sm font-semibold text-[#2f2a26] dark:text-[#f3efe9]">
                  {primary.label}
                  {primary.type === "internal" ? (
                    <FiArrowRight
                      size={15}
                      className="text-[#d4a017] transition-transform duration-300 group-hover:translate-x-1"
                    />
                  ) : (
                    <FiArrowUpRight
                      size={15}
                      className="text-[#d4a017] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  )}
                </span>
              ) : (
                <span />
              )}

              {/* Right: quick-link icons */}
              <div className="flex items-center gap-2">
                {showGithub && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${title} source code on GitHub`}
                    title="View code"
                    className={iconBtn}
                  >
                    <FaGithub size={16} />
                  </a>
                )}
                {showLink && (
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={isDesign ? `${title} design file` : `${title} live site`}
                    title={isDesign ? "View design" : "Visit live site"}
                    className={iconBtn}
                  >
                    {isDesign ? <FiPenTool size={15} /> : <FiExternalLink size={15} />}
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
