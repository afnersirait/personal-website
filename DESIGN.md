# Design

Direction for this site, in the format the anti-slop rules read. This replaces the
palette and component notes in `guideline/DESIGN_SYSTEM.md`.

**Design read:** a personal portfolio for hiring managers and engineers, in the
visual language of electrical panels and single-line diagrams.
**Dial:** ENERGY 2 / RHYTHM 3 / MOTION 2

## Idea

Afner trained as an electrical engineer (control and instrumentation) and has
moved between infrastructure and data roles. The site draws that as bars on a time
scale, one color per track. The track bar is the one recurring motif: hero, About,
Resume and Portfolio all use it.

## Decisions

| Decision | Reason |
| --- | --- |
| Orange means infrastructure and DevOps, blue means data | Color carries information. It is never used for buttons, links or decoration. The pair also stays distinct for color-blind visitors. |
| Panel grey (light) and cabinet green-black (dark) | The light grey of electrical cabinets, so neither theme is plain white or plain black. |
| Buttons are ink on background | Leaves orange and blue free to mean the tracks. |
| Barlow and Barlow Condensed | Drawn from road signs and equipment plates; the condensed cut fits long job titles on a phone. |
| 11px bars, 3px corners, no shadows | Bars read as conductors. Only the open chat window and the "Message sent" notice cast a shadow, because they sit above the page. |
| Four projects first, seven in a short list | Eleven equal entries hid the strongest ones. The four match the DevSecOps, infrastructure and data engineering work. No stock photos; there are no real screenshots yet. |
| No percentages on skills or languages | "90%" has no scale behind it. The proficiency wording stays. |
| Contact section flips the theme | It is the one thing the page asks a visitor to do. |
| The career timeline has one row per role, grouped by employer | An earlier version put all roles on two shared lanes. A reader could not tell which bar belonged to which employer, or that data and infrastructure work ran in parallel at Deloitte. Now every bar is named, and overlapping months are marked. |
| The career track draws in once | It shows the order of the role changes. Nothing else moves, and it is off for `prefers-reduced-motion`. |

## Keeping it up to date

- Work history lives in `lib/experience.ts`. The hero and the Resume section both read it.
- Raise `LAST_YEAR` in `components/CareerTrack.tsx` each January.
- Colors are CSS variables in `app/globals.css`. Text colors pass WCAG AA (4.5:1) on both backgrounds in both themes.
