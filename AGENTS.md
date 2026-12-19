# Origin Digital — Repository Instructions

## Project context

- Origin Digital is a six-page static business website for the Learning Frontend Phase 2 portfolio.
- The owner is learning professional HTML, CSS, responsive design, accessibility, and debugging. Support independent understanding; do not replace learning with unnecessary automation.
- Preserve the existing mobile-first design, visual identity, and 375px and 1440px Figma reference layouts. Intermediate widths should remain usable and visually consistent, not necessarily pixel-identical.

## Architecture and scope

- Preserve the existing six HTML pages, shared stylesheet (css/styles.css), navigation script (js/script.js), image assets, relative links, class names, IDs, and folder structure unless a specific change is explicitly approved.
- Keep this a plain HTML/CSS/JavaScript project. Do not introduce frameworks, dependencies, build tools, preprocessors, or a new architectural pattern without approval.
- Follow existing CSS conventions: component and page modifiers, shared custom properties, native CSS nesting, section organization, and mobile-first media queries.
- Reuse existing design tokens and selectors when appropriate. Prefer small, targeted fixes over duplicated rules, unnecessary breakpoints, arbitrary fixed sizes, or specificity escalation. Avoid !important and overflow hiding as shortcuts.
- Preserve content, semantic markup, accessibility, keyboard behavior, labels, navigation, and existing functionality unless a change is explicitly approved.
- Do not redesign sections, perform unrelated cleanup, reformat entire files, rename selectors, or move files to solve a narrow task.

## Required working process

1. Inspect the relevant existing files and current Git status. Identify the exact requested task, files allowed to change, and constraints.
2. Start with a read-only investigation. Report observed problems, root causes, proposed selectors/files, expected changes, and how they will be verified. Clearly separate confirmed issues from suggestions.
3. Wait for the owner's explicit approval of the implementation plan before editing. During an approved batch, make only the approved changes. If a new issue requires broader changes, stop that portion, explain why, and ask first.
4. Respect task-specific file allowlists. Read other files for context if needed, but do not edit outside the allowlist. If a safe fix requires a protected file, request approval instead of making assumptions.
5. Never overwrite or discard existing user edits. If unexpected changes or a conflict appear, preserve them and ask how to proceed.
6. Keep diffs focused. After editing, inspect the complete changed-file list and diff. Report any accidental scope expansion immediately; do not silently discard user work.

## Responsive design and verification

- Introduce or adjust breakpoints based on actual content needs, not device labels alone. Use flexible widths, Flexbox and Grid where appropriate.
- Preserve working layouts at previously checked widths. Test at representative widths, just before and at affected breakpoints, and at the 375px and 1440px references.
- For responsive work, check horizontal overflow, clipping, text wrapping, readable typography, spacing, alignment, image aspect ratios, card sizing, navigation and form usability as relevant.
- Use available browser automation and screenshots for repeatable checks when permitted. Do not install dependencies, add test/build configuration, or alter production files just to enable testing without approval.
- A source-code inspection is not a browser pass. Report exactly which checks ran, the results, and anything not verified. If browser access or assets are unavailable, explain the limitation.
- Do not claim pixel-perfect matching without comparing against the actual design. Do not declare accessibility, responsive quality, or functionality complete from a single check.

## Git and safety

- Work on the owner-approved branch. Do not change branches, commit, push, merge, rewrite history, reset, delete files, or discard changes without explicit permission.
- Do not change this instruction file, Git configuration, credentials, deployment settings, or unrelated repositories. Do not expose secrets.
- Do not request broader runtime permissions unless necessary for the approved task; explain the reason and wait for permission.

## Completion report

For every implementation batch, provide:
- Summary of the problem, root cause, and fix.
- Files changed and significant selectors/properties changed.
- Verification results, tested viewport widths, regressions checked, and remaining limitations.
- Any unresolved issues or decisions requiring owner approval.
- A short explanation of important unfamiliar CSS concepts so the owner can understand and independently reproduce the fix.

The owner makes the final design decisions and accepts changes. Do not treat task completion as proof of Phase 2 mastery.
