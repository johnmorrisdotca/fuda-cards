# Agents: start here

<!--
Template: kazoku-ui templates/AGENTS.md. When adopting it, copy it to the repo root and fill in Facts. For updates, copy only the text above the marker from this source so package rules stay in sync.
-->

## Read first

- **Family rules.** Before work, fast-forward any spx-stats checkout with `git pull --ff-only` to get current policy. Read its `AGENTS.md` section on who may change what and [`docs/package-work.md`](https://github.com/spxis/spx-stats/blob/main/docs/package-work.md) for board, check, release and hand-off rules.
- **Repo rules.** Before work, read `CONTRIBUTING.md`, the README and Facts for this repo's commands, board, port block, checks, release path and hand-off project.

## Work

- **Board.** To keep work and counts on one board, use the board in Facts with title `<title prefix>: ...` and `--area <title prefix>`. In spx-stats `web/`, list with `pnpm task --board <board> list`, read the full ticket, then use `pnpm task --board <board> claim <id> <who>` with the full ID and the actor as one argument. Claim before work. File and report separate tickets for out-of-scope findings. Leave `done` to the coordinator.
- **Shared look and parts.** When building family pages, use kazoku-ui's header, single Menu, footer and styles so visitors find the same controls. File gaps in shared parts as `kazoku-ui:` tickets on the `kazoku-ui` board and fix them at the source to avoid local copies or workarounds. See kazoku-ui `docs/guides/family-look.md`.
- **Worktrees.** Start in a new worktree from `origin/main` with one agent per repo. Leave the main checkout and other agents' worktrees alone so parallel work stays isolated.
- **Ports.** Use only the block in Facts. Before binding a port, run `lsof -iTCP:<port> -sTCP:LISTEN`. Stop only your own process by PID. Do not use `pkill`, which can stop another session's server.
- **Commits.** Use the configured git identity and Conventional Commits with subjects up to 50 characters for consistent history. Keep AI attribution out and stage named paths only to keep each commit scoped.
- **Generated files.** When output needs changing, edit its source and rerun the generator so the next build keeps the change.
- **Demo and site choices.** Use rows (kind, family, model), tabs, a grid or search so the selection and its options fit on one screen. Do not stack or loop accordions or `<details>`. A single small options fold or a code fold beside its demo is fine.
- **Public work.** Keep private hosts, addresses, home paths, logins, tokens and keys out of files, commits and tickets because they can spread. Keep ticket work on its board and leave GitHub issues, pull requests, discussions and comments untouched.
- **Permission.** Use free operations only so spending stays with the owner. Get owner approval for a new package name, first publish, major version, deprecation or licence change because these affect users or publishing rights.
- **Marks.** Keep SPX, SPXN and SPXIS marks out of MIT packages so the licence cannot be mistaken for permission to use the marks.
- **Languages.** Write user-facing words in English and Japanese for both audiences. In reports and hand-offs put the English beside any Japanese. Use one language per docs page so each version reads on its own.

## Checks, release, hand-off

- **Tooling.** When creating or syncing a family repo, apply `templates/tooling/` from kazoku-ui. Use Biome for lint, `pnpm test:coverage` for Vitest and its four coverage thresholds, and `pnpm test:demo` for Playwright screenshots and axe checks. Coverage thresholds only rise. Keep the release-age and build-script settings in pnpm. See kazoku-ui `docs/agents-template.md` for the files and commands.
- **Package standard.** Before release, require the Pages demo, embed page, docs site in English and Japanese, family files and tested usage examples so people can try and use the package. Copy kazoku-ui's `templates/check-standard.mjs` unchanged to `scripts/` so `pnpm check` catches missing items. See kazoku-ui `docs/package-standard.md`.
- **WebGL.** For live WebGL, use `SOFTWARE_GL_ARGS` from `@johnmorrisdotca/kazoku-ui/testing` in every Chromium project in `playwright.config` to keep draws off the GPU. Run `e2e/freeze.demo.*` via `pnpm test:freeze` in CI and pass `freeze-command: pnpm test:freeze` in `release.yml` to catch excess drawing or leaks. Allow at most one pending frame, no draws at rest or out of sight, no growth in live contexts or GPU objects, and at most 6 million canvas pixels and 4096 per side.
- **Browser runs.** To avoid test contention, run one native browser job at a time and close it when finished. Jobs in `kazoku-ci-image` may run up to the machine's image slots (kazoku-ui `docs/guides/browser-lock.md`).
- **Push gate.** Run `git fetch` and rebase before pushing. To keep main green, pass all Facts checks and the full release gate locally (`pnpm check`, browser tests, `pnpm test:usage` and `pnpm test:freeze` for live WebGL), push fast-forward to `main` and confirm CI with `gh run watch`.
- **Main stays green.** Fix or revert a break you caused on `main` within an hour and report it with `coord.py log --kind note` so it won't hide other failures. File flaky tests at once and fix them before rerunning. For shared files, require green branch CI in each repo before landing in any. machine1 checks each `main` daily and lists failures with their owners.
- **Release.** Bump `package.json`, move the CHANGELOG's Unreleased block under the version, push and wait for CI on that commit. Do not tag and do not publish. To avoid duplicates, the coordinator starts Release from `main` in Actions. Call kazoku-ui's `reusable-release.yml` from the repo's `release.yml`, the file named on npm for trusted publishing (kazoku-ui `docs/release-workflow.md`).
- **Release workflow.** It validates `v<version>` against `package.json`, creates a missing tag and publishes only versions absent from npm. With `require-ci-workflow`, green CI on the same commit counts on any branch and skips repeat checks and the freeze. Failed or timed-out CI without a green run blocks release. With no CI gate or conclusive result, the workflow runs the check and any freeze itself.
- **Hand-off.** To pass finished work to the coordinator, write `<ticket-id>.json` with the full ID and run `python3 -I scripts/handoff/handoff.py` from spx-stats with `check <file>` then `write <file>`, each with `SPX_HANDOFF_PROJECT=<hand-off project>` on the same line. Read replies at the start and before finishing, then release the hold with `pnpm task --board <board> release <id> --by <who>` (actor as one argument).
- **Report.** So the coordinator can act, keep the report under 12 lines. Start with `<your name>, ticket <id> (<title>)` and identify subagents as `subagent of <name>`. Include changes, commit SHAs, CI, decisions and new tickets. End with `HAND-OFF WRITTEN: <path>`. Report any stop at once.

<!-- repo-specific: everything below this line belongs to this repo. A template update never touches it. -->

## Facts

| | |
|---|---|
| Package | `@johnmorrisdotca/fuda-cards` |
| Repo | `johnmorrisdotca/fuda-cards` |
| Board | `modules` (tickets are `fuda-cards: F<n> ...`; `docs/task-board.md` keeps only the Done rows) |
| Title prefix and `--area` | `fuda-cards` |
| Ports | 8050–8074 (the owner's port table). 8050 for `pnpm dev`, 8051 for `pnpm test:demo` (`FUDA_DEMO_PORT`), 8052 for pictures, 8053 for README examples, and 8054 for `pnpm test:e2e` or `pnpm test:freeze` (`FUDA_E2E_PORT`). Use a free port in this block for a worktree or a second run. |
| Checks before a push | `pnpm check` (Biome, strict TypeScript, build, size, Vitest coverage and packed-package imports), `pnpm test:demo` (Playwright screenshots and axe), and `pnpm test:e2e` (Playwright element tests) |
| Release | `release.yml` calls kazoku-ui `reusable-release.yml`; trusted publisher entry: `release.yml` |
| Hand-off project | `fuda-cards` |

## This repo

**Tooling** uses pnpm 10.34.10 and the Biome config published by kazoku-ui. Run `pnpm lint` for Biome or `pnpm format` to apply safe fixes. `pnpm test` runs the Vitest suite and `pnpm test:coverage` enforces the V8 floor for `src/`. The coverage thresholds may only rise.

**Browsers in tests** use headless Chromium in software through `launch()` in `test/e2e/support.mjs` (a test run on the Mac's own GPU panicked its driver on 2026-11-02). WebKit runs only on CI. `pnpm test:demo` includes screenshots and axe checks for the Studio, Builder and collection viewer. `pnpm test:e2e` runs one file at a time with time and memory limits.

Reusable cards and collection displays for caller-provided content and several frameworks. Keep the separate Mac checkout and cloud environment in mind: a synced conversation does not imply a shared working tree.

Read `docs/coordination.md`, `docs/product-context.md`, `docs/demo-personas.md`, `docs/feature-roadmap.md`, `docs/task-board.md`, and `docs/work-log.md` before beginning work. Check Git status and the current GitHub branch before editing; preserve other people's changes and do not force-push.

For each meaningful increment:

1. Implement a cohesive, reviewable change and run the checks appropriate to it. The baseline project check is `pnpm test`; verify interaction changes in a browser when available.
2. Update `docs/feature-roadmap.md` to reflect actual status. Distinguish partial implementations from completed, verified features.
3. Append to `docs/work-log.md` what changed, checks and results, unresolved limitations, and anything the next agent needs to continue. Do not claim browser, device, API, or image verification that was not performed.
4. Commit and push the increment to the shared GitHub repository as the user requested. Check the remote head and reconcile safely if it has advanced; never overwrite others' work. If pushing or verification is unavailable, clearly report the blocker and leave the work recoverable.

### Work log and task check-out

Tasks are on the shared Sumilabu board `modules`, titled `fuda-cards: F<n> ...` (see spx-stats docs/package-work.md, "Boards, filing and reporting"). `docs/task-board.md` keeps only the Done rows as history. Before starting substantive work, fetch and inspect the latest Git status, claim the ticket on the board (`pnpm task claim <id> "<who>"` in spx-stats/web, board `modules`), and record evidence in `docs/work-log.md`. Do not add rows to the file.

When pausing or handing off, append your progress, tests, limitations, and next step to `docs/work-log.md`. Update the task's status and owner: use Available and clear the owner if releasing unfinished work, Blocked with a reason if retaining it, Review when ready for review, or Done only when the relevant work has been verified. Commit and push the check-in. Never silently take an In progress or Blocked task; ask its owner or the user to reassign an abandoned claim. If you cannot push the claim, report the blocker and avoid starting work that could overlap with another agent.
