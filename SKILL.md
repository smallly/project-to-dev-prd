---
name: project-to-dev-prd
description: Use when the user wants to turn an existing demo, frontend project, codebase, or implemented pages into a developer/tester-facing PRD. Produces a codebase inventory, screenshot route config, page screenshots, Markdown PRD, and final self-contained HTML PRD. Do not use for market PRDs, competitor analysis, test cases only, API docs only, or engineering estimates.
---

# Project to Dev PRD

## Goal

Use this skill to reverse-generate a developer/tester-facing PRD from an existing demo, frontend project, codebase, or implemented pages.

The final deliverable is:

```text
docs/prd/dev-requirements.html
```

Keep this Markdown file as the editable intermediate version:

```text
docs/prd/dev-requirements.md
```

The PRD should help developers and testers understand what the current demo does, what pages exist, how users operate each page, what the system returns, what data and APIs are involved, what is already implemented, what needs to be completed, and what still requires product confirmation.

## When to use

Use this skill when the user asks to:

- Generate a PRD from an existing demo or project
- Reverse-document a frontend project or codebase
- Turn implemented pages into a development handoff document
- Produce a requirement document with page screenshots
- Create an HTML PRD for developers and testers
- Explain current implemented functionality for follow-up development

## When not to use

Do not use this skill as the primary tool when the user only wants:

- A market-facing PRD
- A business plan
- Competitor analysis
- User research summary
- Test cases only
- API documentation only
- Technical architecture only
- Engineering estimates or project schedule

## Core rules

1. Do not invent functionality that cannot be found in the project, page, code, README, mock data, or user-provided context.
2. Prefer page-based documentation over code-module-based documentation.
3. Mark every material feature, field, API, state, and rule as one of: 【已实现】, 【部分实现】, 【推断需求】, 【需确认】.
4. If the project can run, generate screenshots and include them in the final HTML.
5. Do not generate test cases by default.
6. Do not write to DingTalk, Feishu, or other collaboration documents by default.
7. Markdown is the intermediate artifact; HTML is the final artifact.

## Workflow

Follow this sequence:

1. Inspect the project structure, README, routes, pages, components, API calls, mock data, state management, and schemas.
2. Create a codebase inventory at `docs/prd/codebase-inventory.md`.
3. Identify core pages and generate screenshot route config at `docs/prd/screenshot-routes.json`.
4. If the project can run, use `scripts/capture-screenshots.js` to capture screenshots into `docs/assets/screenshots/`.
5. Generate the Markdown PRD at `docs/prd/dev-requirements.md` using `templates/dev-requirements-template.md`.
6. Use `scripts/build-prd-html.js` to generate `docs/prd/dev-requirements.html`.
7. Check that screenshots render, status labels are clear, and uncertain content is not presented as confirmed.

## Reference files

Read these files as needed:

- `references/workflow.md`
- `references/writing-rules.md`
- `templates/dev-requirements-template.md`
- `templates/screenshot-routes.example.json`
- `examples/example-dev-requirements.md`

Use `examples/example-dev-requirements.md` only as a style and structure reference. Do not copy its business content into the user's PRD.

## Scripts

This skill includes two helper scripts:

- `scripts/capture-screenshots.js`
- `scripts/build-prd-html.js`

The scripts are copied into, or run from, the target project root. They expect the generated PRD files to be under `docs/prd/` in the target project.

## Output contract

A complete run must produce at least:

```text
docs/prd/dev-requirements.html
```

Recommended intermediate artifacts:

```text
docs/prd/codebase-inventory.md
docs/prd/screenshot-routes.json
docs/prd/dev-requirements.md
docs/assets/screenshots/
```

If screenshots fail or the project cannot run, continue generating the PRD and clearly mark the missing screenshots or unverified pages.
