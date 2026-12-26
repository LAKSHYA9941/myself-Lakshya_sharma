# Lakshya Sharma | Portfolio

Personal portfolio of Lakshya Sharma, an AI Full Stack Engineer in Delhi. The site is built as a black-and-white printed technical journal: serif display type, mono labels, hairline rules and a static grain.

## Pages

- `/` hero with a live IST clock, an illustrative terminal loop, the proof strip (77.5% eval accuracy, 100% valid SQL, 57 API endpoints, 31 screens), the work index, about, stack and contact.
- `/work/text-to-sql` full case study: lazy demo iframe, eval chart, decisions and a monoline architecture diagram.
- `/work/agent-olley`, `/work/at-facility`, `/work/git-review` case studies from the same template.
- `/about`, `/projects`, `/contacts`, `/techstack` and `/skills` redirect to the home sections.
- A monochrome 404 page.

## Stack

Next.js 16 (App Router), React 19, Tailwind CSS v4, Framer Motion, GSAP and Lenis. JavaScript, not TypeScript. `DESIGN.md` holds the tokens, type scale, spacing and motion rules.

## Content

- `src/app/data/site.js` holds name, role, email, links and availability.
- `src/app/data/projects.js` holds project facts, case-study copy and the eval bucket counts.
- `src/app/components/`, `src/app/pages/` and `src/app/work/` hold the UI.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run build
npm run lint
```

## Project images

`public/projects/text-to-sql-demo.webp` is the demo screenshot used for the Text-to-SQL Agent. Agent Olley, At Facility and git-review show a marked "Screenshot needed" placeholder until their images are added.
