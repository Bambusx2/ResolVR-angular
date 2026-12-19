# Design: ResolVR

The locked system. Every page follows it. The home page (`src/app/pages/home/`) is the reference implementation.

## Colours: three, each with one job
- **Navy** is the ground (about 90% of every screen): `--color-paper`, `--color-paper-2` (raised band or card), `--color-paper-3`, `--color-night`. Text is off-white `--color-ink`, never pure white; secondary `--color-ink-2`, `--color-muted`; the quiet second line of a headline `--color-ink-quiet` (class `.quiet`).
- **Teal** is action only: buttons, links, the "vr" in the wordmark, active states. `--color-accent` (fills), `--color-accent-text` (text).
- **Purple** is the clients' side only: their measured numbers, AI tags on cases, quote marks. `--color-purple`.
- Teal and purple never blend into a gradient. No glow, no glass, no gradient text, no other hues. No light/bone surfaces.

## Type
- **Hanken Grotesk** only (`--font-display`, `--font-body`), weights 400 to 700, tight tracking on headings.
- Headings are **sentence case** and often **two-tone**: first line `--color-ink`, second line in `<span class="quiet">`. Example: `<h2>What we build.<br><span class="quiet">For you, at your hours.</span></h2>`.
- Never Title Case Every Word. Never all caps. No eyebrow labels above headings.
- Client names in testimonials use the signature face `--font-signature`.

## Shared classes (src/styles.css)
`.container`, `.section`, `.section--s`, `.section--tint` (one step lighter navy band), `.head`, `.head--split`, `.page-hero`, `.lead`, `.muted`, `.quiet`, `.btn` (solid teal pill, words only, no icon inside), `.btn--quiet` (outline pill), `.link`, `.actions`, `.card` (flat navy-2, hairline edge, 16px radius), `.rows`, `.steps`, `.stats`, `.tags`/`.tag`/`.tag--ai`, `.quote`, `.frame`, `.fill`, `.grid-2`, `.grid-3`, `.marquee`.

## Motion
- The neural field behind inner-page heroes and the logo network on home (canvas, teal and purple only).
- One scroll reveal and count-up figures (fx.service). Slow marquees. Nothing else moves.

## Rules every page keeps
- **One idea per section, few words.** Cut repetition; merge sections that say the same thing. Never delete a fact, client, quote, metric or `.fill` slot; move or merge it instead.
- **One close per page:** the footer's "Have something to build?" is the close. No extra "Ready to transform/scale/not sure?" CTA section above it.
- **No icon tiles** (an icon in a box above a heading) and no grids of same-size icon cards. Use `.rows` (title left, line right) or plain lists.
- **No arrows inside buttons.**
- **No stock imagery of holograms, glowing hands, floating icons or "AI" visuals.** Use real case screenshots from `src/assets/projects/` or no image.
- Never invent a client, quote, metric, price or logo. A missing fact is a `<span class="fill">` naming what belongs there. Never write "AI-driven development".
- No colour literal or font-family outside `src/tokens.css`. Internal links use `routerLink`.
