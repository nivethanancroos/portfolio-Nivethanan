const SectionHeading = ({ eyebrow, title, children }) => (
  <div className="mb-6 md:mb-8">
    <p className="text-[11px] md:text-xs font-bold tracking-[0.2em] uppercase text-[#d4a017]">
      {eyebrow}
    </p>
    <h2 className="mt-2 text-2xl md:text-3xl font-bold text-[#2f2a26] dark:text-[#f3efe9]">
      {title}
    </h2>
    {children && (
      <p className="mt-2 text-sm md:text-base text-gray-600 max-w-2xl leading-relaxed dark:text-[#b8afa4]">
        {children}
      </p>
    )}
  </div>
);

export default SectionHeading;
