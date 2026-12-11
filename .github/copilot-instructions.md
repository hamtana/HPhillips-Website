# Copilot Instructions: Design System Rules

Follow these rules for all UI work in this repository.

## 0) Design direction

Phillips Music and Tech sits between a **recording studio** and an **engineer's terminal**.

- Feel: calm, precise, professional. Dark-first, logo cyan-blue accent, restrained.
- Think: rack-mounted gear, console meters, status LEDs, monospace labels, hairline borders.
- Avoid: gradients everywhere, glassmorphism blur stacks, neon sci-fi styling, stock "tech startup" looks, decorative clutter.
- One accent colour (logo cyan-blue). Green is only for "signal OK" states. Red is only for errors/destructive.

## 1) Colour palette (source of truth)

Use the CSS variables defined in `src/styles.css` as the only approved palette.

### Brand / atmospheric tokens

- `--ink`, `--ink-soft`: text colours
- `--brand-blue`, `--brand-blue-glow`: logo cyan-blue accent (`--brand-blue-glow` is decorative only, never for body text)
- `--signal`: status green. `--clip`: error red
- `--paper`, `--panel`: base and raised surfaces
- `--surface`, `--surface-strong`, `--line`, `--inset-glint`
- `--kicker`, `--bg-base`, `--header-bg`
- `--chip-bg`, `--chip-line`, `--link-bg-hover`
- `--hero-a`, `--hero-b`, `--meter-off`

### Semantic / shadcn-compatible tokens

- `--background`, `--foreground`
- `--card`, `--card-foreground`
- `--popover`, `--popover-foreground`
- `--primary`, `--primary-foreground`
- `--secondary`, `--secondary-foreground`
- `--muted`, `--muted-foreground`
- `--accent`, `--accent-foreground`
- `--destructive`, `--destructive-foreground`
- `--border`, `--input`, `--ring`
- `--chart-1` … `--chart-5`
- `--sidebar*` tokens

### Legacy tokens (migrate away)

The old ocean tokens (`--sea-ink`, `--sea-ink-soft`, `--lagoon`, `--lagoon-deep`, `--palm`, `--sand`, `--foam`) are **deprecated**. When touching a file that uses them, replace them:

| Old                         | New                   |
| --------------------------- | --------------------- |
| `--sea-ink`                 | `--ink`               |
| `--sea-ink-soft`            | `--ink-soft`          |
| `--lagoon`, `--lagoon-deep` | `--brand-blue`        |
| `--palm`                    | `--signal`            |
| `--sand`, `--foam`          | `--paper` / `--panel` |

Do not use deprecated tokens in new code.

### Dark mode

The site is dark-first. Always support `.dark` overrides by using existing variables, not one-off values. Every change must be checked in both themes.

## 2) Fonts

- Sans (body and headings): `var(--font-sans)` → Space Grotesk
- Mono (kickers, labels, nav, metadata, code, numeric readouts): `var(--font-mono)` → JetBrains Mono
- Orbitron is **retired**. Do not use it.

Rules:

- Headings: Space Grotesk, bold, tight tracking (use `.display-title`).
- Small uppercase labels and section kickers use `.kicker` (mono, wide tracking), e.g. `// 01 software`.
- Do not introduce other font families unless explicitly requested.

## 3) Spacing rules

Use a consistent spacing scale based on rem/Tailwind spacing steps.

Preferred increments: `0.25rem`, `0.5rem`, `0.75rem`, `1rem`, `1.5rem`, `2rem`, `3rem` (plus `4rem`/`6rem` for large section rhythm only).

Rules:

- Prefer Tailwind spacing utilities over custom one-off spacing values.
- Keep gutters and section rhythm consistent with existing patterns (`calc(100% - 2rem)`, `clamp(...)`).
- Avoid arbitrary pixel values unless needed for a specific visual effect.
- Use a strict grid. Align things. Studio gear is orderly.

## 4) Strict rule: never hard-code colours

**Do not hard-code colour literals** (`#hex`, `rgb()`, `rgba()`, `oklch()`, named colours) in component/page styles when a token exists.

- Reuse tokens via `var(--token-name)`.
- If a new reusable colour is needed, add it to `:root` **and** `.dark` first, then consume it via `var(...)`.
- Prefer semantic tokens (`--primary`, `--foreground`, etc.) for app UI; use brand tokens only when semantically appropriate.
- Exception: a temporary literal is acceptable only if the same change adds the token mapping in `src/styles.css`.

## 5) Visual language (studio motifs)

Use these sparingly. One or two per section is plenty.

- **Panels:** cards use `.panel` (hairline border, small radius, subtle inset glint). No heavy drop shadows or backdrop blur.
- **Level-meter divider:** `.meter-divider` for section breaks and hero accents. Set `--level` to vary the lit portion.
- **LED dot:** `.led` for status indicators (e.g. "Available for projects").
- **Mono kickers:** every major section starts with a `.kicker` label.
- **Waveform / signal-flow graphics:** inline SVG using `currentColor` or tokens only.
- **Code-flavoured details:** brackets, slashes, and `//` comments in labels are welcome in moderation. Don't turn body copy into a fake terminal.
- **Software x Sound:** where relevant, show the two sides together (e.g. a project card beside a sound/production card).

## 6) Motion and accessibility

- Motion is subtle and functional: short fades, small translate on hover, meter animations on load at most.
- Always honour `prefers-reduced-motion`.
- Text contrast must meet WCAG AA in both themes. `--brand-blue-glow` must not be used for text on light backgrounds.
- Focus states must be clearly visible (use `--ring`). Never remove outlines without a replacement.
- Interactive targets at least 44px on touch.
- Semantic HTML first (`nav`, `main`, `section`, headings in order).

## 7) Allowed vs disallowed examples

Allowed:

```css
.card {
  background: var(--surface);
  color: var(--foreground);
  border: 1px solid var(--line);
}
```

```tsx
<p className="kicker">// 01 software</p>
<div className="px-4 py-6 gap-2 md:px-8" />
```

Disallowed:

```css
.card {
  background: #16191c;
  color: #e8e6e1;
  border-color: rgba(232, 230, 225, 0.1);
}

h1 {
  font-family: "Orbitron", sans-serif;
}
```

```tsx
<div className="px-[13px] py-[22px] gap-[7px]" />
```

## 8) PR checklist (must pass before merge)

- [ ] No new hard-coded colour literals where a token exists.
- [ ] New reusable colours added as tokens in both `:root` and `.dark`.
- [ ] Semantic tokens preferred for UI states.
- [ ] No deprecated ocean tokens in new or touched code.
- [ ] Spacing follows the approved scale.
- [ ] Typography uses Space Grotesk and JetBrains Mono only.
- [ ] Verified in light and dark mode, at mobile, tablet, and desktop widths.
- [ ] Contrast checked (AA) and focus states visible.
- [ ] `prefers-reduced-motion` respected for any new animation.
- [ ] Studio motifs used sparingly (not on every element).

## 9) General implementation guidance

- Extend existing tokens/utilities rather than adding disconnected styles.
- Keep the stack idiomatic: TanStack Router/Start, Tailwind, shadcn-compatible components.
- Prefer small, reviewable changes: one page or component per task.
