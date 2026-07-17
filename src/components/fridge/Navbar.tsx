import { motion } from "framer-motion";
import { FiSun, FiMoon } from "react-icons/fi";
import { useTheme } from "@/hooks/use-theme";

export function Navbar() {
  const { theme, toggle } = useTheme();
  const links = [
    { label: "Recipes", href: "#home" },
    { label: "How it works", href: "#how" },
    { label: "Features", href: "#features" },
    { label: "About", href: "#about" },
  ];
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative z-40 w-full"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7 lg:px-12">
        <a href="#home" className="font-display text-2xl font-bold tracking-tight text-foreground">
          fridge<span className="italic font-normal text-primary">fusion</span>
        </a>

        <ul className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[11px] font-light uppercase tracking-[0.28em] text-muted-foreground transition-colors hover:text-primary"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            aria-label="Toggle theme"
            onClick={toggle}
            className="grid h-10 w-10 place-items-center rounded-full border border-border/60 bg-background/60 text-foreground/70 transition hover:text-primary hover:border-primary/40"
          >
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>
          <a
            href="#builder"
            className="hidden rounded-full border border-primary/40 px-6 py-2 text-[11px] font-medium uppercase tracking-[0.24em] text-primary transition-all hover:bg-primary hover:text-primary-foreground md:inline-flex"
          >
            Start Cooking
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
