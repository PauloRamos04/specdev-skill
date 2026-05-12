description: Validate an existing spec file for completeness against the 9-section SPECDEV checklist

# /specdev:validate-spec [path]

Announce: **"Running /specdev:validate-spec — validating specification completeness."**

## Steps

1. Determine the spec file path:
   - If a path argument was provided, use it directly
   - Otherwise, use the Glob tool with `specs/*.md` to list all spec files, then pick the most recently modified one
   - If no spec files exist, say: "No spec files found under `specs/`. Run /specdev:generate-spec first."

2. Run the validator:
   ```bash
   node "${CLAUDE_PLUGIN_ROOT}/skills/specdev/scripts/spec-validator.js" "<path-to-spec>"
   ```

3. Parse the JSON output and display results:
   ```
   Spec Validation: <filename>
   ─────────────────────────────────────
   [✓/✗] Feature Overview
   [✓/✗] Problem Being Solved
   [✓/✗] Business Rules
   [✓/✗] Impacted Files / Modules
   [✓/✗] Input / Output Contracts
   [✓/✗] Acceptance Criteria
   [✓/✗] Technical Risks
   [✓/✗] Suggested Implementation Plan
   [✓/✗] Validation Checklist

   Score: X/9
   Unfilled placeholders remaining: [list or "none"]
   ```

4. For each failing section, explain what is missing and offer to fill it interactively:
   > "Section 'Technical Risks' is missing. Would you like me to fill it in now?"

5. After fixes (if any), re-run validation and confirm final score.

## Exit Conditions

- Score 9/9 and no placeholders → "Spec is complete and valid."
- Score < 9/9 → "Spec is incomplete. Fix the sections above before implementation."
