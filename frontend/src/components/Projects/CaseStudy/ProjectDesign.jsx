import React from "react";
import { motion as Motion } from "framer-motion";
import { ArrowUpRight, PenTool } from "lucide-react";
import ZoomableImage from "../../UI/ZoomableImage";
import { EASE, SECTION_X } from "./motion";
import SectionHeading from "./SectionHeading";

/**
 * UI/UX design showcase: a zoomable design board plus a short write-up.
 * - image / imageAlt: the design board screenshot
 * - tools: ["Figma", ...]
 * - boardUrl (optional): link to the live design board
 */
const ProjectDesign = ({
  eyebrow = "UI/UX Design",
  title = "Designing the experience",
  description,
  image,
  imageAlt,
  tools = [],
  boardUrl,
  boardLabel = "Open design board",
}) => {
  return (
    <section className={`bg-[#fcfaf8] py-12 md:py-16 ${SECTION_X} dark:bg-[#151310]`}>
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow={eyebrow} title={title}>
          {description}
        </SectionHeading>

        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          viewport={{ once: true, margin: "-60px" }}
          className="rounded-2xl border border-gray-200 bg-white p-2 md:p-3 shadow-[0_24px_60px_-24px_rgba(47,42,38,0.3)] dark:border-white/10 dark:bg-[#1c1a17]"
        >
          <ZoomableImage
            src={image}
            alt={imageAlt}
            wrapperClassName="rounded-xl"
            className="w-full h-auto"
          />
        </Motion.div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {tools.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <PenTool size={16} className="text-[#d4a017] mr-1" />
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-[#ece8dd] bg-white px-3 py-1 text-xs md:text-[13px] font-medium text-[#2f2a26] dark:border-white/10 dark:bg-[#26221e] dark:text-[#d6cfc6]"
                >
                  {tool}
                </span>
              ))}
            </div>
          )}

          {boardUrl && (
            <a
              href={boardUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border-2 border-[#2f2a26]/15 text-sm font-bold text-[#2f2a26] btn-arrow dark:border-white/20 dark:text-[#f3efe9]"
            >
              {boardLabel}
              <ArrowUpRight size={16} className="btn-arrow-icon" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProjectDesign;
