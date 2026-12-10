import React from "react";
import { motion as Motion } from "framer-motion";
import { EASE, SECTION_X } from "./motion";
import SectionHeading from "./SectionHeading";

// Demo video inside a browser-style frame. `frameLabel` shows in the fake address bar.
const ProjectDemo = ({
  video,
  poster,
  frameLabel,
  eyebrow = "Walkthrough",
  title = "Demo",
  description,
}) => {
  return (
    <section
      id="demo"
      className={`scroll-mt-24 bg-white py-10 md:py-14 ${SECTION_X} dark:bg-[#0f0e0c]`}
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow={eyebrow} title={title}>
          {description}
        </SectionHeading>

        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-[0_24px_60px_-20px_rgba(47,42,38,0.35)] dark:border-white/10 dark:bg-[#1c1a17]"
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100 bg-[#fcfaf8] dark:border-white/10 dark:bg-[#151310]">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 truncate rounded-md bg-white px-3 py-1 text-xs text-gray-400 border border-gray-100 dark:bg-[#26221e] dark:border-white/10 dark:text-[#8f867c]">
              {frameLabel}
            </span>
          </div>

          {/* contain (not cover) so the recorded UI is never cropped */}
          <video
            src={video}
            poster={poster}
            controls
            playsInline
            preload="metadata"
            className="block w-full aspect-video bg-black object-contain"
          />
        </Motion.div>
      </div>
    </section>
  );
};

export default ProjectDemo;
