// Shared animation + layout constants for project case-study pages

export const EASE = [0.22, 1, 0.36, 1];

// Stagger-friendly reveal: pass `custom={index}` to delay each item
export const reveal = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: EASE },
  }),
};

export const SECTION_X = "px-4 sm:px-6 md:px-12 lg:px-24";
