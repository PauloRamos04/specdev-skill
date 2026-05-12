description: Analyze the current project context without eliciting business rules — produces a Project Context Card only

# /specdev:analyze-context

Announce: **"Running /specdev:analyze-context — project context analysis only."**

Execute Phase 1 from SPECDEV SKILL.md only:

1. Read `CLAUDE.md` at project root (if exists)
2. Read `package.json` — extract dependencies, devDependencies, scripts
3. Read `tsconfig.json` (if exists)
4. Glob `src/**` (or `app/**`, `lib/**`) to list main source directories
5. Run context-reader script:
   ```bash
   node "${CLAUDE_PLUGIN_ROOT}/skills/specdev/scripts/context-reader.js" "${PWD}"
   ```
6. Present the Project Context Card:
   ```
   Project Context Card
   ─────────────────────────────────────
   Tech Stack: [list]
   Architecture: [pattern detected]
   Main Modules: [directories]
   External Integrations: [services/DBs]
   Test Framework: [name]
   Build Tool: [tool]
   ```
7. Save context card to `specs/context-YYYY-MM-DD.md`
8. Ask: "Context analysis complete. Would you like to run the full spec generation flow? Use /specdev:generate-spec to continue."

**No business rule questions are asked in this command.** Use this at the start of a session to orient Claude before deeper work.
