#!/usr/bin/env node
/**
 * build-prd-html.js
 *
 * 将 docs/prd/dev-requirements.md 转换为可直接阅读的 HTML 文件。
 * 本地截图会被转成 base64 内嵌图片，避免图片丢失。
 *
 * 执行：
 *   npm run prd:html
 */

const fs = require('fs');
const path = require('path');
const { marked } = require('marked');

const PRD_MD_PATH = path.resolve(process.cwd(), 'docs/prd/dev-requirements.md');
const OUTPUT_HTML_PATH = path.resolve(process.cwd(), 'docs/prd/dev-requirements.html');

function fileToDataUrl(filePath) {
  if (!fs.existsSync(filePath)) return '';

  const ext = path.extname(filePath).toLowerCase();
  const mimeMap = {
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.gif': 'image/gif',
  };

  const mime = mimeMap[ext] || 'image/png';
  const buffer = fs.readFileSync(filePath);
  return `data:${mime};base64,${buffer.toString('base64')}`;
}

function normalizeScreenshotPath(imgPath) {
  let normalizedPath = imgPath.trim();

  if (/^https?:\/\//i.test(normalizedPath) || normalizedPath.startsWith('data:')) {
    return { type: 'external', path: normalizedPath };
  }

  if (normalizedPath.startsWith('../assets/screenshots/')) {
    normalizedPath = normalizedPath.replace('../assets/screenshots/', 'docs/assets/screenshots/');
  }

  if (normalizedPath.startsWith('./docs/assets/screenshots/')) {
    normalizedPath = normalizedPath.replace('./docs/assets/screenshots/', 'docs/assets/screenshots/');
  }

  if (normalizedPath.startsWith('/docs/assets/screenshots/')) {
    normalizedPath = normalizedPath.replace('/docs/assets/screenshots/', 'docs/assets/screenshots/');
  }

  if (!normalizedPath.startsWith('docs/assets/screenshots/')) {
    return { type: 'other', path: imgPath };
  }

  return { type: 'local-screenshot', path: normalizedPath };
}

function inlineLocalImages(markdown) {
  return markdown.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (match, alt, imgPath) => {
    const normalized = normalizeScreenshotPath(imgPath);

    if (normalized.type === 'external' || normalized.type === 'other') {
      return match;
    }

    const absolutePath = path.resolve(process.cwd(), normalized.path);
    const dataUrl = fileToDataUrl(absolutePath);

    if (!dataUrl) {
      return `> 截图缺失：${imgPath}`;
    }

    return `![${alt}](${dataUrl})`;
  });
}

function buildHtml(contentHtml) {
  const generatedAt = new Date().toLocaleString('zh-CN', { hour12: false });

  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>项目需求说明文档</title>
  <style>
    :root {
      --text-main: #1f2329;
      --text-secondary: #646a73;
      --border: #e5e6eb;
      --bg-page: #f5f6f7;
      --bg-card: #ffffff;
      --bg-code: #f5f6f7;
      --bg-table-head: #f7f8fa;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", Arial, sans-serif;
      line-height: 1.75;
      color: var(--text-main);
      background: var(--bg-page);
      margin: 0;
      padding: 32px;
    }

    .page {
      max-width: 1080px;
      margin: 0 auto;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 44px 56px;
      box-sizing: border-box;
    }

    .doc-meta {
      color: var(--text-secondary);
      font-size: 14px;
      margin-bottom: 28px;
      padding-bottom: 16px;
      border-bottom: 1px solid var(--border);
    }

    h1 { font-size: 30px; line-height: 1.35; margin: 0 0 20px; }
    h2 { font-size: 23px; line-height: 1.45; margin: 44px 0 18px; padding-bottom: 8px; border-bottom: 1px solid var(--border); }
    h3 { font-size: 19px; line-height: 1.5; margin: 32px 0 12px; }
    h4 { font-size: 16px; line-height: 1.5; margin: 24px 0 8px; }
    p { margin: 8px 0; }
    ul, ol { padding-left: 24px; margin: 8px 0 14px; }
    li { margin: 4px 0; }

    img {
      display: block;
      max-width: 100%;
      margin: 16px 0 22px;
      border: 1px solid var(--border);
      border-radius: 8px;
      box-sizing: border-box;
      background: #ffffff;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: 16px 0 22px;
      font-size: 14px;
      table-layout: fixed;
    }

    th, td {
      border: 1px solid #dcdfe6;
      padding: 9px 11px;
      text-align: left;
      vertical-align: top;
      word-break: break-word;
    }

    th { background: var(--bg-table-head); font-weight: 600; }

    code {
      background: var(--bg-code);
      padding: 2px 5px;
      border-radius: 4px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
      font-size: 90%;
    }

    pre {
      background: var(--bg-code);
      padding: 14px 16px;
      border-radius: 8px;
      overflow-x: auto;
      border: 1px solid var(--border);
    }

    pre code { padding: 0; background: transparent; font-size: 13px; }

    blockquote {
      margin: 14px 0;
      padding: 10px 14px;
      border-left: 4px solid #c9ccd3;
      background: #f7f8fa;
      color: #4e5969;
    }

    .copy-tip {
      max-width: 1080px;
      margin: 0 auto 16px;
      background: #ffffff;
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 14px 18px;
      color: var(--text-secondary);
      font-size: 14px;
    }

    .copy-tip button {
      margin-right: 10px;
      padding: 7px 14px;
      border: 1px solid #d0d3d9;
      border-radius: 6px;
      background: #ffffff;
      cursor: pointer;
      font-size: 14px;
    }

    @media print {
      body { background: #ffffff; padding: 0; }
      .copy-tip { display: none; }
      .page { border: none; border-radius: 0; padding: 24px; max-width: none; }
      img, table { page-break-inside: avoid; }
    }
  </style>
</head>
<body>
  <div class="copy-tip">
    <button onclick="copyContent()">复制正文</button>
    <span id="copy-status">可直接浏览，也可以复制正文后粘贴到钉钉文档。</span>
  </div>

  <main id="content" class="page">
    <div class="doc-meta">
      本文档由 demo / 代码项目反向生成，主要面向开发和测试人员阅读。生成时间：${generatedAt}
    </div>
    ${contentHtml}
  </main>

  <script>
    async function copyContent() {
      const content = document.getElementById('content');
      const html = content.innerHTML;
      const text = content.innerText;

      try {
        await navigator.clipboard.write([
          new ClipboardItem({
            'text/html': new Blob([html], { type: 'text/html' }),
            'text/plain': new Blob([text], { type: 'text/plain' })
          })
        ]);

        document.getElementById('copy-status').innerText = '已复制正文，可粘贴到钉钉文档。';
      } catch (error) {
        document.getElementById('copy-status').innerText = '自动复制失败，请手动选中文档正文后复制。';
      }
    }
  </script>
</body>
</html>`;
}

function main() {
  if (!fs.existsSync(PRD_MD_PATH)) {
    throw new Error('未找到 docs/prd/dev-requirements.md');
  }

  const markdown = fs.readFileSync(PRD_MD_PATH, 'utf-8');
  const markdownWithInlineImages = inlineLocalImages(markdown);
  const contentHtml = marked(markdownWithInlineImages);
  const html = buildHtml(contentHtml);

  fs.mkdirSync(path.dirname(OUTPUT_HTML_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_HTML_PATH, html, 'utf-8');

  console.log('HTML PRD 已生成：');
  console.log(OUTPUT_HTML_PATH);
}

main();
