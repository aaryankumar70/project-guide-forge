import { motion } from "motion/react";
import { ArrowRight, Download, Loader2, RefreshCw, TriangleAlert } from "lucide-react";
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
    <main className="mx-auto w-full max-w-[1180px] px-4 pb-24 pt-10 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="brutal-box glass-hairline relative overflow-hidden p-6 sm:p-9"
      >
        <span className="brutal-label inline-block border-[3px] border-ink bg-primary px-3 py-1 text-primary-foreground">
          {eyebrow}
        </span>
        <h1 className="shine-text mt-5 text-5xl sm:text-7xl">{title}</h1>
        <p className="mt-4 max-w-2xl border-l-[6px] border-ink bg-secondary px-4 py-2 text-sm font-bold text-secondary-foreground">
          {subtitle}
        </p>
        <span className="dot-grid pointer-events-none absolute -right-6 -bottom-6 hidden h-32 w-32 opacity-60 sm:block" />
      </motion.div>
      <div className="mt-8">{children}</div>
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

  const swatch = ["bg-acid", "bg-secondary", "bg-punch", "bg-accent", "bg-electric"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="glass-panel premium-border p-5 sm:p-7"
    >
      <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={placeholder}
          maxLength={200}
          className="w-full border-[3px] border-ink bg-background px-4 py-3 text-sm font-bold outline-none placeholder:font-normal placeholder:text-muted-foreground focus:bg-acid focus:text-ink"
        />
        <button
          type="submit"
          disabled={loading || value.trim().length < 2}
          className="brutal-btn inline-flex items-center justify-center gap-2 bg-primary px-6 py-3 text-sm text-primary-foreground"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
          {submitLabel}
        </button>
      </form>

      <p className="brutal-label mt-6 inline-block border-b-[3px] border-ink pb-1">{presetLabel}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {presets.map((preset, index) => (
          <button
            key={preset}
            type="button"
            disabled={loading}
            onClick={() => {
              setValue(preset);
              onSubmit(preset);
            }}
            className={`brutal-btn px-3 py-2 text-[11px] text-ink disabled:opacity-50 ${swatch[index % swatch.length]}`}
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
          ? "inline-block border-[3px] border-ink bg-primary px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-foreground"
          : "inline-block border-[3px] border-ink bg-acid px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-ink"
      }
    >
      {children}
    </span>
  );
}

export function LoadingState({ label }: { label: string }) {
  return (
    <div className="space-y-4">
      <div className="marquee-strip flex items-center justify-center gap-2 py-3 text-sm font-bold uppercase">
        <Loader2 className="h-4 w-4 animate-spin" />
        {label}
      </div>
      {[0, 1, 2].map((index) => (
        <div key={index} className="brutal-box animate-pulse p-6">
          <div className="h-6 w-1/3 bg-primary" />
          <div className="mt-4 h-3 w-full bg-muted" />
          <div className="mt-2 h-3 w-4/5 bg-muted" />
          <div className="mt-5 flex gap-2">
            <div className="h-7 w-24 bg-secondary" />
            <div className="h-7 w-20 bg-acid" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="glass-panel mx-auto max-w-xl border-[3px] p-8 text-center">
      <div className="stripe-fill mx-auto grid h-14 w-14 place-items-center border-[3px] border-ink">
        <TriangleAlert className="h-6 w-6 text-ink" />
      </div>
      <h2 className="mt-5 text-2xl">Something broke</h2>
      <p className="mt-3 border-[3px] border-ink bg-destructive px-3 py-2 text-sm font-bold text-destructive-foreground">
        {message}
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="brutal-btn mt-6 inline-flex items-center gap-2 bg-primary px-6 py-3 text-sm text-primary-foreground"
      >
        <RefreshCw className="h-4 w-4" /> Try again
      </button>
    </div>
  );
}

export function ResetButton({
  label,
  onClick,
  extra,
}: {
  label: string;
  onClick: () => void;
  extra?: ReactNode;
}) {
  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
      {extra}
      <button
        type="button"
        onClick={onClick}
        className="brutal-btn inline-flex items-center gap-2 bg-acid px-6 py-4 text-sm text-ink"
      >
        <RefreshCw className="h-4 w-4" /> {label}
      </button>
    </div>
  );
}

export function DownloadButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="brutal-btn inline-flex items-center gap-2 bg-electric px-6 py-4 text-sm text-ink"
    >
      <Download className="h-4 w-4" /> Download PDF
    </button>
  );
}
