// export default Experience;
import React, { useState } from "react";
import { Briefcase, Calendar, ChevronDown } from "lucide-react";

const Experience = () => {
  const [openCard, setOpenCard] = useState(null);

  const experiences = [
    {
      id: 2,
      role: "Software Engineering Intern",
      company: "Amplaz (Pvt) Ltd",
      duration: "Nov 2026 — Present",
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
      duration: "Dec 2025 — Mar 2026",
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

  const toggleCard = (id) => {
    if (window.innerWidth < 768) {
      setOpenCard(openCard === id ? null : id);
    }
  };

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

        <div className="space-y-4 md:space-y-6">
        {experiences.map((exp) => {
          const isOpen = openCard === exp.id;

          return (
            <div
              key={exp.id}
              onClick={() => toggleCard(exp.id)}
              className="bg-white rounded-lg md:rounded-2xl border border-gray-100 shadow-sm p-4 md:p-6 cursor-pointer md:cursor-default transition-all duration-300 dark:bg-[#1c1a17] dark:border-white/10"
            >
              {/* Top */}
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2 text-[#d4a017] mb-2">
                    <Briefcase className="w-4 h-4 md:w-[18px] md:h-[18px]" />
                    <span className="text-[10px] md:text-sm font-semibold uppercase tracking-wide">
                      Internship
                    </span>
                  </div>

                  <h3 className="text-lg md:text-2xl font-bold text-[#2f2a26] dark:text-[#f3efe9]">
                    {exp.role}
                  </h3>

                  <p className="text-sm md:text-lg text-gray-600 mt-1 dark:text-[#b8afa4]">
                    {exp.company}
                  </p>

                  <div className="flex items-center gap-2 text-xs md:text-base text-gray-500 mt-2 dark:text-[#8f867c]">
                    <Calendar className="w-3.5 h-3.5 md:w-[18px] md:h-[18px]" />
                    <span>{exp.duration}</span>
                  </div>
                </div>

                {/* Mobile Arrow */}
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 transition-transform duration-300 md:hidden ${
                    isOpen ? "rotate-180" : ""
                  } dark:text-[#8f867c]`}
                />
              </div>

              {/* Mobile Expand + Desktop Always Visible */}
              <div
                className={`overflow-hidden transition-all duration-500 ${
                  isOpen ? "max-h-[900px] mt-5" : "max-h-0"
                } md:max-h-none md:overflow-visible md:mt-8`}
              >
                {/* Responsibilities */}
                <div>
                  <h4 className="font-semibold text-[#2f2a26] text-xs md:text-base mb-3 md:mb-4 dark:text-[#f3efe9]">
                    Key Responsibilities
                  </h4>

                  <ul className="space-y-2 md:space-y-3">
                    {exp.responsibilities.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 md:gap-3 text-[13px] md:text-base text-gray-600 leading-5 md:leading-7 dark:text-[#b8afa4]"
                      >
                        <span className="mt-1.5 md:mt-2 h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-[#d4a017] flex-shrink-0"></span>

                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mt-5 md:mt-8">
                  <h4 className="font-semibold text-[#2f2a26] text-xs md:text-base mb-3 md:mb-4 dark:text-[#f3efe9]">
                    Tools & Technologies
                  </h4>

                  <div className="flex flex-wrap gap-2 md:gap-3">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 md:px-4 py-1 md:py-2 rounded-full bg-[#f3f1eb] text-[#2f2a26] text-[11px] md:text-sm font-medium border border-[#ece8dd] dark:bg-[#26221e] dark:text-[#f3efe9] dark:border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
