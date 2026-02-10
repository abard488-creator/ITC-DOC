import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function run() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Wait for the server to be ready
  console.log('Connecting to http://localhost:4173...');

  const screenshotDir = path.join(__dirname, '..', 'playwright-screenshots');
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir);
  }

  try {
    await page.goto('http://localhost:4173', { waitUntil: 'networkidle' });
    console.log('Page loaded');

    // 1. Dashboard
    await page.screenshot({ path: path.join(screenshotDir, '01_dashboard.png'), fullPage: true });
    console.log('Captured 01_dashboard.png');

    // 2. Search Modal
    await page.keyboard.press('Control+k');
    await page.waitForSelector('div[role="dialog"]');
    await page.screenshot({ path: path.join(screenshotDir, '02_search_modal.png') });
    await page.keyboard.press('Escape');
    console.log('Captured 02_search_modal.png');

    // 3. Smart Filters
    await page.click('text=Smart Filters');
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(screenshotDir, '03_filters.png') });
    console.log('Captured 03_filters.png');

    // 4. Activity Log
    await page.click('text=Activity Log');
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(screenshotDir, '04_activity.png') });
    console.log('Captured 04_activity.png');

    // 5. Version Diff
    await page.click('text=Version Diff');
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(screenshotDir, '05_diff.png') });
    console.log('Captured 05_diff.png');

    // 6. Finalized State
    await page.click('text=Finalize');
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(screenshotDir, '06_finalized.png'), fullPage: true });
    console.log('Captured 06_finalized.png');

  } catch (error) {
    console.error('Error during verification:', error);
  } finally {
    await browser.close();
  }
}

run();
