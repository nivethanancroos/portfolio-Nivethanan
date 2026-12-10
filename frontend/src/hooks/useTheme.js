import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "theme";

// The initial class is set by the inline script in index.html (prevents a flash
// of the wrong theme). This hook just reads and toggles the `dark` class on <html>.
const subscribe = (callback) => {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
};

const getSnapshot = () => document.documentElement.classList.contains("dark");

export const useTheme = () => {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, () => false);

  const toggleTheme = useCallback(() => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
    } catch {
      // storage unavailable (private mode) — theme still applies for this visit
    }
  }, []);

  return { isDark, toggleTheme };
};
