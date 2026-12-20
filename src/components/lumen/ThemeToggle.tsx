import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const KEY = "lumen-theme";

/** Light/dark switch. The class is set before paint by the inline script in __root. */
export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("lumen-dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("lumen-dark", next);
    try {
      localStorage.setItem(KEY, next ? "dark" : "light");
    } catch {
      /* ignore */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label={dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      title={dark ? "Modo claro" : "Modo oscuro"}
      className="v2-theme-toggle relative grid h-9 w-9 place-items-center overflow-hidden rounded-full border border-black/10 bg-white text-[#1A1A1A] transition-colors hover:border-black/30"
    >
      <Sun
        aria-hidden="true"
        className={`absolute h-4 w-4 transition-all duration-500 ${dark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"}`}
      />
      <Moon
        aria-hidden="true"
        className={`absolute h-4 w-4 transition-all duration-500 ${dark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}`}
      />
    </button>
  );
}
