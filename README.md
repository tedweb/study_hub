# Study Hub

A modular, static **Astro** platform for organizing and studying school subjects—math, test prep, sciences, humanities, and more—with build-time LaTeX math rendering (KaTeX), interactive quizzes, practice worksheets, and data-driven test diagnostics.

## Tech Stack

- **[Astro 5](https://astro.build/)** (`output: 'static'`) with typed Content Collections
- **MDX** (`@astrojs/mdx`) for rich study guides and study plans
- **KaTeX** (`remark-math`, `rehype-katex`, and `katex` via `src/utils/math.ts`) for build-time math typesetting
- **Cloudflare Pages** deployment (`wrangler.toml` pointing to `dist/`)

## Local Development

```bash
npm install          # Install dependencies
npm run dev          # Start local dev server
npm run check        # Run Astro & TypeScript checks
npm run build        # Build static site into dist/
npm run preview      # Preview built dist/ locally
```

## Project Structure

```text
src/
├── config/site.ts               # Global site title, tagline, and description
├── content.config.ts            # Typed Astro Content Collection schemas
├── content/
│   ├── subjects/*.json          # Subject cards shown on the home page
│   ├── guides/<subject>/*.mdx   # Topic study guides (MDX + LaTeX)
│   ├── worksheets/<subject>/*.json  # Practice worksheets with collapsible solutions
│   ├── quizzes/<subject>/*.json     # Interactive multiple-choice quizzes
│   ├── tests/<subject>/*.json       # Practice test results + rationales
│   └── study-plans/<subject>/*.mdx  # Personalized study plans linked to tests
├── components/                  # Reusable UI blocks (InteractiveQuiz, WorksheetViewer, etc.)
├── layouts/BaseLayout.astro     # Shared page shell, breadcrumbs, KaTeX CSS
├── pages/                       # Dynamic Astro routes
├── styles/global.css            # Design tokens, responsive grids, print styles
└── utils/math.ts                # Build-time KaTeX helper & slug utilities
public/
├── _redirects                   # Cloudflare Pages redirects
├── images/                      # Quiz diagrams & subject visuals
└── raw/                         # Optional archived raw HTML test sources
```

---

## Authoring Guide: Adding New Study Materials

### 1. Add a Subject

Create `src/content/subjects/<subject-slug>.json`:

```json
{
  "title": "Calculus AB",
  "badge": "AP Calc",
  "category": "Mathematics",
  "description": "Limits, derivatives, integrals, and AP free-response practice.",
  "accentColor": "#0f766e",
  "order": 3
}
```

The home page (`/`) automatically creates a subject tile, category filter chip, and `/subjects/<subject-slug>/` dashboard.

### 2. Add a Study Guide (MDX + LaTeX)

Create `src/content/guides/<subject-slug>/<topic-slug>.mdx`:

```mdx
---
subject: "calculus-ab"
title: "Limits & Continuity"
subtitle: "Evaluating limits algebraically · squeeze theorem · types of discontinuities"
priority: 1
relatedWorksheet: "limits"
videos:
  - source: "Khan Academy"
    title: "Introduction to limits"
    subtitle: "Graphical and numerical intuition"
    url: "https://www.youtube.com/results?search_query=khan+academy+introduction+to+limits"
---

import ConceptBlock from '../../../components/ConceptBlock.astro';
import WorkedExample from '../../../components/WorkedExample.astro';
import Callout from '../../../components/Callout.astro';

## Core concepts

<ConceptBlock title="Definition of Continuity" formula="$\lim_{x \to c} f(x) = f(c)$">
  <ul>
    <li>$f(c)$ is defined, $\lim_{x \to c} f(x)$ exists, and the two values are equal.</li>
  </ul>
</ConceptBlock>

<WorkedExample title="Worked example — factoring a removable discontinuity">
  <div class="step"><b>Problem.</b> Evaluate $\lim_{x \to 3} \frac{x^2 - 9}{x - 3}$.</div>
  <div class="step">Factor: $\frac{(x - 3)(x + 3)}{x - 3} = x + 3$ for $x \neq 3$.</div>
  <div class="step">Substitute $x = 3$: $3 + 3 = 6$.</div>
</WorkedExample>

<Callout variant="trap" label="Watch out:">
  Always check for $\frac{0}{0}$ indeterminate form before concluding a limit does not exist.
</Callout>
```

- Inline math uses `$...$` (e.g., `$x^2 + 1$`).
- Display math uses `$$...$$`.
- Escape literal currency dollar signs as `\$` (e.g., `\$600`) in JSON-backed worksheets and quizzes.

### 3. Add a Practice Worksheet

Create `src/content/worksheets/<subject-slug>/<worksheet-slug>.json` matching the `worksheets` schema in `src/content.config.ts`. Set `"relatedGuide": "<topic-slug>"` (and `"relatedWorksheet": "<worksheet-slug>"` in the guide) to pair them together automatically.

### 4. Add an Interactive Quiz

Create `src/content/quizzes/<subject-slug>/<quiz-slug>.json`:

- Place any graph or diagram images in `public/images/quizzes/<subject-slug>/<quiz-slug>/` and reference them via `"/images/quizzes/..."`.
- Options shuffle on every page load by default (`"shuffleByDefault": true`). Set `"noShuffle": true` on individual questions whose choices refer to labeled figures (e.g., `"Graph A"`, `"Graph B"`).

### 5. Add a Practice Test & Study Plan

1. Create `src/content/tests/<subject-slug>/<test-slug>.json` with `sections`, `questions`, and optional `studyPlanSlug`.
2. Optionally create `src/content/study-plans/<subject-slug>/<study-plan-slug>.mdx`.
3. Astro automatically generates the test overview, full missed-question summary report (`/summary/`), and study plan (`/study-plan/`) pages.
