import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowUpRight, Compass, Layers, Route as RouteIcon } from "lucide-react";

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
    title: "AI Career Roadmap",
    description: "Pick a career and get an ordered path of skills, timelines and real resources.",
  },
  {
    to: "/reverse",
    icon: Layers,
    title: "Reverse Roadmap",
    description: "Name the product you want to build and see every skill and technology behind it.",
  },
  {
    to: "/project",
    icon: RouteIcon,
    title: "AI Project Breakdown",
    description: "Turn a project idea into a stack, APIs and a step-by-step execution plan.",
  },
] as const;

function Index() {
  return (
    <main className="mx-auto w-full max-w-[1100px] px-4 pb-24 pt-16 sm:px-6 sm:pt-24">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-3xl text-center"
      >
        <h1 className="text-gradient text-5xl font-semibold sm:text-7xl">PathForge</h1>
        <p className="mt-6 text-xl font-medium sm:text-2xl">
          Choose your destination. We'll build your path.
        </p>
        <p className="mt-4 text-base text-muted-foreground">
          AI-generated roadmaps for careers, products, and projects.
        </p>
      </motion.section>

      <section className="mt-16 grid gap-5 md:grid-cols-3">
        {FEATURES.map((feature, index) => (
          <motion.div
            key={feature.to}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 + index * 0.09, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              to={feature.to}
              className="glass-panel glass-lift group flex h-full flex-col p-7"
            >
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/12 text-primary">
                <feature.icon className="h-5 w-5" />
              </span>
              <h2 className="mt-6 text-xl font-semibold">{feature.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
              <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Start
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </motion.div>
        ))}
      </section>
    </main>
  );
}
