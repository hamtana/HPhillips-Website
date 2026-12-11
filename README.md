# HPhillips Website

A personal portfolio website that presents Hamish Phillips’ work, capabilities, and contact details in a clean, modern, interactive format.

## Portfolio Overview (Client-Facing)

This website is designed to:

- Showcase selected projects and practical outcomes
- Communicate technical capability in a clear, approachable way
- Reflect a distinct visual identity (clean, ocean-inspired, modern)
- Make it easy for potential clients/employers to understand experience and get in touch

### What visitors can expect

- A polished, responsive experience across devices
- Clear project storytelling focused on value and results
- Lightweight interactions and motion to improve engagement without distraction
- Consistent visual language, typography, and spacing across pages

### Design direction

The site uses a custom design system with:

- A curated colour palette driven by reusable CSS variables
- A strong but readable typographic pairing (`Orbitron` for display, `Space Grotesk` for body/UI)
- Consistent spacing rhythm for clarity and visual balance
- Dark mode support through token-based theming

---

## Developer Guide (Technical)

This section is for developers maintaining or extending the project.

## Tech stack

- TanStack Start
- TanStack Router (file-based routing)
- React
- Tailwind CSS
- shadcn/ui
- Nitro (production server output)

## Getting started

Install dependencies and run development mode:

```bash
pnpm install
pnpm dev
```

If you prefer npm:

```bash
npm install
npm run dev
```

## Build for production

```bash
pnpm build
```

Or with npm:

```bash
npm run build
```

## Run production build locally

```bash
node dist/server/index.mjs
```

## Styling

Global styles and design tokens live in `src/styles.css`.

Key styling rules:

- Reuse existing CSS variables (tokens) for colours and theming
- Avoid hard-coded colour literals where matching tokens exist
- Follow established spacing scale and Tailwind utility patterns
- Preserve dark mode support by defining token changes in both `:root` and `.dark` where needed

## shadcn/ui components

Use the latest shadcn CLI when adding components:

```bash
pnpm dlx shadcn@latest add button
```

## Routing

Routes are file-based and live in:

- `src/routes`

The root layout is in:

- `src/routes/__root.tsx`

## Deployment

The build output is a self-contained Node server via Nitro.

Typical deployment flow:

1. Build the project (`pnpm build`)
2. Deploy output from `dist/`
3. Run `node dist/server/index.mjs` on your host

This can be deployed to most Node-compatible platforms.

## Notes

- Remove scaffold/demo files only when no longer needed
- Keep documentation and styling guidance in sync with `.github/copilot-instructions.md`
- Prioritize accessibility, performance, and maintainable component structure

## Learn more

- TanStack: https://tanstack.com
- TanStack Start: https://tanstack.com/start
- Tailwind CSS: https://tailwindcss.com/
- shadcn/ui: https://ui.shadcn.com/
