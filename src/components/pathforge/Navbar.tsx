import { Link } from "@tanstack/react-router";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "./theme";
import { Logo } from "./Logo";

const links = [
  { to: "/career", label: "Career" },
  { to: "/idea", label: "Idea" },
  { to: "/project", label: "Project" },
] as const;

const TICKER = "ROADMAPS ✱ SKILLS ✱ STACKS ✱ NO FLUFF ✱ BUILD IT RAW ✱ ";

export function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="marquee-strip py-1">
        <div className="marquee-track brutal-label">
          <span className="pr-4">{TICKER.repeat(6)}</span>
          <span className="pr-4">{TICKER.repeat(6)}</span>
        </div>
      </div>

      <nav className="flex items-center justify-between border-b-[3px] border-ink bg-background px-4 py-3 sm:px-6">
        <Link to="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <Logo className="h-9 w-9 transition-transform duration-150 group-hover:rotate-[-6deg]" />
          <span className="font-display text-xl tracking-tight">PathForge</span>
        </Link>

        <div className="hidden items-center gap-2 sm:flex">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="brutal-btn bg-card px-4 py-2 text-xs"
              activeProps={{ className: "bg-primary text-primary-foreground" }}
            >
              {link.label}
            </Link>
          ))}
          <ThemeButton theme={theme} toggle={toggle} />
        </div>

        <div className="flex items-center gap-2 sm:hidden">
          <ThemeButton theme={theme} toggle={toggle} />
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="brutal-btn grid h-10 w-10 place-items-center bg-secondary"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex flex-col gap-2 border-b-[3px] border-ink bg-background p-3 sm:hidden"
          >
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="brutal-btn bg-card px-4 py-3 text-sm"
                activeProps={{ className: "bg-primary text-primary-foreground" }}
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function ThemeButton({ theme, toggle }: { theme: string; toggle: () => void }) {
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      className="brutal-btn grid h-10 w-10 place-items-center bg-accent text-accent-foreground"
    >
      {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
