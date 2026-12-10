import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

// End-of-page navigation for project detail pages.
// `next` = { title: "Lookup Gift Store", to: "/project-lookup" }
const ProjectFooterNav = ({ next }) => {
  const navigate = useNavigate();

  return (
    <section className="bg-white px-4 sm:px-6 md:px-12 lg:px-24 pb-16 pt-4 dark:bg-[#0f0e0c]">
      <div className="max-w-5xl mx-auto border-t border-gray-200 pt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 dark:border-white/10">
        <button
          type="button"
          onClick={() => navigate("/", { state: { scrollTo: "projects" } })}
          className="group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-gray-200 text-sm font-semibold text-[#2f2a26] hover:border-[#d4a017] transition-colors dark:border-white/15 dark:text-[#f3efe9]"
        >
          <ArrowLeft
            size={16}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          All projects
        </button>

        {next && (
          <Link
            to={next.to}
            className="group flex items-center justify-between gap-6 rounded-2xl border border-gray-200 bg-[#fcfaf8] px-6 py-4 hover:border-[#d4a017] hover:shadow-md transition-all duration-300 dark:border-white/10 dark:bg-[#151310]"
          >
            <span className="text-left">
              <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#d4a017]">
                Next project
              </span>
              <span className="block mt-1 font-semibold text-[#2f2a26] dark:text-[#f3efe9]">
                {next.title}
              </span>
            </span>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2f2a26] text-white transition-all duration-300 group-hover:bg-[#d4a017] group-hover:text-[#1a1714] group-hover:translate-x-1 dark:bg-[#f3efe9] dark:text-[#1a1714]">
              <ArrowRight size={18} />
            </span>
          </Link>
        )}
      </div>
    </section>
  );
};

export default ProjectFooterNav;
