import { createFileRoute } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Sparkles } from "lucide-react";
import { useState, type ReactNode } from "react";
import { projectBreakdownFn } from "@/lib/pathforge.functions";
import type { ProjectBreakdown, StackChoice } from "@/types/pathforge";
import {
  Badge,
  ErrorState,
  LoadingState,
  PageShell,
  PromptForm,
  ResetButton,
} from "@/components/pathforge/Shared";

export const Route = createFileRoute("/project")({
  head: () => ({
    meta: [
      { title: "AI Project Breakdown — PathForge" },
      {
        name: "description",
        content:
          "Turn any project idea into a technical breakdown: stack choices, APIs, skills and an execution plan.",
      },
      { property: "og:title", content: "AI Project Breakdown — PathForge" },
      {
        property: "og:description",
        content: "Stack recommendations, APIs and a step-by-step execution plan for your project.",
      },
    ],
  }),
  component: ProjectPage,
});

const PRESETS = [
  "Hospital Management System",
  "Portfolio Website",
  "AI Resume Analyzer",
  "Expense Tracker",
];

function ProjectPage() {
  const generate = useServerFn(projectBreakdownFn);
  const [lastPrompt, setLastPrompt] = useState("");

  const mutation = useMutation({
    mutationFn: (prompt: string) => generate({ data: { prompt } }) as Promise<ProjectBreakdown>,
  });

  const run = (prompt: string) => {
    setLastPrompt(prompt);
    mutation.mutate(prompt);
  };

  const data = mutation.data;

  return (
    <PageShell
      eyebrow="Feature 03"
      title="AI Project Breakdown"
      subtitle="Describe a project and get the stack, the APIs and the execution plan to ship it."
    >
      {!data && !mutation.isPending && !mutation.isError && (
        <PromptForm
          placeholder="e.g. AI Resume Analyzer"
          presets={PRESETS}
          presetLabel="Example projects"
          submitLabel="Break it down"
          loading={mutation.isPending}
          onSubmit={run}
        />
      )}

      {mutation.isPending && <LoadingState label="Breaking down your project…" />}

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
        <div className="mx-auto max-w-4xl space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-6 sm:p-8"
          >
            <h2 className="text-2xl font-semibold">{data.project_name}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{data.description}</p>
            <div className="mt-4">
              <Badge tone="primary">{data.total_estimated_duration}</Badge>
            </div>
          </motion.div>

          <Section title="Recommended stack" defaultOpen>
            <div className="grid gap-4 sm:grid-cols-3">
              <StackCard label="Frontend" stack={data.frontend} />
              <StackCard label="Backend" stack={data.backend} />
              <StackCard label="Database" stack={data.database} />
            </div>
          </Section>

          <Section title="APIs & services">
            <div className="grid gap-3 sm:grid-cols-2">
              {data.apis.map((api) => (
                <div key={api.name} className="rounded-2xl border border-border bg-background/40 p-4">
                  <p className="text-sm font-semibold">{api.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{api.purpose}</p>
                </div>
              ))}
            </div>
          </Section>

          {data.requires_ai && data.ai_models.length > 0 && (
            <Section title="Recommended AI models" defaultOpen>
              <div className="grid gap-3 sm:grid-cols-2">
                {data.ai_models.map((model) => (
                  <div
                    key={model.name}
                    className="premium-border rounded-2xl border border-border bg-background/40 p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="grid h-8 w-8 place-items-center rounded-xl bg-primary/12 text-primary ring-1 ring-primary/20">
                          <Sparkles className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold">{model.name}</p>
                          <p className="text-xs text-muted-foreground">{model.provider}</p>
                        </div>
                      </div>
                      <Badge tone="primary">{model.use_case}</Badge>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {model.why_this_model}
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground/80">{model.cost_note}</p>
                  </div>
                ))}
              </div>
            </Section>
          )}

          <Section title="Required skills">
            <div className="flex flex-wrap gap-2">
              {data.required_skills.map((skill) => (
                <Badge key={skill} tone="primary">
                  {skill}
                </Badge>
              ))}
            </div>
          </Section>

          <Section title="Execution plan" defaultOpen>
            <div className="relative pl-8">
              <span className="absolute left-3 top-2 bottom-2 w-px bg-border" />
              <div className="space-y-3">
                {data.execution_plan.map((step) => (
                  <div
                    key={step.step}
                    className="relative rounded-2xl border border-border bg-background/40 p-4"
                  >
                    <span className="absolute -left-8 top-4 grid h-6 w-6 -translate-x-1/2 place-items-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
                      {step.step}
                    </span>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold">{step.title}</p>
                      <Badge>{step.estimated_duration}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{step.details}</p>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          <ResetButton label="Break Down Another Project" onClick={() => mutation.reset()} />
        </div>
      )}
    </PageShell>
  );
}

function StackCard({ label, stack }: { label: string; stack: StackChoice }) {
  return (
    <div className="rounded-2xl border border-border bg-background/40 p-5">
      <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">{label}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {stack.suggested_technologies.map((tech) => (
          <Badge key={tech} tone="primary">
            {tech}
          </Badge>
        ))}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{stack.reasoning}</p>
    </div>
  );
}

function Section({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="glass-panel p-6">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between text-left"
      >
        <span className="text-lg font-semibold">{title}</span>
        <ChevronDown
          className={`h-4 w-4 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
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
            <div className="pt-5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}