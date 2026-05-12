description: Generate a complete technical specification for the current feature or task using Spec-Driven Development

# /specdev:generate-spec

Announce: **"Running /specdev:generate-spec — full specification generation flow."**

Execute all 5 phases from the SPECDEV SKILL.md in order:

1. **Phase 1** — Collect project context (read files, run context-reader.js, present Project Context Card, confirm with developer)
2. **Phase 2** — Elicit business rules (8 questions, one at a time, wait for each answer)
3. **Phase 3** — Generate spec (choose template, populate all 9 sections, save to `specs/YYYY-MM-DD-<feature-slug>.md`)
4. **Phase 4** — Validate spec (run spec-validator.js, display section-by-section results, fix failures)
5. **Phase 5** — Approval gate (show full spec, request explicit approval, offer superpowers handoff)

**HARD-GATE applies throughout.** No implementation code until Phase 5 approval is received.

After completion, output:
```
SPECDEV Complete
─────────────────────────────────
Spec file: specs/<filename>.md
Status: Approved
Ready for implementation.
```
