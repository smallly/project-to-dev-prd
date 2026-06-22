#!/usr/bin/env node
/**
 * capture-screenshots.js
 *
 * 根据 docs/prd/screenshot-routes.json 中配置的页面路由，自动访问 demo 页面并截图。
 *
 * 使用前准备：
 *   npm install
 *   npx playwright install
 *   npm run dev
 *
 * 执行：
 *   BASE_URL=http://localhost:3000 npm run prd:screenshot
 */

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';
const ROUTES_FILE = path.resolve(process.cwd(), 'docs/prd/screenshot-routes.json');
const SCREENSHOT_DIR = path.resolve(process.cwd(), 'docs/assets/screenshots');
const REPORT_PATH = path.resolve(process.cwd(), 'docs/prd/screenshot-report.json');

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath, { recursive: true });
}

function sanitizeFilename(value) {
  const cleaned = String(value || 'page')
    .replace(/^\//, '')
    .replace(/[\\/:?&=#\s]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${cleaned || 'home'}.png`;
}

function loadRoutes() {
  if (!fs.existsSync(ROUTES_FILE)) {
    console.error('未找到路由配置文件：docs/prd/screenshot-routes.json');
    console.error('请先生成该文件，再执行截图脚本。');
    process.exit(1);
  }

  let routes;
  try {
    routes = JSON.parse(fs.readFileSync(ROUTES_FILE, 'utf-8'));
  } catch (error) {
    console.error('解析 screenshot-routes.json 失败：', error.message);
    process.exit(1);
  }

  if (!Array.isArray(routes)) {
    console.error('screenshot-routes.json 必须是数组格式');
    process.exit(1);
  }

  return routes.map((route, index) => {
    if (!route.path) throw new Error(`第 ${index + 1} 个路由缺少 path`);
    return {
      name: route.name || route.path,
      path: route.path,
      filename: route.filename || sanitizeFilename(route.path),
      waitForSelector: route.waitForSelector || null,
      waitTime: Number(route.waitTime || 1000),
    };
  });
}

async function capture() {
  ensureDir(SCREENSHOT_DIR);
  ensureDir(path.dirname(REPORT_PATH));

  const routes = loadRoutes();
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    deviceScaleFactor: 1,
  });

  const results = [];

  for (const route of routes) {
    const url = new URL(route.path, BASE_URL).toString();
    const screenshotPath = path.join(SCREENSHOT_DIR, route.filename);
    console.log(`正在截图：${route.name} ${url}`);

    try {
      await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });

      if (route.waitForSelector) {
        await page.waitForSelector(route.waitForSelector, { timeout: 10000 });
      }

      if (route.waitTime > 0) {
        await page.waitForTimeout(route.waitTime);
      }

      await page.screenshot({ path: screenshotPath, fullPage: true });

      results.push({
        name: route.name,
        path: route.path,
        filename: route.filename,
        status: 'success',
        output: screenshotPath,
      });
      console.log(`截图完成：${screenshotPath}`);
    } catch (error) {
      results.push({
        name: route.name,
        path: route.path,
        filename: route.filename,
        status: 'failed',
        error: error.message,
      });
      console.error(`截图失败：${route.name} ${error.message}`);
    }
  }

  await browser.close();
  fs.writeFileSync(REPORT_PATH, JSON.stringify(results, null, 2), 'utf-8');
  console.log('截图任务完成。');
  console.log(`截图目录：${SCREENSHOT_DIR}`);
  console.log(`截图报告：${REPORT_PATH}`);
}

capture().catch((error) => {
  console.error('截图脚本执行失败：', error.message);
  process.exit(1);
});
