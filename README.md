# PathForge: Your AI Learning Compass

Build a modern AI-powered web application called "PathForge".

Tagline:

"Choose your destination. We'll build your path."

GOAL:

A focused, premium-feeling app that helps students and learners answer:

- "What should I learn for a specific career?"

- "What skills do I need to build a product like X?"

- "How do I technically build a specific project?"

The app must have ONLY three core features and nothing else. No authentication, no user accounts, no dashboards, no analytics, no notifications.

TECH STACK:

- Frontend: React + TypeScript

- Styling: Tailwind CSS with custom CSS for glassmorphism

- Animations: Framer Motion (or similar) for smooth transitions

- Backend: Serverless functions (or simple API routes) calling an LLM API

- Database: None required (no persistence needed)

- Deployment-ready structure (e.g., Vercel/Netlify friendly)

DESIGN SYSTEM:

- Apple-inspired minimal design

- Glassmorphism:

  - Semi-transparent cards with background blur

  - Soft shadows and subtle borders

- Typography:

  - Clean sans-serif (Inter or system fonts)

  - Clear hierarchy: large headings, readable body text

- Colors:

  - Light mode: soft off-white background, subtle gradients, dark text

  - Dark mode: deep charcoal background, soft glowing gradients, light text

- Components:

  - Rounded cards (radius ~16–20px)

  - Smooth hover effects (slight lift + shadow increase)

  - Subtle entrance animations for cards and sections

- Layout:

  - Responsive (mobile-first)

  - Max content width ~1100px centered

- Theme toggle:

  - Persistent dark/light mode (can use localStorage)

HOMEPAGE:

- Hero section with:

  - App name "PathForge"

  - Tagline: "Choose your destination. We'll build your path."

  - Short subtext: "AI-generated roadmaps for careers, products, and projects."

- Three large feature cards (clickable or scroll-to sections):

  1. AI Career Roadmap

  2. Reverse Roadmap (From Product to Skills)

  3. AI Project Breakdown

- No login, no signup, no extra marketing sections.

--------------------------------------------------

FEATURE 1 — AI Career Roadmap

USER FLOW:

1. User lands on "/career" route or clicks "AI Career Roadmap" from homepage.

2. User either:

   - Types a career (free text), OR

   - Selects from preset examples:

     - Data Scientist

     - AI Engineer

     - Full Stack Developer

     - Cyber Security Engineer

     - UI/UX Designer

     - Cloud Engineer

     - Doctor

     - Lawyer

3. On submit, call LLM to generate a structured learning roadmap.

AI OUTPUT FORMAT (JSON-like structure expected):

{

  "career": "Data Scientist",

  "roadmap": [

    {

      "order": 1,

      "skill": "Python",

      "why_important": "Core language for data manipulation, scripting, and ML.",

      "estimated_time": "4–6 weeks",

      "difficulty": "Beginner",

      "resources": [

        { "title": "Python for Everybody", "url": "https://www.coursera.org/specializations/python" },

        { "title": "Automate the Boring Stuff", "url": "https://automatetheboringstuff.com/" }

      ]

    },

    {

      "order": 2,

      "skill": "SQL",

      "why_important": "Essential for querying databases and data extraction.",

      "estimated_time": "2–3 weeks",

      "difficulty": "Beginner",

      "resources": [

        { "title": "SQL for Data Science", "url": "https://www.coursera.org/learn/sql-for-data-science" }

      ]

    }

    // ... more nodes

  ]

}

UI REQUIREMENTS:

- Display roadmap as an **interactive vertical flow**:

  - Each node is a rounded glass card.

  - Cards connected by a subtle vertical line.

  - Each card shows:

    - Skill name (title)

    - Why it is important (short paragraph)

    - Estimated time + Difficulty (badges)

    - Expandable section with beginner resources (links as styled buttons)

- Include a small loading state (e.g., skeleton cards or progress bar).

- Add a "Generate New Roadmap" button to reset and try another career.

--------------------------------------------------

FEATURE 2 — Reverse Roadmap (From Product Idea to Skills)

USER FLOW:

1. User goes to "/reverse" route or clicks "Reverse Roadmap".

2. User types a product ambition, e.g.:

   - "I want to build Netflix."

   - "I want to build Spotify."

   - "I want to build ChatGPT."

   - "I want to build Instagram."

3. On submit, call LLM to infer required skills and technologies.

AI OUTPUT FORMAT:

{

  "product_idea": "Build Netflix",

  "overview": "Short 2–3 sentence description of what building this product entails.",

  "skills_and_tech": [

    {

      "order": 1,

      "category": "Frontend",

      "items": [

        {

          "name": "React",

          "why_needed": "For building a dynamic, component-based UI.",

          "difficulty": "Intermediate",

          "estimated_time": "3–4 weeks"

        },

        {

          "name": "TypeScript",

          "why_needed": "Type safety for large-scale frontend code.",

          "difficulty": "Intermediate",

          "estimated_time": "1–2 weeks"

        }

      ]

    },

    {

      "order": 2,

      "category": "Backend",

      "items": [

        {

          "name": "Node.js + Express",

          "why_needed": "To implement REST APIs for streaming, user data, etc.",

          "difficulty": "Intermediate",

          "estimated_time": "3–4 weeks"

        }

      ]

    }

    // ... more categories like Database, DevOps, ML, etc.

  ],

  "learning_sequence": [

    "Step 1: Learn frontend basics (HTML, CSS, JS).",

    "Step 2: Learn React and build simple UIs.",

    "Step 3: Learn backend with Node.js.",

    "Step 4: Integrate database and APIs.",

    "Step 5: Add advanced features (recommendations, streaming, etc.)."

  ],

  "total_estimated_time": "9–12 months (part-time)",

  "overall_difficulty": "Intermediate to Advanced"

}

UI REQUIREMENTS:

- Display as an **interactive roadmap** similar to Feature 1 but grouped by category.

- Each category is a section with:

  - Category title (e.g., "Frontend", "Backend", "Database")

  - List of skill cards inside that category

- Show:

  - Learning sequence as a numbered timeline

  - Total estimated time and overall difficulty as summary cards

- Include a loading state and a "Try Another Product" button.

--------------------------------------------------

FEATURE 3 — AI Project Breakdown

USER FLOW:

1. User goes to "/project" route or clicks "AI Project Breakdown".

2. User enters a specific project idea, e.g.:

   - "Hospital Management System"

   - "Portfolio Website"

   - "AI Resume Analyzer"

   - "Expense Tracker"

3. On submit, call LLM to generate a technical breakdown.

AI OUTPUT FORMAT:

{

  "project_name": "AI Resume Analyzer",

  "description": "2–3 sentence description of the project.",

  "frontend": {

    "suggested_technologies": ["React", "Tailwind CSS"],

    "reasoning": "Why these choices make sense for this project."

  },

  "backend": {

    "suggested_technologies": ["FastAPI", "Python"],

    "reasoning": "Short reasoning."

  },

  "database": {

    "suggested_technologies": ["PostgreSQL"],

    "reasoning": "Short reasoning."

  },

  "apis": [

    {

      "name": "Resume Parsing API",

      "purpose": "Extract text and metadata from resume files."

    },

    {

      "name": "LLM API",

      "purpose": "Analyze resume content and generate feedback."

    }

  ],

  "required_skills": [

    "Python",

    "REST APIs",

    "Basic ML concepts",

    "Frontend development"

  ],

  "execution_plan": [

    {

      "step": 1,

      "title": "Define requirements and UI mockups",

      "details": "List core features and sketch UI.",

      "estimated_duration": "2–3 days"

    },

    {

      "step": 2,

      "title": "Set up frontend project",

      "details": "Initialize React + Tailwind, create basic pages.",

      "estimated_duration": "2–3 days"

    }

    // ... more steps

  ],

  "total_estimated_duration": "4–6 weeks (part-time)"

}

UI REQUIREMENTS:

- Display result as **beautiful expandable cards** connected with smooth lines:

  - Top section: Project name + description

  - Next row: Frontend / Backend / Database cards side by side

  - Next: APIs as a list or small cards

  - Next: Required skills as tags

  - Final: Execution plan as a vertical timeline with steps

- Each section should be collapsible/expandable.

- Include a loading state and a "Break Down Another Project" button.

--------------------------------------------------

GLOBAL BEHAVIOR

- No authentication, no user data storage.

- All AI-generated content is ephemeral (not saved to DB).

- Error handling:

  - If AI call fails, show a friendly error message and a "Try Again" button.

- Loading states:

  - Use skeleton cards or subtle animated placeholders.

- Navigation:

  - Top navbar with:

    - Logo / "PathForge"

    - Links: Career, Reverse, Project

    - Theme toggle (sun/moon icon)

  - Mobile: hamburger menu with same links.

--------------------------------------------------

ACCEPTANCE CRITERIA

The generated app should satisfy:

1. Visually:

   - Looks premium, minimal, and Apple-like.

   - Glassmorphic cards with blur and soft shadows.

   - Dark and light modes both look polished.

   - Smooth animations on hover and route transitions.

2. Functionally:

   - All three features work end-to-end:

     - Input → AI → Structured roadmap/breakdown → Beautiful UI.

   - Loading and error states are implemented.

   - Responsive on mobile and desktop.

3. Scope:

   - No extra features beyond:

     - Homepage

     - Career Roadmap

     - Reverse Roadmap

     - Project Breakdown

   - No auth, no profiles, no saved history, no dashboards.

Focus on:

- Clean architecture (clear components, routes, and API calls).

- High-quality UI.

- Clear, structured AI output that the frontend can render reliably.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://project-guide-forge.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/1f116ca9-e11f-4a94-b140-bfe7a740a681).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
