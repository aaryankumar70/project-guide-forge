import { motion } from "motion/react";
import { ArrowRight, Loader2, RefreshCw, TriangleAlert } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";

export function PageShell({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-[1100px] px-4 pb-24 pt-12 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-2xl text-center"
      >
        <span className="glass-panel glass-hairline inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          {eyebrow}
        </span>
        <h1 className="shine-text mt-5 text-4xl font-semibold sm:text-5xl">{title}</h1>
        <p className="mt-3 text-base text-muted-foreground">{subtitle}</p>
      </motion.div>
      <div className="mt-10">{children}</div>
    </main>
  );
}

export function PromptForm({
  placeholder,
  presets,
  presetLabel,
  submitLabel,
  loading,
  onSubmit,
}: {
  placeholder: string;
  presets: string[];
  presetLabel: string;
  submitLabel: string;
  loading: boolean;
  onSubmit: (value: string) => void;
}) {
  const [value, setValue] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = value.trim();
    if (trimmed.length < 2 || loading) return;
    onSubmit(trimmed);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="glass-panel glass-hairline premium-border mx-auto max-w-2xl p-5 sm:p-6"
    >
      <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={placeholder}
          maxLength={200}
          className="w-full rounded-2xl border border-border bg-background/60 px-4 py-3 text-sm outline-none transition-shadow placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
        />
        <button
          type="submit"
          disabled={loading || value.trim().length < 2}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[0_10px_30px_-12px_var(--primary)] transition-all hover:-translate-y-0.5 hover:opacity-95 disabled:translate-y-0 disabled:opacity-50"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
          {submitLabel}
        </button>
      </form>

      <p className="mt-5 text-xs font-medium uppercase tracking-widest text-muted-foreground">
        {presetLabel}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {presets.map((preset) => (
          <button
            key={preset}
            type="button"
            disabled={loading}
            onClick={() => {
              setValue(preset);
              onSubmit(preset);
            }}
            className="rounded-full border border-border bg-background/50 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground disabled:opacity-50"
          >
            {preset}
          </button>
        ))}
      </div>
    </motion.div>
  );
}

export function Badge({ children, tone = "muted" }: { children: ReactNode; tone?: "muted" | "primary" }) {
  return (
    <span
      className={
        tone === "primary"
          ? "rounded-full bg-primary/12 px-2.5 py-1 text-xs font-medium text-primary"
          : "rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
      }
    >
      {children}
    </span>
  );
}

export function LoadingState({ label }: { label: string }) {
  return (
    <div className="mx-auto mt-10 max-w-3xl space-y-4">
      <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" />
        {label}
      </div>
      {[0, 1, 2].map((index) => (
        <div key={index} className="glass-panel animate-pulse p-6">
          <div className="h-4 w-1/3 rounded-full bg-muted" />
          <div className="mt-4 h-3 w-full rounded-full bg-muted" />
          <div className="mt-2 h-3 w-4/5 rounded-full bg-muted" />
          <div className="mt-5 flex gap-2">
            <div className="h-6 w-24 rounded-full bg-muted" />
            <div className="h-6 w-20 rounded-full bg-muted" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="glass-panel mx-auto mt-10 max-w-md p-8 text-center">
      <TriangleAlert className="mx-auto h-6 w-6 text-destructive" />
      <h2 className="mt-4 text-lg font-semibold">Something went wrong</h2>
      <p className="mt-2 text-sm text-muted-foreground">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        <RefreshCw className="h-4 w-4" /> Try again
      </button>
    </div>
  );
}

export function ResetButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <div className="mt-10 flex justify-center">
      <button
        type="button"
        onClick={onClick}
        className="glass-panel glass-lift inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold"
      >
        <RefreshCw className="h-4 w-4" /> {label}
      </button>
    </div>
  );
}