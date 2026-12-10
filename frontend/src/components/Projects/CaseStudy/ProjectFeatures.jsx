import React from "react";
import { motion as Motion } from "framer-motion";
import { reveal, SECTION_X } from "./motion";
import SectionHeading from "./SectionHeading";

// features: [{ icon, title, text }]
const ProjectFeatures = ({
  eyebrow = "Overview",
  title = "What it does",
  intro,
  features = [],
}) => {
  return (
    <section className={`bg-[#fcfaf8] py-12 md:py-16 ${SECTION_X} dark:bg-[#151310]`}>
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow={eyebrow} title={title}>
          {intro}
        </SectionHeading>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
          {features.map(({ icon: Icon, title: featureTitle, text }, i) => (
            <Motion.div
              key={featureTitle}
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              custom={i}
              className="group flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 md:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4a017]/40 hover:shadow-lg dark:border-white/10 dark:bg-[#1c1a17]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#d4a017]/10 text-[#d4a017] transition-colors duration-300 group-hover:bg-[#d4a017] group-hover:text-[#1a1714]">
                <Icon size={22} />
              </span>
              <div>
                <h3 className="font-semibold text-[#2f2a26] dark:text-[#f3efe9]">
                  {featureTitle}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-[#b8afa4]">
                  {text}
                </p>
              </div>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectFeatures;
