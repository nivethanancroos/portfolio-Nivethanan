import React from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "../../hooks/useTheme";

const ThemeToggle = ({ className = "" }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className={`flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-full border border-[#2f2a26]/10 dark:border-white/15 bg-white/60 dark:bg-white/5 text-[#2f2a26] dark:text-[#f3efe9] hover:text-[#d4a017] dark:hover:text-[#d4a017] hover:border-[#d4a017]/60 transition-all duration-300 ${className}`}
    >
      {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
    </button>
  );
};

export default ThemeToggle;
