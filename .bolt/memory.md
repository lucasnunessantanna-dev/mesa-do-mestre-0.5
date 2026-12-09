# Project memory

## Product intent & audience

- **Mesa do Mestre** — tabletop RPG companion app (session/campaign management for players and game masters), fantasy/dark fantasy themed.
- Source: "Mesa-do-Mestre-Beta-0.5.zip", a Lovable-exported TanStack Start app, now at project root (Vite React).
- Flows: home screen with role choice (Jogador/Mestre), master campaign creation, campaign room with room code + player list, game table/session screen with dice, map locations, and GM notices. Guest entry flow also exists.
- Data model (Supabase, applied via 7 migrations): personagens (clã sorteado + atributos), campanhas (código de sala de 4 dígitos, status, posição no mapa), jogadores da mesa (história do personagem), rolagens de dados, anotações do mestre, itens da campanha, sessões de convidado.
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
- Project is now connected to Bolt's Supabase; credentials present in the build (previously missing, which caused dead buttons/SSR runtime crash — resolved).
- Security model enforced at DB level via RLS: users see only their own characters and tables they join; master-only actions (move group, change HP/mana, grant items, edit scene) validated in the database, not just the UI.
- Migration workflow: check Supabase state first, apply migrations in order with required summaries, then verify security and rebuild to confirm credentials reach the browser bundle.

## Open questions & assumptions

- No visual verification possible in this environment; user must review screens and may request adjustments to colors, spacing, or specific details.
- Assumed the existing dark fantasy palette should be refined, not replaced.
- Feature scope beyond setup not yet discussed (e.g. new screens, auth flows beyond role choice/guest).
- DB was applied to an empty Supabase project; data seeding and user onboarding behavior in production remain untested with real users.