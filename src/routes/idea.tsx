import { createFileRoute } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { motion } from "motion/react";
import { Lightbulb } from "lucide-react";
import { useState } from "react";
import { reverseRoadmapFn } from "@/lib/pathforge.functions";
import type { ReverseRoadmap } from "@/types/pathforge";
import { downloadIdeaPdf } from "@/lib/download";
import {
  Badge,
  DownloadButton,
  ErrorState,
  LoadingState,
  PageShell,
  PromptForm,
  ResetButton,
} from "@/components/pathforge/Shared";

export const Route = createFileRoute("/idea")({
  head: () => ({
    meta: [
      { title: "Idea Breakdown — PathForge" },
      {
        name: "description",
        content:
          "Name an idea you want to build and see every skill, technology and learning step it takes.",
      },
      { property: "og:title", content: "Idea Breakdown — PathForge" },
      {
        property: "og:description",
        content: "From a raw idea to the exact stack and skills you need to learn.",
      },
    ],
  }),
  component: IdeaPage,
});

const PRESETS = [
  "I want to build Netflix",
  "I want to build Spotify",
  "I want to build ChatGPT",
  "I want to build Instagram",
];

function IdeaPage() {
  const generate = useServerFn(reverseRoadmapFn);
  const [lastPrompt, setLastPrompt] = useState("");

  const mutation = useMutation({
    mutationFn: (prompt: string) => generate({ data: { prompt } }) as Promise<ReverseRoadmap>,
  });

  const run = (prompt: string) => {
    setLastPrompt(prompt);
    mutation.mutate(prompt);
  };

  const data = mutation.data;

  return (
    <PageShell
      eyebrow="Feature 02"
      title="Idea Breakdown"
      subtitle="Start from the idea you dream of building. We'll break it into skills and technology."
    >
      {!data && !mutation.isPending && !mutation.isError && (
        <PromptForm
          placeholder="e.g. I want to build Airbnb"
          presets={PRESETS}
          presetLabel="Try an idea"
          submitLabel="Break it down"
          loading={mutation.isPending}
          onSubmit={run}
        />
      )}

      {mutation.isPending && <LoadingState label="Breaking down your idea…" />}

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

      {data && !mutation.isPending && (
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-6 sm:p-8"
          >
            <h2 className="text-2xl font-semibold">{data.product_idea}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{data.overview}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="brutal-box mt-4 border-[3px] border-ink bg-punch p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="brutal-label text-ink">Relevance score</p>
                <p className="mt-2 flex items-end gap-2">
                  <span className="shine-text text-5xl sm:text-6xl">{data.relevance_score}</span>
                  <span className="text-xl font-bold text-ink">/10</span>
                </p>
              </div>
              <div className="flex-1 sm:max-w-[220px]">
                <div className="h-6 border-[3px] border-ink bg-background">
                  <div
                    className="h-full bg-electric"
                    style={{ width: `${Math.min(100, Math.max(0, data.relevance_score * 10))}%` }}
                  />
                </div>
                <div className="mt-3 flex justify-end">
                  <Badge tone="primary">{data.relevance_verdict}</Badge>
                </div>
              </div>
            </div>
            <p className="mt-4 border-l-[6px] border-ink bg-secondary px-4 py-2 text-sm font-bold text-secondary-foreground">
              {data.relevance_reasoning}
            </p>
          </motion.div>

          {data.practical_recommendations.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14 }}
              className="brutal-box mt-4 border-[3px] border-ink bg-electric p-6 sm:p-8"
            >
              <h3 className="flex items-center gap-3 text-lg font-semibold text-ink">
                <Lightbulb className="h-5 w-5" />
                Practical recommendations
              </h3>
              <p className="brutal-label mt-1 text-ink/70">Make this idea more buildable</p>
              <div className="mt-4 space-y-3">
                {data.practical_recommendations.map((rec, index) => (
                  <div
                    key={rec}
                    className="glass-panel relative border-[3px] border-ink p-4 pl-12 text-sm font-bold text-ink"
                  >
                    <span className="absolute left-3 top-4 grid h-6 w-6 place-items-center border-[3px] border-ink bg-acid text-[11px] font-bold">
                      {index + 1}
                    </span>
                    {rec}
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="glass-panel glass-lift p-6">
              <p className="brutal-label">
                Total time
              </p>
              <p className="mt-2 text-lg font-semibold">{data.total_estimated_time}</p>
            </div>
            <div className="glass-panel glass-lift p-6">
              <p className="brutal-label">
                Overall difficulty
              </p>
              <p className="mt-2 text-lg font-semibold">{data.overall_difficulty}</p>
            </div>
          </div>

          <div className="mt-10 space-y-8">
            {data.skills_and_tech.map((category, categoryIndex) => (
              <motion.section
                key={category.category}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: categoryIndex * 0.06 }}
              >
                <h3 className="flex items-center gap-3 text-lg font-semibold">
                  <span className="grid h-6 w-6 place-items-center border-[3px] border-ink bg-primary text-[11px] font-bold text-primary-foreground">
                    {category.order}
                  </span>
                  {category.category}
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {category.items.map((item) => (
                    <div key={item.name} className="glass-panel glass-lift p-5">
                      <h4 className="font-semibold">{item.name}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.why_needed}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <Badge tone="primary">{item.difficulty}</Badge>
                        <Badge>{item.estimated_time}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.section>
            ))}
          </div>

          <section className="mt-12">
            <h3 className="text-lg font-semibold">Learning sequence</h3>
            <div className="relative mt-5 pl-8">
              <span className="absolute left-3 top-2 bottom-2 w-[3px] bg-ink" />
              <div className="space-y-3">
                {data.learning_sequence.map((step, index) => (
                  <div key={step} className="glass-panel relative p-4 text-sm">
                    <span className="absolute -left-8 top-4 grid h-6 w-6 -translate-x-1/2 place-items-center border-[3px] border-ink bg-primary text-[11px] font-bold text-primary-foreground">
                      {index + 1}
                    </span>
                    {step}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <ResetButton
            label="Try Another Idea"
            onClick={() => mutation.reset()}
            extra={<DownloadButton onClick={() => data && downloadIdeaPdf(data)} />}
          />
        </div>
      )}
    </PageShell>
  );
}