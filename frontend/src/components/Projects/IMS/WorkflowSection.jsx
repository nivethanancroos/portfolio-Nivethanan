import React from "react";
import { motion as Motion } from "framer-motion";
import IMSGroup1 from "../../../assets/Images/IMS/IMSGroup1.jpg";
import IMSGroup2 from "../../../assets/Images/IMS/IMSGroup2.jpg";
import ZoomableImage from "../../UI/ZoomableImage";

const photos = [
  { src: IMSGroup1, alt: "Team discussion and planning" },
  { src: IMSGroup2, alt: "Team working on development" },
];

const WorkflowSection = () => {
  return (
    <section className="bg-[#fcfaf8] pt-8 md:pt-10 pb-12 md:pb-16 px-4 sm:px-6 md:px-12 lg:px-24 dark:bg-[#151310]">
      <div className="max-w-5xl mx-auto">
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, margin: "-60px" }}
          className="max-w-3xl"
        >
          <span className="text-5xl font-black text-[#d4a017]/25 leading-none">
            02
          </span>
          <h3 className="mt-2 text-xl md:text-2xl font-bold text-[#2f2a26] dark:text-[#f3efe9]">
            Team Collaboration &amp; Workflow
          </h3>
          <p className="mt-3 text-sm md:text-base leading-relaxed text-gray-600 dark:text-[#b8afa4]">
            Our development process began with collaborative group discussions
            to understand system requirements, define workflows, and plan
            implementation strategies. This approach ensured efficient
            teamwork, clear communication, and structured execution.
          </p>
        </Motion.div>

        <div className="mt-8 grid sm:grid-cols-2 gap-5 md:gap-6">
          {photos.map((photo, i) => (
            <Motion.div
              key={photo.alt}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, margin: "-60px" }}
            >
              <ZoomableImage
                src={photo.src}
                alt={photo.alt}
                wrapperClassName="rounded-2xl shadow-lg"
                className="w-full aspect-[4/3] object-cover"
              />
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkflowSection;
