// Regenerates public/og.png and apple-touch-icon.png. Usage: node scripts/og.mjs <path-to-playwright>
import { pathToFileURL } from 'url'; import fs from 'fs'; import os from 'os';
const { chromium } = await import(pathToFileURL(process.argv[2]));
const font = (f) => `data:font/woff2;base64,${fs.readFileSync('public/fonts/' + f).toString('base64')}`;
const exe = fs.globSync(os.homedir() + '/.cache/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell')[0];
const b = await chromium.launch({ executablePath: exe });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(`<style>@font-face{font-family:B;src:url(${font('brygada.woff2')});font-weight:400 700}
@font-face{font-family:C;src:url(${font('commissioner.woff2')});font-weight:100 900}
body{margin:0;background:#fafbfb;color:#1d2433;height:630px;box-sizing:border-box;padding:0 90px;display:flex;flex-direction:column;justify-content:center;border-left:18px solid #1f5c7a}
h1{font:700 112px/1 B;margin:0;letter-spacing:-.01em}p{font:400 38px/1.4 C;margin:26px 0 0;color:#4f5867}</style>
<h1>Leon Tsuboi</h1><p>Undergraduate researcher in<br>ML systems and databases, Keio University</p>`);
await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
await p.screenshot({ path: 'public/og.png' });
await p.setViewportSize({ width: 180, height: 180 });
await p.setContent(`<body style="margin:0;background:#fafbfb;display:grid;place-items:center;height:180px">${fs.readFileSync('public/favicon.svg', 'utf8').replace('<svg', '<svg width="180"')}`);
await p.screenshot({ path: 'public/apple-touch-icon.png' }); await b.close();
