# Writing rules

The document is for developers and testers. It is not a market PRD.

## Focus on what the team needs to implement or verify

Write clearly about:

- What the page is for
- Where the user enters the page
- What is shown on the page
- What the user can click, input, submit, filter, create, edit, delete, or view
- What the system does after each operation
- What data, fields, API calls, local states, or mock files are involved
- What is already implemented
- What is only partially implemented
- What is inferred but not confirmed
- What needs product, business, or engineering confirmation

## Avoid unnecessary PRD content

Do not add by default:

- Market background
- Business-value packaging
- Competitor analysis
- User research summary
- Roadmap
- Engineering estimate
- Test cases
- Long vision statements

## Status labels

Use these labels consistently.

### 【已实现】

Use when code or page behavior confirms the feature exists.

Example:

```md
【已实现】页面已展示项目列表，并支持点击进入详情页。
```

### 【部分实现】

Use when a page, entry point, UI element, or partial logic exists, but the feature is incomplete.

Example:

```md
【部分实现】页面存在筛选入口，但当前未发现完整筛选逻辑。
```

### 【推断需求】

Use when the page structure or business flow suggests a requirement, but the code does not fully implement or confirm it.

Example:

```md
【推断需求】页面存在删除按钮，推断后续需要补齐删除确认、删除接口、删除成功反馈和失败提示。
```

### 【需确认】

Use when the current code, page, README, and user context cannot confirm the rule.

Example:

```md
【需确认】当前代码中未发现项目状态字段的可选值，需要确认状态枚举范围。
```

## Recommended wording

Prefer direct implementation-oriented wording:

```md
该页面用于展示项目列表，用户可以查看项目名称、项目状态、跟进人和更新时间，并进入项目详情页。
```

Avoid vague wording:

```md
该页面旨在提升用户体验，赋能项目管理流程，构建高效协同的数字化能力。
```

## Missing information

If a field rule cannot be confirmed, write:

```md
【需确认】当前代码中未发现该字段的校验规则，需要确认是否必填、是否限制长度、是否存在格式要求。
```

If an API is not clear, write:

```md
【需确认】当前代码中暂未发现明确接口定义，页面数据可能来自 mock、本地状态或静态数据，需后续确认接口方案。
```

If screenshots are missing, write:

```md
> 截图暂缺：当前项目无法运行或该页面截图失败，需后续补充。
```
