import React from "react";
import { motion as Motion } from "framer-motion";
import { CircleCheck } from "lucide-react";
import Img3 from "../../../assets/Images/IMS/IMSGroup3.jpg";
import ZoomableImage from "../../UI/ZoomableImage";

const findings = [
  "Gathered requirements about the existing inventory management process.",
  "Observed how equipment and assets are recorded and tracked.",
  "Identified issues such as data duplication and difficulty in tracking.",
  "Discussed features like item issuing, returns, and inventory updates.",
];

const RequirementAnalysis = () => {
  return (
    <section className="bg-[#fcfaf8] pt-12 md:pt-16 pb-8 md:pb-10 px-4 sm:px-6 md:px-12 lg:px-24 dark:bg-[#151310]">
      <div className="max-w-5xl mx-auto">
        {/* Section heading for the whole process */}
        <div className="mb-8 md:mb-10">
          <p className="text-[11px] md:text-xs font-bold tracking-[0.2em] uppercase text-[#d4a017]">
            Process
          </p>
          <h2 className="mt-2 text-2xl md:text-3xl font-bold text-[#2f2a26] dark:text-[#f3efe9]">
            How we built it
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* IMAGE */}
          <Motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, margin: "-60px" }}
          >
            <ZoomableImage
              src={Img3}
              alt="Requirement analysis meeting with the technical officer"
              wrapperClassName="rounded-2xl shadow-lg"
              className="w-full aspect-[4/3] object-cover"
            />
          </Motion.div>

          {/* TEXT */}
          <Motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, margin: "-60px" }}
          >
            <span className="text-5xl font-black text-[#d4a017]/25 leading-none">
              01
            </span>
            <h3 className="mt-2 text-xl md:text-2xl font-bold text-[#2f2a26] dark:text-[#f3efe9]">
              Requirement Analysis
            </h3>

            <p className="mt-3 text-sm md:text-base leading-relaxed text-gray-600 dark:text-[#b8afa4]">
              Conducted meetings with the technical officer to understand the
              current inventory workflow, identify inefficiencies, and define
              system requirements for the proposed solution.
            </p>

            <ul className="mt-5 space-y-3">
              {findings.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm md:text-base text-gray-700 dark:text-[#b8afa4]"
                >
                  <CircleCheck
                    size={20}
                    className="mt-0.5 shrink-0 text-[#d4a017]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Motion.div>
        </div>
      </div>
    </section>
  );
};

export default RequirementAnalysis;
