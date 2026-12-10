import React from "react";
import { motion as Motion } from "framer-motion";
import { reveal, SECTION_X } from "./motion";
import SectionHeading from "./SectionHeading";

// groups: [{ icon, group, items: [] }]
const ProjectTechStack = ({ groups = [] }) => {
  return (
    <section className={`bg-white py-12 md:py-16 ${SECTION_X} dark:bg-[#0f0e0c]`}>
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="Built with" title="Tech Stack" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {groups.map(({ icon: Icon, group, items }, i) => (
            <Motion.div
              key={group}
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              custom={i}
              className="rounded-2xl border border-gray-100 bg-[#fcfaf8] p-5 dark:border-white/10 dark:bg-[#151310]"
            >
              <div className="flex items-center gap-2 mb-4">
                <Icon size={18} className="text-[#d4a017]" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#2f2a26] dark:text-[#f3efe9]">
                  {group}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#ece8dd] bg-white px-3 py-1 text-xs md:text-[13px] font-medium text-[#2f2a26] dark:border-white/10 dark:bg-[#26221e] dark:text-[#d6cfc6]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectTechStack;
