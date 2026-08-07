# PathForge — Project Documentation

> **Tagline:** _Choose your destination. We'll build your path._

PathForge is an AI-powered learning-path generator for students and self-taught
builders. It answers three questions and nothing else:

1. _What should I learn to become X?_ → **AI Career Roadmap**
2. _What skills/tech do I need to build a product like X?_ → **Idea Breakdown**
3. _How do I technically build this specific project?_ → **AI Project Breakdown**

No auth, no accounts, no dashboards, no database, no analytics. Every result is
generated on demand and lives only in client memory for the session.

---

## 1. Table of contents

1. [Product overview](#2-product-overview)
2. [Tech stack](#3-tech-stack)
3. [Architecture](#4-architecture)
4. [Directory structure](#5-directory-structure)
5. [Routing](#6-routing)
6. [Backend / AI layer](#7-backend--ai-layer)
7. [Data contracts (types & schemas)](#8-data-contracts)
8. [Feature implementation details](#9-feature-implementation-details)
9. [Design system](#10-design-system)
10. [Theming](#11-theming)
11. [State, loading & error handling](#12-state-loading--error-handling)
12. [SEO & metadata](#13-seo--metadata)
13. [Local development & deployment](#14-local-development--deployment)
14. [Security & privacy](#15-security--privacy)
15. [Extending the app](#16-extending-the-app)
16. [Troubleshooting](#17-troubleshooting)

---

## 2. Product overview

### 2.1 Target users
Students, career switchers, and indie builders who know **where** they want to
get to but not **how**.

### 2.2 The three features

| # | Feature | Route | Input | Output |
|---|---------|-------|-------|--------|
| 01 | AI Career Roadmap | `/career` | A career title (e.g. "Data Scientist") | Ordered 6–9 step roadmap: skill, why it matters, time estimate, difficulty, 1–3 real resources |
| 02 | Idea Breakdown | `/idea` | A product ambition (e.g. "Build Netflix") | Overview, 4–6 ordered skill/tech categories with items, a 5–7 step learning sequence, total time, overall difficulty |
| 03 | AI Project Breakdown | `/project` | A project idea | Description, frontend/backend/database stack + reasoning, APIs, required skills, 6–10 step execution plan with durations, and **Recommended AI models** when the project truly needs AI |

> Feature 02 was originally named "Reverse Roadmap" and lived at `/reverse`.
> It is now **Idea Breakdown** at `/idea`.

### 2.3 User flow (identical for all three)

```
Land on feature page
   → type a prompt (or click a preset chip)
   → submit
   → skeleton loading state ("Forging your roadmap…")
   → structured result renders with staggered animations
   → "Start over" resets to the prompt form
```

### 2.4 Explicit non-goals
Authentication, persistence/history, sharing links, payments, notifications,
admin tooling. Adding these would break the product's "three features only"
constraint.

---

## 3. Tech stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | **TanStack Start v1** (React 19, full-stack) | SSR + typed RPC server functions |
| Router | **TanStack Router** (file-based) | `src/routes/*` → `src/routeTree.gen.ts` (generated) |
| Build tool | **Vite 8** via `@lovable.dev/vite-tanstack-config` | Plugin stack preconfigured |
| Language | **TypeScript 5.8** (strict) | |
| Styling | **Tailwind CSS v4** (CSS-first, `src/styles.css`) | oklch tokens, `@theme inline` |
| Animation | **motion** (`motion/react`, Framer Motion successor) | Entrance + layout transitions |
| Icons | **lucide-react** | |
| Client data | **TanStack Query** (`useMutation`) | Per-feature request state |
| AI | **Lovable AI Gateway**, Responses API, model `openai/gpt-5.6-sol` | Streaming + strict JSON Schema |
| Validation | **Zod** (input), JSON Schema strict mode (output) | |
| Runtime | Cloudflare-style serverless Worker (Nitro) | No Node-only APIs |
| Database | **None** | Stateless by design |

---

## 4. Architecture

```
┌───────────────────────────── Browser ─────────────────────────────┐
│  Route component (/career, /idea, /project)                       │
│    PromptForm  →  useMutation  →  useServerFn(<feature>Fn)        │
│    renders: LoadingState | ErrorState | Result cards              │
└───────────────────────────┬───────────────────────────────────────┘
                            │ TanStack Start typed RPC
┌───────────────────────────▼───────────────────────────────────────┐
│  src/lib/pathforge.functions.ts   (createServerFn, Zod validated) │
│  src/lib/pathforge.server.ts      (prompts + JSON schemas)        │
│  src/lib/ai-responses.server.ts   (streaming gateway client)      │
└───────────────────────────┬───────────────────────────────────────┘
                            │ HTTPS + Lovable-API-Key (server only)
┌───────────────────────────▼───────────────────────────────────────┐
│  https://ai.gateway.lovable.dev/v1/responses  ·  openai/gpt-5.6-sol│
└───────────────────────────────────────────────────────────────────┘
```

Key architectural rules enforced in the codebase:

- **The API key never reaches the browser.** `LOVABLE_API_KEY` is read with
  `process.env[...]` *inside* the handler in `ai-responses.server.ts`.
- **`.server.ts` files are never imported by components.** Components import
  `pathforge.functions.ts` only; that file is the client-safe RPC boundary.
- **Every gateway call streams.** Reasoning models can run for minutes; a
  buffered request would be killed by the platform request timeout.
- **Output shape is guaranteed by strict JSON Schema**, not by prompt-hoping,
  so the UI can render fields without defensive null checks everywhere.

---

## 5. Directory structure

```
src/
├── routes/
│   ├── __root.tsx          App shell: <html>, head, theme script, Navbar, Outlet,
│   │                       QueryClientProvider, 404 + error boundaries
│   ├── index.tsx           "/"        Landing page (hero + 3 feature cards)
│   ├── career.tsx          "/career"  Feature 01
│   ├── idea.tsx            "/idea"    Feature 02
│   ├── project.tsx         "/project" Feature 03
│   └── README.md           Routing conventions
├── components/pathforge/
│   ├── Logo.tsx            Unique gradient "forged path" SVG mark
│   ├── Navbar.tsx          Sticky glass nav, mobile sheet, theme toggle
│   ├── Shared.tsx          PageShell, PromptForm, Badge, LoadingState,
│   │                       ErrorState, ResetButton
│   └── theme.tsx           useTheme() + themeInitScript (no-flash SSR)
├── lib/
│   ├── pathforge.functions.ts   3 createServerFn RPC endpoints
│   ├── pathforge.server.ts      JSON schemas + system prompts
│   ├── ai-responses.server.ts   Streaming Responses-API client + AiError
│   └── utils.ts                 cn() classname helper
├── types/pathforge.ts      All result TypeScript interfaces
├── styles.css              Design tokens + glassmorphism utilities
├── router.tsx              createRouter + QueryClient
├── server.ts               SSR entry wrapper with error normalisation
└── routeTree.gen.ts        GENERATED — never edit
public/favicon.svg          Logo mark as favicon
```

---

## 6. Routing

File-based; the string in `createFileRoute("...")` must match the filename.

| File | URL | Purpose |
|---|---|---|
| `__root.tsx` | — | Shell for every page |
| `index.tsx` | `/` | Landing |
| `career.tsx` | `/career` | Feature 01 |
| `idea.tsx` | `/idea` | Feature 02 |
| `project.tsx` | `/project` | Feature 03 |

Navigation uses `<Link to="/career">` from `@tanstack/react-router` with
`activeProps` for the active pill state. There are **no** loaders — all AI work
is user-triggered, so prerendering never calls the gateway.

`src/routeTree.gen.ts` is regenerated by the router plugin; adding a route means
adding a file, nothing else.

---

## 7. Backend / AI layer

### 7.1 `src/lib/pathforge.functions.ts` — the RPC boundary

```ts
const promptSchema = z.object({ prompt: z.string().trim().min(2).max(200) });

export const careerRoadmapFn = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => promptSchema.parse(input))
  .handler(async ({ data }) => generateCareerRoadmap(data.prompt));
```

Three exports: `careerRoadmapFn`, `reverseRoadmapFn` (Idea Breakdown),
`projectBreakdownFn`. Each is a thin wrapper — all logic lives in the
`.server.ts` modules, which keeps the server-fn Vite splitting safe.

Input is capped at 200 characters and trimmed, which bounds prompt cost and
blocks prompt-stuffing through the text field.

### 7.2 `src/lib/pathforge.server.ts` — prompts & schemas

Holds a small schema DSL:

```ts
const obj = (properties) => ({
  type: "object",
  additionalProperties: false,   // required by strict mode
  properties,
  required: Object.keys(properties), // every property required
});
```

Strict-mode contract (enforced by the Responses API):
every property listed in `required`, `additionalProperties: false` on every
object, a single object at the schema root, no `const`, no `default`.

Shared system prompt (`BASE`):

> You are PathForge, an expert career and engineering mentor. You produce
> concise, practical, realistic learning guidance. Never invent fake URLs: only
> link to well-known, real, stable resources… Keep every explanation to 1–2
> sentences. Use difficulty values of exactly "Beginner", "Intermediate", or
> "Advanced".

Per-feature instructions extend `BASE`:

- **Career** — ordered 6–9 steps from fundamentals; 1–3 real beginner resources each.
- **Idea** — 4–6 ordered categories × 2–4 items; 5–7 step learning sequence; total time; overall difficulty.
- **Project** — stacks with reasoning, 2–5 APIs, skill tags, 6–10 execution steps with durations, plus the AI-model decision (below).

### 7.3 `src/lib/ai-responses.server.ts` — the gateway client

```
POST https://ai.gateway.lovable.dev/v1/responses
Headers: Content-Type, Lovable-API-Key, X-Lovable-AIG-SDK: fetch
Body: {
  model: "openai/gpt-5.6-sol",
  stream: true,
  instructions, input,
  reasoning: { effort: "low", summary: "auto" },
  text: { format: { type: "json_schema", name, strict: true, schema } }
}
```

It reads the SSE body manually, accumulating `response.output_text.delta`
events (falling back to the terminal `response.completed` payload), then
`JSON.parse`s the result into a typed generic `T`.

`reasoning.effort` is `"low"` — enough quality for structured guidance, fast
enough for an interactive form.

Errors are normalised into a single `AiError` class with user-safe messages:

| Condition | Message shown |
|---|---|
| Missing key | "AI is not configured." |
| `429` | "Too many requests right now. Please try again shortly." |
| `402` | "AI credits are exhausted. Please add credits to continue." |
| Other non-2xx | "The AI service returned an error (status) …" |
| Empty text | "The AI returned an empty response. Please try again." |
| Unparseable JSON | "The AI returned an unreadable response. Please try again." |

---

## 8. Data contracts

All in `src/types/pathforge.ts`; they mirror the JSON schemas one-to-one.

```ts
interface CareerRoadmap { career: string; roadmap: RoadmapNode[] }
interface RoadmapNode {
  order: number; skill: string; why_important: string;
  estimated_time: string; difficulty: string; resources: Resource[];
}
interface Resource { title: string; url: string }

interface ReverseRoadmap {           // = Idea Breakdown
  product_idea: string; overview: string;
  skills_and_tech: ReverseCategory[]; // { order, category, items[] }
  learning_sequence: string[];
  total_estimated_time: string; overall_difficulty: string;
}
interface ReverseItem { name; why_needed; difficulty; estimated_time }

interface ProjectBreakdown {
  project_name: string; description: string;
  frontend: StackChoice; backend: StackChoice; database: StackChoice;
  apis: { name; purpose }[];
  required_skills: string[];
  execution_plan: { step; title; details; estimated_duration }[];
  total_estimated_duration: string;
  requires_ai: boolean;
  ai_models: AiModelRecommendation[];
}
interface AiModelRecommendation {
  name; provider; use_case; why_this_model; cost_note;
}
```

> Note: the type name `ReverseRoadmap` and the server fn `reverseRoadmapFn`
> kept their original identifiers after the "Idea Breakdown" rename — only
> user-facing copy and the URL changed.

---

## 9. Feature implementation details

All three route components follow the same shape:

```tsx
const generate = useServerFn(careerRoadmapFn);
const mutation = useMutation({
  mutationFn: (prompt: string) =>
    generate({ data: { prompt } }) as Promise<CareerRoadmap>,
});
```

`useServerFn` is required so the RPC call is router-aware. Render is a simple
state machine: idle → `PromptForm`, pending → `LoadingState`, error →
`ErrorState` (with retry of the last prompt), success → results + `ResetButton`.

### 9.1 Career (`/career`)
Vertical timeline of numbered roadmap nodes. Each card is expandable
(`ChevronDown`) revealing "why important" and the resource links (opened with
`target="_blank"`, `ExternalLink` icon). Badges show estimated time and
difficulty. Presets: Data Scientist, AI Engineer, Full Stack Developer, Cyber
Security Engineer, UI/UX Designer, Cloud Engineer, Doctor, Lawyer.

### 9.2 Idea Breakdown (`/idea`)
Overview panel with total-time and overall-difficulty badges, then category
cards (Frontend, Backend, Database, DevOps, ML…) each listing items with
"why needed", difficulty and time, followed by the numbered learning sequence.

### 9.3 Project Breakdown (`/project`)
Description panel, three stack cards (frontend / backend / database) each with
technology chips and reasoning, an APIs & services list, required-skill tags,
and a numbered execution plan with per-step durations and a total.

**Recommended AI models section** — rendered only when `requires_ai === true`
and `ai_models.length > 0`. The model is instructed to set `requires_ai` to
true *only if the project genuinely needs AI/ML*, and then to return 2–4 real,
currently available models with provider, exact use case in this project, why
that model fits, and a short cost/hosting note. Cards are marked with the
`Sparkles` icon. If AI isn't needed, the array is empty and nothing renders.

---

## 10. Design system

Apple-inspired minimalism + glassmorphism. Everything lives in
`src/styles.css`; **no hard-coded colours in components** — only semantic
tokens (`bg-background`, `text-muted-foreground`, `bg-primary`…), so dark mode
works automatically.

### 10.1 Tokens
Defined as **oklch** custom properties in `:root` and `.dark`, exposed to
Tailwind through `@theme inline` (`--color-primary: var(--primary)` → `bg-primary`).
Light = soft off-white; dark = deep charcoal. Radii scale from `--radius`.

### 10.2 Custom utilities

| Class | Effect |
|---|---|
| `.glass-panel` | Semi-transparent surface, `backdrop-filter: blur`, soft shadow, rounded |
| `.glass-hairline` | Ultra-thin light border on top edge for a "cut glass" edge |
| `.glass-lift` | Hover translate + shadow deepening |
| `.premium-border` | Gradient border that reveals on hover |
| `.aurora-bg` | Fixed multi-layer blurred colour blobs behind everything |
| `.grain` | Subtle noise texture overlay for film-grain depth |
| `.shine-text` | Animated gradient sweep across headings |

`.aurora-bg` and `.grain` are mounted once in `__root.tsx` with `aria-hidden`.

### 10.3 Typography
Inter (400/500/600) for body and Inter Tight (600/700) as `font-display` for
headings, loaded via a `<link>` in the root `head()` — never `@import` in CSS
(Tailwind v4's Lightning CSS resolves imports from the filesystem).

### 10.4 Motion
`motion/react` with the easing curve `[0.22, 1, 0.36, 1]`, ~0.5s durations, and
small staggered delays. `AnimatePresence` handles the mobile menu and expanding
cards. Entrances are `opacity + y` only — no bouncy or gratuitous animation.

### 10.5 Shared UI primitives (`Shared.tsx`)
`PageShell` (eyebrow pill + shine heading + subtitle), `PromptForm` (input +
submit + preset chips, 200-char cap, disabled under 2 chars or while loading),
`Badge`, `LoadingState` (spinner + three pulsing skeleton panels),
`ErrorState`, `ResetButton`.

### 10.6 Logo
`Logo.tsx` renders an inline SVG "forged path" mark with a gradient fill; it
rotates slightly on nav hover. The same artwork is `public/favicon.svg`.

---

## 11. Theming

`src/components/pathforge/theme.tsx`:

- `themeInitScript` is a tiny blocking IIFE injected into `<head>` in
  `__root.tsx`. It reads `localStorage["pathforge-theme"]`, falls back to
  `prefers-color-scheme`, and adds `.dark` to `<html>` **before first paint** —
  this is what prevents the flash of wrong theme on SSR.
- `useTheme()` reads the current class after mount (avoiding hydration
  mismatch) and `toggle()` flips the class and persists the choice.
- The toggle button lives in `Navbar.tsx` (Sun/Moon icons).

---

## 12. State, loading & error handling

- **No global state.** Each route owns its `useMutation`; navigating away
  discards the result by design.
- **Loading** — skeleton panels plus a feature-specific label
  ("Forging your roadmap…").
- **Errors** — `ErrorState` shows the `AiError` message and a retry button that
  re-fires the stored `lastPrompt`. Rate-limit (429) and credit (402) failures
  are surfaced verbatim rather than hidden behind a generic message.
- **Boundaries** — `__root.tsx` supplies `notFoundComponent` (styled 404) and
  `errorComponent` (reports via `reportLovableError`, offers invalidate+reset).
- **SSR safety net** — `src/server.ts` wraps the server entry, detects h3's
  swallowed `{"unhandled":true,"message":"HTTPError"}` 500 body, logs the real
  captured error, and returns a readable HTML error page.

---

## 13. SEO & metadata

Every route defines its own `head()` with a unique title, description,
`og:title` and `og:description`. The root sets `charSet`, viewport, `og:type`,
`twitter:card`, the stylesheet and font links, and the favicon. Semantic HTML
with a single `<h1>` per page (rendered by `PageShell`). `public/robots.txt`
allows crawling.

---

## 14. Local development & deployment

```sh
npm i
npm run dev        # vite dev  — http://localhost:8080
npm run build      # production build
npm run build:dev  # development-mode build (prerender check)
npm run lint
npm run format
```

**Environment:** `LOVABLE_API_KEY` is provisioned automatically and is
server-only. Never prefix it with `VITE_`, never pass it through props, loader
data or local storage.

**Runtime constraints:** the server runs in a Cloudflare-style Worker. No
`child_process`, `sharp`, `canvas`, `puppeteer`, `fs.watch`, or any native
addon. Everything must be bundled at build time; do not set `ssr.external`.

**Deploy:** publish from Lovable. Preview and production URLs are listed in the
project settings.

---

## 15. Security & privacy

- No accounts, no cookies for identity, no personal data collected or stored.
- Prompts are sent to the AI gateway for generation only; nothing is persisted
  server-side.
- Input is Zod-validated and length-capped on the server, not just the client.
- The API key lives only in the Worker environment and is read inside handlers.
- AI output is rendered as text; resource links are plain anchors — the model is
  instructed to only reference well-known real domains, but links are still
  third-party and open in a new tab.

---

## 16. Extending the app

**Add a field to an existing feature**
1. Add it to the JSON schema in `pathforge.server.ts` (and to `required`).
2. Add it to the interface in `src/types/pathforge.ts`.
3. Render it in the route component.

**Add a fourth feature** (only if the three-feature constraint is lifted)
1. New schema + prompt in `pathforge.server.ts`.
2. New `createServerFn` export in `pathforge.functions.ts`.
3. New file `src/routes/<name>.tsx` with `head()` and the mutation pattern.
4. Add the link to `links` in `Navbar.tsx` and a card on `index.tsx`.

**Change the model** — edit `MODEL` in `ai-responses.server.ts`. Keep it an
OpenAI Responses-capable id, keep `stream: true`, and keep strict `json_schema`.

**Add persistence** — would require Lovable Cloud (database + RLS); currently
out of scope.

---

## 17. Troubleshooting

| Symptom | Likely cause / fix |
|---|---|
| "AI is not configured." | `LOVABLE_API_KEY` missing from the environment |
| 400 from the gateway naming `additionalProperties` / `required` | A schema in `pathforge.server.ts` broke the strict contract — every property must be in `required`, every object needs `additionalProperties: false` |
| Request hangs then fails after ~2 min | A non-streaming call was introduced; `stream: true` is mandatory |
| "unreadable response" | Model returned prose instead of JSON — check `text.format` is still a strict `json_schema` |
| Blank page / route-tree mismatch | The `createFileRoute("...")` string doesn't match the filename |
| Theme flashes on load | `themeInitScript` was removed from `__root.tsx`'s `<head>` |
| Colours ignore dark mode | A component hard-codes `text-white`/`bg-[#…]` instead of a semantic token |

---

_Last updated: August 2026._