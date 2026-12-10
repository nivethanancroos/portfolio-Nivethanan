import React, { useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import ProjectCard from "../Common/ProjectCard";
import LookupImage from "../../assets/Images/lookup-portfolio2.jpg";
import IMS from "../../assets/Images/IMS.png";
import IMSUIUX from "../../assets/Images/IMSUIUX.png";
import Grazartgallery from "../../assets/Images/graz-gallery-art-portfolio.jpg";
import GZUIUX from "../../assets/Images/GZUIUX.png";
import Amazly from "../../assets/Images/AmazlyGifts.png";
import AmazlyGiftsUI from "../../assets/Images/AmazlyGiftsUI.png";
import ImageCaptionImage from "../../assets/Images/ImageCaptionGen.png";

const Projects = () => {
  const [filter, setFilter] = useState("All");

  const projects = [
    {
      id: 1,
      category: "Web Apps",
      title: "Inventory Management System",
      desc: (
        <>
          A full-stack web-based Inventory Management System developed for the{" "}
          <strong className="text-[#585858] dark:text-[#d6cfc6]">University of Jaffna</strong>,
          supporting role-based access, item tracking, issue/return management,
          and reporting across multiple locations.
        </>
      ),
      tech: [
        "React",
        "Tailwind CSS",
        "Spring Boot",
        "Spring Security",
        "PostgreSQL",
        "AWS",
      ],
      image: IMS,
      //link not work now
      // link: "https://inventrax.sytes.net/",
      github: "https://github.com/karenthiran/Inventory-Management-System.git",
      details: "/project-ims",
    },
    {
      id: 2,
      category: "Web Apps",
      title: "Lookup Gift Store Website",
      desc: (
        <>
          Developed a full-stack showcase web application for{" "}
          <strong className="text-[#585858] dark:text-[#d6cfc6]">Lookup</strong> using React,
          Tailwind CSS, Node.js, Express, and MongoDB, with backend-driven
          gallery management.
        </>
      ),
      tech: [
        "React",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Cloudinary",
      ],
      image: LookupImage,
      link: "https://www.lookuplk.com/",
      github: "https://github.com/nivethanancroos/lookup-website.git",
      details: "/project-lookup",
    },
    {
      id: 3,
      category: "Web Apps",
      title: "Graz Art Gallery Website",
      desc: "A full-stack e-commerce art gallery website with dynamic artwork display, product showcasing, and backend-driven gallery and product management.",
      tech: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
      image: Grazartgallery,
      link: "https://www.grazartgallery.com/",
      github: "https://github.com/nivethanancroos/graz-art-website.git",
      details: "/project-gz",
    },
    // {
    //   id: 4,
    //   category: "Web Apps",
    //   title: "Amazly Gifts Website",
    //   desc: (
    //     <>
    //       A full-stack gift store web application for{" "}
    //       <strong className="text-[#585858]">Amazly Gifts</strong> using React,
    //       Tailwind CSS, Node.js, Express, and MongoDB, with backend-driven
    //       gallery and product management.
    //     </>
    //   ),
    //   tech: [
    //     "React",
    //     "Tailwind CSS",
    //     "Node.js",
    //     "Express.js",
    //     "MongoDB",
    //     "Cloudinary",
    //   ],
    //   image: Amazly,
    //   link: "https://testsite.myftp.org/",
    //   github: "https://github.com/nivethanancroos/AmazlyGifts_ECommerce.git",
    //   details: "/about",
    // },
    {
      id: 4,
      category: "UI/UX",
      title: "Inventory Management System UI/UX Design",
      desc: (
        <>
          Designed an intuitive and user-friendly interface for the{" "}
          <strong className="text-[#585858] dark:text-[#d6cfc6]">
            Inventory Management System
          </strong>
          , focusing on improving usability, workflow efficiency, and visual
          clarity. Created wireframes, prototypes, and high-fidelity designs
          using <strong className="text-[#585858] dark:text-[#d6cfc6]">Visily</strong> and enhanced
          visuals with{" "}
          <strong className="text-[#585858] dark:text-[#d6cfc6]">Adobe Photoshop</strong>.
        </>
      ),
      tech: ["Visily", "Adobe Photoshop", "Adobe Illustrator"],
      image: IMSUIUX,
      link: "https://www.figma.com/design/z9zIFYwSzj3WzQbModmWMl/IMS-UOJ?m=auto&t=dDYO4bH7Mx9VF2SQ-6",
      //visly link
      // https://app.visily.ai/projects/e40fae56-d69b-4ac1-bf4e-00dd70f954db/boards/2496195",
      github: "https://github.com/karenthiran/Inventory-Management-System.git",
      details: "",
    },
    // {
    //   id: 6,
    //   category: "UI/UX",
    //   title: "Amazly Gifts UI/UX Design",
    //   desc: (
    //     <>
    //       Designed a visually engaging and user-centered interface for the{" "}
    //       <strong className="text-[#585858]">Graz Art Gallery</strong> website,
    //       focusing on seamless artwork browsing, intuitive navigation, and an
    //       elegant shopping experience. Created wireframes and high-fidelity
    //       designs to enhance user interaction and visual storytelling.
    //     </>
    //   ),
    //   tech: ["Visily", "Adobe Photoshop", "Adobe Illustrator"],
    //   image: AmazlyGiftsUI,
    //   link: "https://www.grazartgallery.com/",
    //   github: "https://github.com/nivethanancroos/lookup-website.git",
    //   details: "",
    // },
    {
      id: 5,
      category: "UI/UX",
      title: "Graz Art Gallery UI/UX Design",
      desc: (
        <>
          Designed a modern and user-centered interface for{" "}
          <strong className="text-[#585858] dark:text-[#d6cfc6]">Graz Art Gallery</strong>, focusing
          on seamless product discovery, personalized gifting experience, and
          smooth navigation. Created wireframes and high-fidelity designs to
          enhance user engagement and visual appeal.
        </>
      ),
      tech: ["Figma", "Adobe Photoshop", "Adobe Illustrator"],
      image: GZUIUX,
      link: "https://app.visily.ai/projects/e40fae56-d69b-4ac1-bf4e-00dd70f954db/boards/2498406",
      github: "https://github.com/nivethanancroos/graz-art-website.git",
      details: "/project-gz",
    },

    // {
    //   id: 6,
    //   category: "UI/UX",
    //   title: "Japolic Brand & UI/UX Design",
    //   desc: (
    //     <>
    //       Designed a modern brand identity and user-centered interface for{" "}
    //       <strong className="text-[#585858]">Japolic</strong>, a developer
    //       infrastructure platform built for high-performance shared file
    //       storage. Developed the visual direction, logo, color palette, and
    //       moodboard, alongside product interface concepts focused on storage
    //       visibility, usability, and efficient developer workflows.
    //     </>
    //   ),
    //   tech: ["Figma", "Adobe Photoshop", "Adobe Illustrator"],
    //   image: JapolicIMG,
    //   link: "https://www.figma.com/design/8D59GkD1L0p3SDJh3c9Vtb/Japolic?m=auto&t=MaJuUugUN46UScqd-6",
    //   github: "",
    //   // details: "/project-japolic",
    //   //j
    // },

    {
      id: 7,
      category: "AI/ML",
      title: "Image Caption Generator using CNN–LSTM",
      desc: "Developed a deep learning model to automatically generate textual descriptions for images by combining CNN (InceptionV3) for feature extraction and LSTM for sequence generation.",
      tech: ["Python", "TensorFlow", "NumPy", "Matplotlib"],
      image: ImageCaptionImage,
      link: null,
      github: "https://github.com/karenthiran/Image_Caption_Generator",
      details: "",
    },
  ];

  const categories = ["All", "Web Apps", "UI/UX", "AI/ML"];

  const filteredProjects =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-10 px-6 bg-[#fcfaf8] dark:bg-[#151310]">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col items-center mb-12">
          <div className="text-center max-w-3xl mx-auto mb-4 px-4">
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#2f2a26] leading-tight tracking-tight dark:text-[#f3efe9]">
              Project <span className="text-[#d4a017]">Highlights</span>
            </h2>

            <p className="mt-5 text-base md:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto dark:text-[#b8afa4]">
              A curated showcase of my work — blending design, engineering, and
              problem-solving to build meaningful digital experiences.
            </p>

            <div className="mt-3 flex justify-center">
              <div className="h-1.5 w-16 bg-[#d4a017] rounded-full"></div>
            </div>
          </div>

          {/* Categorization Toggle Button Group */}
          <div className="w-full flex justify-center">
            <div className="flex gap-1.5 p-1 bg-gray-100 rounded-full w-full max-w-fit overflow-x-auto no-scrollbar sm:gap-2 dark:bg-[#26221e]">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`relative whitespace-nowrap px-4 py-1.5 text-xs sm:px-6 sm:py-2 sm:text-sm font-medium rounded-full transition-colors duration-300 ${
                    filter === cat
                      ? "text-[#1a1714]"
                      : "text-gray-600 hover:text-[#2f2a26] hover:bg-white dark:text-[#b8afa4] dark:hover:text-[#f3efe9] dark:hover:bg-[#1c1a17]"
                  }`}
                >
                  {/* Active gold pill slides between tabs */}
                  {filter === cat && (
                    <Motion.span
                      layoutId="project-filter-pill"
                      className="absolute inset-0 z-0 rounded-full bg-[#d4a017] shadow-sm"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Grid: cards fade/scale in and the grid reflows smoothly on filter change */}
        <Motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <Motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <ProjectCard {...project} />
              </Motion.div>
            ))}
          </AnimatePresence>
        </Motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-[#2f2a26]/50 italic dark:text-[#f3efe9]/50">
            No projects found in this category.
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
