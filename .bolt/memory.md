# Project memory

## Product intent & audience

- **Mesa do Mestre** — tabletop RPG companion app (session/campaign management for players and game masters), fantasy/dark fantasy themed.
- Source: "Mesa-do-Mestre-Beta-0.5.zip", a Lovable-exported TanStack Start app, now at project root.
- Flows include: home screen with role choice (Jogador/Mestre), master campaign creation, campaign room with room code + player list, and a game table/session screen with dice, map locations, and GM notices.
- Users write in Portuguese (pt-BR); UI copy is Portuguese.

## Brand personality & voice

- Dark fantasy RPG atmosphere: evocative, immersive, "mestre da mesa" tone. UI copy in Portuguese matches the theme.

## Visual design & UX direction

- Design system via global CSS with a dark theme: warm golden primary accent (lightened for legibility), dark backgrounds with soft golden glow at top and vignette at bottom for depth.
- Panels/cards: softer borders, larger corner radii, deeper shadows; framed treatment for room code display.
- Cascading entrance animation for cards (staggered fade-in); subtle luminous indicator for active role.
- Empty player slots shown as understated dashed-outline cards.
- Game table layout: top-aligned columns, standardized side card classes, dice buttons in an organized grid, map location menu in two columns.
- Refined header, footer, and mobile bottom tab bar sharing the same style.
- Avoid Tailwind `!important` utility conflicts (e.g. `!border-x-0` on rounded panels caused visual clashes).

## Decisions, constraints & rationale

- Dependency installs require `--legacy-peer-deps`.
- Verification gate: build plus test suite (39 tests) must pass after changes; both currently green.
- Role choice is a core UX anchor (Jogador vs Mestre split drives navigation).
- **Blocked on credentials:** the app depends on Supabase credentials (DB + auth) that were not included in the Lovable export; the browser bundle fails at runtime and all buttons are dead (SSR renders the UI but JS crashes on missing config). Fix: user must connect the project to Bolt's Supabase via the integrations panel. Alternative offered: adapt to a serverless/offline mode (localStorage only), not yet chosen.
- App has a visible config-error message when credentials are absent.

## Open questions & assumptions

- No visual verification possible in this environment; user must review screens and may request adjustments to colors, spacing, or specific details.
- Assumed the existing dark fantasy palette should be refined, not replaced.
- Whether the user will connect Supabase or prefer the offline/localStorage mode is unresolved.
- Feature scope beyond visual polish not yet discussed (e.g. new screens, auth flows beyond role choice).