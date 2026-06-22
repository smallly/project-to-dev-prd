# Workflow

This workflow creates an HTML PRD from an existing demo or codebase.

## 1. Inspect the project

Do not write the PRD immediately. First inspect:

- Tech stack and start command
- README and existing docs
- Routes and page files
- Components and layout structure
- API calls and service files
- Mock data, local state, stores, database schemas
- Existing screenshots or demo data

Create:

```text
docs/prd/codebase-inventory.md
```

The inventory should include:

- Project purpose inferred from code and docs
- Page and route list
- Main modules
- Data objects and fields
- API or mock dependencies
- Implemented features
- Partially implemented features
- Inferred requirements
- Questions requiring confirmation
- Code paths supporting each judgment

## 2. Generate screenshot routes

Create:

```text
docs/prd/screenshot-routes.json
```

Format:

```json
[
  {
    "name": "首页",
    "path": "/",
    "filename": "home.png"
  }
]
```

Rules:

- Cover core pages first.
- Use stable demo URLs where possible.
- Use English or pinyin filenames with no spaces.
- If a page needs login or real data, mark it as 【需确认】 in the inventory.

## 3. Capture screenshots

If the project can run, start the demo, then run:

```bash
BASE_URL=http://localhost:3000 node scripts/capture-screenshots.js
```

Screenshots are saved to:

```text
docs/assets/screenshots/
```

If screenshot capture fails, do not stop the whole workflow. Record the failure and continue.

## 4. Generate the Markdown PRD

Use the template:

```text
templates/dev-requirements-template.md
```

Write the Markdown PRD to:

```text
docs/prd/dev-requirements.md
```

The PRD must be page-first and must include screenshot references like:

```md
![页面名称](../assets/screenshots/page-name.png)
```

## 5. Generate the HTML PRD

Run:

```bash
node scripts/build-prd-html.js
```

Output:

```text
docs/prd/dev-requirements.html
```

The HTML builder inlines local screenshots as base64 images so the HTML can be opened directly and copied into collaboration docs if needed.

## 6. Check the final result

Before finishing, check:

- HTML opens in a browser.
- Screenshots render correctly.
- Each page section matches its screenshot.
- All uncertain content is marked as 【推断需求】 or 【需确认】.
- No unsupported feature is described as 【已实现】.
- Developer补齐点 and待确认问题 are clear.
