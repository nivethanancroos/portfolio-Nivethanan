import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import Hero from "../components/Home/Hero";
import AboutMe from "../components/Home/AboutMe";
import Education from "../components/Home/Education";
import Projects from "../components/Home/Projects";
import Experience from "../components/Home/Experience";
import Contact from "../components/Home/Contact";
import Business from "../components/Home/Businesses";
import TechTools from "../components/Home/TechTools";

const Home = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Arriving from another page with { state: { scrollTo: "projects" } }
  // (navbar links, "Back to projects") → scroll to that section
  useEffect(() => {
    const target = location.state?.scrollTo;
    if (!target) return;

    const timer = setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
      // clear the state so a refresh doesn't scroll again
      navigate(location.pathname, { replace: true, state: null });
    }, 100); // wait for ScrollToTop + layout

    return () => clearTimeout(timer);
  }, [location, navigate]);

  return (
    <div>
      <Hero />

      {/* <div className="relative z-20 bg-white"> */}
      <Experience />
      <Education />
      <Projects />

      {/* <Business /> */}
      <TechTools />
      {/* <AboutMe /> */}
      <Contact />
    </div>
    // </div>
  );
};

export default Home;
