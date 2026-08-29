import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowUpRight, Compass, Layers, Route as RouteIcon } from "lucide-react";
import { Logo } from "@/components/pathforge/Logo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PathForge — AI roadmaps for careers and projects" },
      {
        name: "description",
        content:
          "Choose your destination. PathForge generates AI roadmaps for careers, product ambitions and technical projects.",
      },
      { property: "og:title", content: "PathForge — AI roadmaps for careers and projects" },
      {
        property: "og:description",
        content: "AI-generated roadmaps for careers, products, and projects.",
      },
    ],
  }),
  component: Index,
});

const FEATURES = [
  {
    to: "/career",
    icon: Compass,
    num: "01",
    title: "AI Career Roadmap",
    description: "Pick a career and get an ordered path of skills, timelines and real resources.",
    color: "bg-secondary",
  },
  {
    to: "/idea",
    icon: Layers,
    num: "02",
    title: "Idea Breakdown",
    description: "Name the idea you want to build and see every skill and technology behind it.",
    color: "bg-acid",
  },
  {
    to: "/project",
    icon: RouteIcon,
    num: "03",
    title: "AI Project Breakdown",
    description: "Turn a project idea into a stack, APIs and a step-by-step execution plan.",
    color: "bg-punch",
  },
] as const;

const FACTS = [
  ["NO LOGIN", "bg-primary text-primary-foreground"],
  ["NO DATABASE", "bg-electric text-ink"],
  ["3 TOOLS ONLY", "bg-acid text-ink"],
  ["RAW OUTPUT", "bg-accent text-accent-foreground"],
] as const;

function Index() {
  return (
    <main className="mx-auto w-full max-w-[1180px] px-4 pb-24 pt-8 sm:px-6">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="glass-panel glass-hairline relative overflow-hidden"
      >
        <div className="grid gap-0 md:grid-cols-[1fr_auto]">
          <div className="border-ink p-6 sm:p-10 md:border-r-[3px]">
            <span className="brutal-label inline-block border-[3px] border-ink bg-primary px-3 py-1 text-primary-foreground">
              AI ROADMAP STUDIO ✱ EST. 2026
            </span>
            <h1 className="shine-text mt-6 text-6xl leading-[0.85] sm:text-8xl">PathForge</h1>
            <p className="mt-6 border-[3px] border-ink bg-acid px-4 py-3 text-lg font-bold text-ink sm:text-2xl">
              Choose your destination. We'll build your path.
            </p>
            <p className="mt-4 max-w-xl text-sm font-bold">
              AI-generated roadmaps for careers, products, and projects. Dense, opinionated, and
              stripped of polish.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {FACTS.map(([label, color]) => (
                <span
                  key={label}
                  className={`brutal-label border-[3px] border-ink px-3 py-1.5 ${color}`}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
          <div className="stripe-fill grid place-items-center border-t-[3px] border-ink p-8 md:border-t-0">
            <div className="border-[3px] border-ink bg-card p-5 shadow-[6px_6px_0_0_var(--ink)]">
              <Logo className="h-24 w-24" />
            </div>
          </div>
        </div>
      </motion.section>

      <div className="marquee-strip mt-6 py-2">
        <div className="marquee-track brutal-label">
          <span className="pr-6">
            {"CAREER ✱ IDEA ✱ PROJECT ✱ SKILLS ✱ STACK ✱ TIMELINE ✱ ".repeat(6)}
          </span>
          <span className="pr-6">
            {"CAREER ✱ IDEA ✱ PROJECT ✱ SKILLS ✱ STACK ✱ TIMELINE ✱ ".repeat(6)}
          </span>
        </div>
      </div>

      <section className="mt-8 grid gap-5 md:grid-cols-3">
        {FEATURES.map((feature, index) => (
          <motion.div
            key={feature.to}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.06 + index * 0.06 }}
            className={index === 1 ? "md:-translate-y-4" : index === 2 ? "md:translate-y-3" : ""}
          >
            <Link
              to={feature.to}
              className="glass-panel glass-lift premium-border group flex h-full flex-col p-6"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`grid h-12 w-12 place-items-center border-[3px] border-ink text-ink ${feature.color}`}
                >
                  <feature.icon className="h-5 w-5" />
                </span>
                <span className="font-display text-4xl text-ink/20">{feature.num}</span>
              </div>
              <h2 className="mt-5 text-2xl">{feature.title}</h2>
              <p className="mt-3 flex-1 text-sm font-bold leading-relaxed">{feature.description}</p>
              <span className="brutal-btn mt-6 inline-flex items-center justify-center gap-1 bg-primary px-4 py-2 text-xs text-primary-foreground">
                Start
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </motion.div>
        ))}
      </section>
    </main>
  );
}
