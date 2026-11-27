# UI Resource Decisions — Alloca signed-in app redesign

**Date:** 2026-11-28 · **Scope:** signed-in workspace (`/dashboard`, `/expenses`, `/savings`, `/reports`, `/categories`, `/profile`), shared tokens/base classes, dark theme.
**Budget:** ₱0. **No paid resources, Pro tiers, trials, credits or billing were used.** No new dependencies were added.

## 14-site screening

These sites were **not visited this session** (no browsing was performed). Each is marked accordingly instead of inventing observations. Nothing from them was copied or installed.

| Site | Status |
| --- | --- |
| 21st.dev | Unverified — not screened this session |
| Designeer | Unverified — not screened this session |
| React Bits | Unverified — not screened this session |
| Magic UI | Unverified — not screened this session |
| Uiverse | Unverified — not screened this session |
| Hairline UI | Unverified — not screened this session |
| Jiro | Unverified — not screened this session |
| Design Spells | Unverified — not screened this session |
| Refero Styles | Unverified — not screened this session |
| Mobbin | Unverified — not screened this session |
| mesh3d.gallery | Unverified — not screened this session (3D not needed for a budgeting dashboard) |
| CollectUI | Unverified — not screened this session |
| ThreeUI | Unverified — not screened this session (3D not needed) |
| Awwwards | Unverified — not screened this session |

## Chosen foundation

**Existing project primitives only:** shadcn/Radix components already in `components/ui`, Tailwind v4, Recharts, lucide-react, and hand-written CSS in `styles/*.css`. Per RESOURCES.md this "no-new-library" option was compared against adding Magic UI / React Bits / Motion and won: it covers every need (sidebar, dialogs, toggle group, charts) with zero bundle cost and no licensing questions. Motion is CSS-only and disabled under `prefers-reduced-motion`.

Design guidance came from the local `ui-ux-pro-max` skill (accessibility, touch, layout, chart rules) and the `dataviz` skill (form choice, palette validation with its `validate_palette.js`, tooltip/legend rules).

## Direction

Fresh, friendly, confident student fintech built on the logo:
- **Palette:** forest/green primary, mint swoosh, yellow/blue/coral allocation wedges used as category/stat accents. Light tokens in `app/globals.css`; dark tokens (deep forest-charcoal surfaces, mint primary, chart wedges re-stepped for a dark surface and validated for CVD separation and ≥3:1 contrast) in `styles/theme.css`. Text pairs are AA, guarded by `tests/theme.test.mjs`.
- **Type:** Plus Jakarta Sans; heavy weights for money, tabular figures for every amount.
- **Signature moment:** forest→green hero balance card with a small wedge-donut corner motif and a faint mint swoosh echoing the logo (also reused on the savings banner, sidebar tip and tour icon).
- **Shell:** collapsible icon rail (logo mark only, centred 44px nav targets, active bar indicator, tooltips), sticky blurred topbar with an obvious sidebar toggle, compact sync-status pill (synced / syncing spinner / amber offline·pending / red "Review sync").
- **Charts:** segmented 1W/1M/1Y control; gradient spend bars with a summary row (spent, received, busiest day) and a custom tooltip; donut with corner-rounded segments and a legend showing amount + share so identity is never colour-alone. Received money is summarised instead of plotted so one allowance day doesn't flatten daily spending (single y-axis).
- **Responsive:** down to 360px; low-priority table columns fold into the row subtitle under 640px.
