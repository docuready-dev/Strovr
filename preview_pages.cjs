const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const baseDir = path.resolve(__dirname);

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 1018, deviceScaleFactor: 1 });
  await page.goto(`file:///${path.join(baseDir, 'prospectus.html').replace(/\\/g, '/')}`, { waitUntil: 'networkidle0' });
  
  const pages = await page.$$('.page');
  console.log('Total landscape pages found:', pages.length);
  
  // Sample key pairs:
  // Cover (0), Briefing (1), Lead Finder V1 (5), Lead Finder V2 (6),
  // Kanban V1 (11), Kanban V2 (12), Outreach V1 (17), Outreach V2 (18),
  // Analytics V2 (34), Back Cover (35)
  const checkPages = [0, 1, 5, 6, 11, 12, 17, 18, 27, 29, 31, 33, 34, 35];
  for (const idx of checkPages) {
    if (pages[idx]) {
      const outPath = path.join(baseDir, `prospectus_preview_page_${idx + 1}.png`);
      await pages[idx].screenshot({ path: outPath });
      console.log(`Saved prospectus_preview_page_${idx + 1}.png`);
    }
  }
  await browser.close();
  console.log('All sample landscape preview pages captured successfully.');
})();