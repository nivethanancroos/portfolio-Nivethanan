import React, { useState, useEffect, useRef } from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";
import { FiDownload } from "react-icons/fi";
import { useLocation, useNavigate } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const [showNav, setShowNav] = useState(true);
  const menuRef = useRef(null);
  const lastScrollY = useRef(0);

  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (section) => {
    // HOME → smooth scroll to top
    if (section === "home") {
      if (location.pathname !== "/") {
        navigate("/");
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    // other sections
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: section } });
    } else {
      const el = document.getElementById(section);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinks = ["Home", "Education", "Projects", "Contact"];

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close on ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  // Prevent background scroll when menu open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
  }, [isOpen]);

  // Hide navbar on scroll down, show on scroll up (all screen sizes)
  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      const delta = current - lastScrollY.current;

      // ignore tiny movements (trackpad jitter)
      if (Math.abs(delta) < 8) return;

      if (delta > 0 && current > 80) {
        setShowNav(false);
        setIsOpen(false); // close mobile menu when hiding
      } else {
        setShowNav(true);
      }

      lastScrollY.current = current;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Split-sideways animation: left group exits left, right group exits right
  const motion = "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";
  const slideLeft = showNav
    ? "translate-x-0 opacity-100"
    : "-translate-x-[120%] opacity-0";
  const slideRight = showNav
    ? "translate-x-0 opacity-100"
    : "translate-x-[120%] opacity-0";

  return (
    <div
      ref={menuRef}
      className={`fixed left-0 w-full flex justify-center z-50 overflow-x-clip top-4 md:top-5
      ${showNav ? "" : "pointer-events-none"}`}
    >
      {/* NAVBAR */}
      <nav
        className={`relative w-[92%] md:w-full px-6 md:px-12 h-14 md:h-16 flex items-center justify-between ${motion}
        backdrop-blur-xl bg-white/70 border border-[#d4a017]/20 rounded-full shadow-lg
        pt-1 md:pt-0
        md:bg-transparent md:backdrop-blur-none md:border-none md:shadow-none
        dark:bg-[#1c1a17]/70 dark:md:bg-transparent
        ${showNav ? "" : "max-md:opacity-0 max-md:scale-x-90"}`}
      >
        {/* MOBILE LOGO */}
        <div className={`md:hidden ${motion} ${slideLeft}`}>
          <h1 className="text-lg font-bold text-[#2f2a26] tracking-tight dark:text-[#f3efe9]">
            Nive<span className="text-[#d4a017]">.</span>
          </h1>
        </div>

        {/* DESKTOP NAV */}
        <div
          className={`hidden md:flex items-center gap-1 p-1.5
          backdrop-blur-2xl bg-white/40 border border-white/40
          rounded-full shadow-[0_4px_24px_rgba(0,0,0,0.04)]
          dark:bg-[#1c1a17]/60 dark:border-white/10 ${motion} ${slideLeft}`}
          onMouseLeave={() => setHoveredLink(null)}
          onBlur={() => setHoveredLink(null)}
        >
          {navLinks.map((link, index) => (
            <button
              key={index}
              onClick={() => handleNavClick(link.toLowerCase())}
              onMouseEnter={() => setHoveredLink(index)}
              onFocus={() => setHoveredLink(index)}
              className="relative px-4 py-2 text-[13px] font-medium tracking-wide uppercase text-[#2f2a26]/70
              transition-all duration-300 ease-in-out rounded-full group hover:text-[#2f2a26]
              dark:text-[#f3efe9]/70 dark:hover:text-[#f3efe9]"
            >
              <span className="relative z-10 transition-transform duration-300 group-hover:scale-105 inline-block">
                {link}
              </span>

              {/* One shared highlight that glides between links */}
              {hoveredLink === index && (
                <Motion.span
                  layoutId="nav-hover-pill"
                  className="absolute inset-0 z-0 bg-white/70 rounded-full shadow-sm dark:bg-white/10"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                />
              )}

              <span
                className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#d4a017] 
              rounded-full opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:bottom-1"
              ></span>
            </button>
          ))}
        </div>

        {/* DESKTOP RIGHT */}
        <div
          className={`hidden md:flex items-center gap-4 lg:gap-6 ${motion} ${slideRight}`}
        >
          <div className="flex items-center gap-4 border-r border-[#2f2a26]/10 pr-4 dark:border-white/10">
            <a
              href="https://www.linkedin.com/in/nivethanan-croos/"
              target="_blank"
              rel="noreferrer"
              className="text-lg text-[#2f2a26] icon-pop hover:text-[#d4a017] dark:text-[#f3efe9]"
            >
              <FaLinkedin size={22} />
            </a>
            <a
              href="https://github.com/nivethanancroos"
              target="_blank"
              rel="noreferrer"
              className="text-lg text-[#2f2a26] icon-pop hover:text-[#d4a017] dark:text-[#f3efe9]"
            >
              <FaGithub size={22} />
            </a>
          </div>

          <a
            href="https://drive.google.com/uc?export=download&id=1sMNJCtYoBbgJepTs8R8DJJSJytaBi6Ld"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#2f2a26] text-white text-xs lg:text-sm px-5 py-2.5 rounded-full btn-sweep shadow-md font-bold whitespace-nowrap dark:bg-[#f3efe9] dark:text-[#1a1714]"
          >
            <FiDownload className="text-base" />
            Download CV
          </a>

          <ThemeToggle />
        </div>

        {/* MOBILE MENU BUTTON */}
        <div className={`md:hidden flex items-center gap-1 ${motion} ${slideRight}`}>
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-xl text-[#2f2a26] p-2 hover:text-[#d4a017] transition-colors dark:text-[#f3efe9]"
          >
            {isOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </nav>

      {/* MOBILE DROPDOWN */}
      <div
        className={`absolute top-16 left-1/2 -translate-x-1/2 w-[92%] max-w-xs bg-white/95 backdrop-blur-2xl border border-[#d4a017]/30 rounded-2xl shadow-2xl py-6 px-5 flex flex-col items-center gap-5 md:hidden transition-all duration-300 origin-top ${
          isOpen
            ? "opacity-100 scale-100"
            : "opacity-0 scale-95 pointer-events-none"
        } dark:bg-[#1c1a17]/95`}
      >
        <h1 className="text-xl font-bold text-[#2f2a26] dark:text-[#f3efe9]">
          Nive<span className="text-[#d4a017]">.</span>
        </h1>

        <div className="h-px w-10 bg-[#d4a017]/40"></div>

        {/* ✅ FIXED MOBILE NAV */}
        <div className="flex flex-col items-center gap-4 w-full">
          {navLinks.map((link, index) => (
            <button
              key={index}
              onClick={() => {
                handleNavClick(link.toLowerCase());
                setIsOpen(false);
              }}
              className="text-[#2f2a26] font-bold text-lg hover:text-[#d4a017] transition-colors dark:text-[#f3efe9]"
            >
              {link}
            </button>
          ))}
        </div>

        <div className="h-px w-full bg-[#2f2a26]/10 dark:bg-white/10"></div>

        {/* ✅ FIXED SOCIAL LINKS */}
        <div className="flex items-center gap-6">
          <a
            href="https://www.linkedin.com/in/nivethanan-croos/"
            target="_blank"
            rel="noreferrer"
            className="text-xl hover:text-[#d4a017]"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/nivethanancroos"
            target="_blank"
            rel="noreferrer"
            className="text-xl hover:text-[#d4a017]"
          >
            <FaGithub />
          </a>
        </div>

        <a
          href="https://drive.google.com/uc?export=download&id=1sMNJCtYoBbgJepTs8R8DJJSJytaBi6Ld"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex justify-center items-center gap-2 bg-[#d4a017] text-[#2f2a26] py-3 rounded-xl text-sm font-bold shadow-md active:scale-95"
        >
          <FiDownload />
          Download CV
        </a>
      </div>
    </div>
  );
};

export default Navbar;
