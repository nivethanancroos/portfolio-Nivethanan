import React, { useState, useEffect, useRef } from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion as Motion } from "framer-motion";
import {
  ChevronRight,
  FolderKanban,
  GraduationCap,
  House,
  Mail,
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "Home", id: "home", icon: House },
  { label: "Education", id: "education", icon: GraduationCap },
  { label: "Projects", id: "projects", icon: FolderKanban },
  { label: "Contact", id: "contact", icon: Mail },
];

// Mobile menu animation: panel drops in, then items cascade
const panelVariants = {
  closed: { opacity: 0, y: -12, scale: 0.97 },
  open: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 380,
      damping: 30,
      when: "beforeChildren",
      staggerChildren: 0.05,
    },
  },
  exit: { opacity: 0, y: -8, scale: 0.98, transition: { duration: 0.18 } },
};

const itemVariants = {
  closed: { opacity: 0, x: -12 },
  open: { opacity: 1, x: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } },
};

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

  // Which section is on screen (home page), so the menu can highlight it
  const [visibleSection, setVisibleSection] = useState("home");
  const isHomePage = location.pathname === "/";
  const activeSection = isHomePage ? visibleSection : "projects";

  useEffect(() => {
    if (!isHomePage) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setVisibleSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }, // the section crossing the middle of the screen
    );
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isHomePage]);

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
    document.body.style.overflow = isOpen ? "hidden" : "";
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
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              onMouseEnter={() => setHoveredLink(index)}
              onFocus={() => setHoveredLink(index)}
              aria-current={activeSection === link.id ? "true" : undefined}
              className={`relative px-4 py-2 text-[13px] font-medium tracking-wide uppercase
              transition-all duration-300 ease-in-out rounded-full group hover:text-[#2f2a26] dark:hover:text-[#f3efe9]
              ${
                activeSection === link.id
                  ? "text-[#2f2a26] dark:text-[#f3efe9]"
                  : "text-[#2f2a26]/70 dark:text-[#f3efe9]/70"
              }`}
            >
              <span className="relative z-10 transition-transform duration-300 group-hover:scale-105 inline-block">
                {link.label}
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

              {/* gold dot: always on for the current section, on hover for others */}
              <span
                className={`absolute left-1/2 -translate-x-1/2 w-1 h-1 bg-[#d4a017] rounded-full transition-all duration-300 ${
                  activeSection === link.id
                    ? "opacity-100 bottom-1"
                    : "opacity-0 -bottom-0.5 group-hover:opacity-100 group-hover:bottom-1"
                }`}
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
          {/* Animated hamburger: three lines morph into an X */}
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 ${
              isOpen
                ? "bg-[#2f2a26] text-white dark:bg-[#f3efe9] dark:text-[#1a1714]"
                : "text-[#2f2a26] hover:text-[#d4a017] dark:text-[#f3efe9]"
            }`}
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 rounded-full bg-current transition-all duration-300 ${
                  isOpen ? "w-0 opacity-0" : "w-3.5 opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop: dims + blurs the page, tap to close */}
            <Motion.div
              key="menu-backdrop"
              className="fixed inset-0 -z-10 bg-black/30 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />

            <Motion.nav
              key="menu-panel"
              id="mobile-menu"
              aria-label="Mobile navigation"
              variants={panelVariants}
              initial="closed"
              animate="open"
              exit="exit"
              className="absolute top-[4.25rem] left-1/2 -translate-x-1/2 w-[92%] origin-top rounded-3xl border border-[#d4a017]/20 bg-white/95 p-3 shadow-2xl backdrop-blur-2xl md:hidden dark:border-white/10 dark:bg-[#1c1a17]/95"
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map(({ label, id, icon: Icon }) => {
                  const isActive = activeSection === id;
                  return (
                    <Motion.li key={id} variants={itemVariants}>
                      <button
                        type="button"
                        onClick={() => {
                          handleNavClick(id);
                          setIsOpen(false);
                        }}
                        aria-current={isActive ? "true" : undefined}
                        className={`group flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition-colors duration-200 ${
                          isActive
                            ? "bg-[#d4a017]/10"
                            : "hover:bg-[#2f2a26]/5 active:bg-[#2f2a26]/5 dark:hover:bg-white/5 dark:active:bg-white/5"
                        }`}
                      >
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                            isActive
                              ? "bg-[#d4a017] text-[#1a1714]"
                              : "bg-[#f3f1eb] text-[#2f2a26] dark:bg-[#26221e] dark:text-[#f3efe9]"
                          }`}
                        >
                          <Icon size={18} />
                        </span>

                        <span className="flex-1 text-base font-semibold text-[#2f2a26] dark:text-[#f3efe9]">
                          {label}
                        </span>

                        <ChevronRight
                          size={18}
                          className={`transition-transform duration-200 group-hover:translate-x-0.5 ${
                            isActive
                              ? "text-[#d4a017]"
                              : "text-[#2f2a26]/30 dark:text-[#f3efe9]/30"
                          }`}
                        />
                      </button>
                    </Motion.li>
                  );
                })}
              </ul>

              {/* Bottom row: socials + CV */}
              <Motion.div
                variants={itemVariants}
                className="mt-3 flex items-center gap-2 border-t border-[#2f2a26]/10 pt-3 dark:border-white/10"
              >
                <a
                  href="https://www.linkedin.com/in/nivethanan-croos/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f3f1eb] text-[#2f2a26] icon-pop hover:text-[#d4a017] dark:bg-[#26221e] dark:text-[#f3efe9]"
                >
                  <FaLinkedin size={20} />
                </a>
                <a
                  href="https://github.com/nivethanancroos"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f3f1eb] text-[#2f2a26] icon-pop hover:text-[#d4a017] dark:bg-[#26221e] dark:text-[#f3efe9]"
                >
                  <FaGithub size={20} />
                </a>
                <a
                  href="https://drive.google.com/uc?export=download&id=1sMNJCtYoBbgJepTs8R8DJJSJytaBi6Ld"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#d4a017] text-sm font-bold text-[#1a1714] shadow-md transition-transform active:scale-95"
                >
                  <FiDownload />
                  Download CV
                </a>
              </Motion.div>
            </Motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
