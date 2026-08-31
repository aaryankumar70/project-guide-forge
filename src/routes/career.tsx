import { createFileRoute } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, ExternalLink } from "lucide-react";
import { useState } from "react";
import { careerRoadmapFn } from "@/lib/pathforge.functions";
import type { CareerRoadmap, RoadmapNode } from "@/types/pathforge";
import { downloadCareerPdf } from "@/lib/download";
import {
  Badge,
  DownloadButton,
  ErrorState,
  LoadingState,
  PageShell,
  PromptForm,
  ResetButton,
} from "@/components/pathforge/Shared";

export const Route = createFileRoute("/career")({
  head: () => ({
    meta: [
      { title: "AI Career Roadmap — PathForge" },
      {
        name: "description",
        content:
          "Generate a step-by-step learning roadmap for any career, with skills, timelines and beginner resources.",
      },
      { property: "og:title", content: "AI Career Roadmap — PathForge" },
      {
        property: "og:description",
        content: "Pick a career and get an ordered roadmap of skills, timelines and resources.",
      },
    ],
  }),
  component: CareerPage,
});

const PRESETS = [
  "Data Scientist",
  "AI Engineer",
  "Full Stack Developer",
  "Cyber Security Engineer",
  "UI/UX Designer",
  "Cloud Engineer",
  "Doctor",
  "Lawyer",
];

function CareerPage() {
  const generate = useServerFn(careerRoadmapFn);
  const [lastPrompt, setLastPrompt] = useState("");

  const mutation = useMutation({
    mutationFn: (prompt: string) => generate({ data: { prompt } }) as Promise<CareerRoadmap>,
  });

  const run = (prompt: string) => {
    setLastPrompt(prompt);
    mutation.mutate(prompt);
  };

  return (
    <PageShell
      eyebrow="Feature 01"
      title="AI Career Roadmap"
      subtitle="Tell us where you want to end up. We'll forge the ordered path of skills to get there."
    >
      {!mutation.data && !mutation.isPending && !mutation.isError && (
        <PromptForm
          placeholder="e.g. Machine Learning Engineer"
          presets={PRESETS}
          presetLabel="Popular careers"
          submitLabel="Generate"
          loading={mutation.isPending}
          onSubmit={run}
        />
      )}

      {mutation.isPending && <LoadingState label="Forging your roadmap…" />}

      {mutation.isError && (
        <ErrorState
          message={
            mutation.error instanceof Error
              ? mutation.error.message
              : "We couldn't reach the AI service."
          }
          onRetry={() => (lastPrompt ? run(lastPrompt) : mutation.reset())}
        />
      )}

      {mutation.data && !mutation.isPending && (
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-2xl font-semibold">{mutation.data.career}</h2>
          <div className="relative mt-8 pl-8">
            <span className="absolute left-3 top-2 bottom-2 w-[3px] bg-ink" />
            <div className="space-y-5">
              {mutation.data.roadmap.map((node, index) => (
                <RoadmapCard key={`${node.order}-${node.skill}`} node={node} index={index} />
              ))}
            </div>
          </div>
          <ResetButton
            label="Generate New Roadmap"
            onClick={() => mutation.reset()}
            extra={
              <DownloadButton
                onClick={() => mutation.data && downloadCareerPdf(mutation.data)}
              />
            }
          />
        </div>
      )}
    </PageShell>
  );
}

function RoadmapCard({ node, index }: { node: RoadmapNode; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="glass-panel glass-lift relative p-6"
    >
      <span className="absolute -left-8 top-7 grid h-6 w-6 -translate-x-1/2 place-items-center border-[3px] border-ink bg-primary text-[11px] font-bold text-primary-foreground">
        {node.order}
      </span>
      <h3 className="text-lg font-semibold">{node.skill}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{node.why_important}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Badge tone="primary">{node.difficulty}</Badge>
        <Badge>{node.estimated_time}</Badge>
      </div>

      {node.resources.length > 0 && (
        <>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary"
          >
            {open ? "Hide" : "Show"} beginner resources
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
            />
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-3 flex flex-wrap gap-2">
                  {node.resources.map((resource) => (
                    <a
                      key={resource.url}
                      href={resource.url}
                      target="_blank"
                      rel="noreferrer"
                      className="brutal-btn inline-flex items-center gap-1.5 bg-electric px-3 py-2 text-xs text-ink"
                    >
                      {resource.title}
                      <ExternalLink className="h-3 w-3 opacity-60" />
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </motion.div>
  );
}