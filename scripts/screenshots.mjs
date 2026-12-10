import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
const base = process.env.PREVIEW_URL || 'http://localhost:4173';
await mkdir('docs', { recursive: true });
const browser = await chromium.launch();
try {
  for (const [name, viewport] of Object.entries({desktop:{width:1440,height:900},mobile:{width:390,height:844}})) {
    const page = await browser.newPage({viewport, deviceScaleFactor:1, reducedMotion:'reduce'});
    await page.goto(base, {waitUntil:'networkidle'});
    await page.getByRole('heading', {name:/Ester Lima/i}).waitFor();
    await page.screenshot({path:`docs/${name}.png`,fullPage:true,animations:'disabled'});
    await page.close();
  }
} finally { await browser.close(); }
