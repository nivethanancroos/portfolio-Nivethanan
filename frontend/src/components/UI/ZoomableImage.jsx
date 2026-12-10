import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

// An image that opens full-screen when clicked. Close with Esc, the X, or a click outside.
const ZoomableImage = ({ src, alt, className = "", wrapperClassName = "" }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`View larger: ${alt}`}
        className={`group relative block w-full overflow-hidden cursor-zoom-in active:scale-100 ${wrapperClassName}`}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={`transition-transform duration-700 ease-out group-hover:scale-105 ${className}`}
        />
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/25 transition-colors duration-300">
          <span className="flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-[#2f2a26] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <ZoomIn size={16} /> View
          </span>
        </span>
      </button>

      {createPortal(
        <AnimatePresence>
          {open && (
            <Motion.div
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 md:p-10 cursor-zoom-out"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              role="dialog"
              aria-modal="true"
              aria-label={alt}
            >
              <Motion.img
                src={src}
                alt={alt}
                className="max-h-full max-w-full rounded-xl shadow-2xl object-contain"
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="absolute top-4 right-4 md:top-6 md:right-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <X size={22} />
              </button>
            </Motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
};

export default ZoomableImage;
