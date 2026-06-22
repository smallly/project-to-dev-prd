# project-to-dev-prd

从已有 demo / 前端项目 / 代码项目中，反向生成给开发和测试人员看的 HTML 版 PRD。

最终产物：

```text
docs/prd/dev-requirements.html
```

中间产物：

```text
docs/prd/codebase-inventory.md
docs/prd/screenshot-routes.json
docs/prd/dev-requirements.md
docs/assets/screenshots/
```

## 文件结构

```text
project-to-dev-prd/
  SKILL.md
  README.md
  references/
    workflow.md
    writing-rules.md
  templates/
    dev-requirements-template.md
    screenshot-routes.example.json
  scripts/
    capture-screenshots.js
    build-prd-html.js
  examples/
    example-dev-requirements.md
```

## 为什么只保留这些文件

- `SKILL.md`：Skill 必需文件，负责触发、目标和总流程。
- `references/`：只保留执行流程和写作规则，避免规则文件过散。
- `templates/`：保留 PRD 模板和截图路由示例，便于稳定输出。
- `scripts/`：保留截图和 HTML 生成脚本，这是当前场景的核心能力。
- `examples/`：只保留一个 PRD 输出示例，帮助模型对齐文档颗粒度和写法。示例截图用【此处是截图】占位，不放真实图片。

没有保留 `package.json`、`.gitignore`，因为它们不是 Skill 运行的必要文件，会增加理解成本。

## 在目标项目中使用

把 `scripts/` 复制到目标项目根目录，或直接从 Skill 中引用脚本。

安装依赖：

```bash
npm install -D playwright marked
npx playwright install
```

建议在目标项目的 `package.json` 中加入：

```json
{
  "scripts": {
    "prd:screenshot": "node scripts/capture-screenshots.js",
    "prd:html": "node scripts/build-prd-html.js",
    "prd:all": "npm run prd:screenshot && npm run prd:html"
  }
}
```

执行截图：

```bash
BASE_URL=http://localhost:3000 npm run prd:screenshot
```

生成 HTML：

```bash
npm run prd:html
```

## 注意

默认不生成测试用例，不写入钉钉文档。HTML 支持复制正文，可后续粘贴到钉钉文档。
