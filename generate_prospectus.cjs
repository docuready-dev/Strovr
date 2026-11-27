const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

const { IMGS } = require('./prospectus/assets');
const { CSS } = require('./prospectus/styles');
const { getPagesPart1 } = require('./prospectus/pages_part1');
const { getPagesPart2 } = require('./prospectus/pages_part2');
const { getPagesPart3 } = require('./prospectus/pages_part3');
const { getPagesPart4 } = require('./prospectus/pages_part4');
const { getPagesPart5 } = require('./prospectus/pages_part5');
const { getPagesPart6 } = require('./prospectus/pages_part6');
const { getPagesPart7 } = require('./prospectus/pages_part7');

const baseDir = path.resolve(__dirname);
const artifactDir = path.resolve('C:/Users/Ashley/.gemini/antigravity/brain/f5313834-4cb3-4de5-874c-1c68d79950d2');

(async () => {
  console.log('[1/4] Encoding visual assets and loading landscape modules...');
  const allPages = [
    ...getPagesPart1(IMGS),
    ...getPagesPart2(IMGS),
    ...getPagesPart3(IMGS),
    ...getPagesPart4(IMGS),
    ...getPagesPart5(IMGS),
    ...getPagesPart6(IMGS),
    ...getPagesPart7(IMGS)
  ];

  console.log(`[2/4] Assembled all ${allPages.length} landscape prospectus pages...`);
  if (allPages.length !== 36) {
    console.warn(`[Warning] Expected 36 pages, found ${allPages.length}`);
  }

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Strovr Enterprise Architecture Prospectus (Landscape)</title>
  <style>
    ${CSS}
  </style>
</head>
<body>
  ${allPages.join('\n')}
</body>
</html>`;

  const htmlPath = path.join(baseDir, 'prospectus.html');
  fs.writeFileSync(htmlPath, html, 'utf8');
  console.log(`[3/4] Successfully generated prospectus.html (${(fs.statSync(htmlPath).size / 1024).toFixed(1)} KB)`);

  console.log('[4/4] Launching Puppeteer to compile pixel-perfect 32-page Landscape PDF...');
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 1018, deviceScaleFactor: 1 });
  await page.goto(`file:///${htmlPath.replace(/\\/g, '/')}`, { waitUntil: 'networkidle0' });

  const pdfPath = path.join(baseDir, 'Strovr_Enterprise_Prospectus.pdf');
  await page.pdf({
    path: pdfPath,
    format: 'A4',
    landscape: true,
    printBackground: true,
    preferCSSPageSize: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 }
  });

  await browser.close();

  const pdfSizeMB = (fs.statSync(pdfPath).size / (1024 * 1024)).toFixed(2);
  console.log(`[SUCCESS] Strovr_Enterprise_Prospectus.pdf compiled! Size: ${pdfSizeMB} MB`);
  console.log(`Saved locally at: ${pdfPath}`);

  // Copy to Artifact Directory for instant user access
  if (fs.existsSync(artifactDir)) {
    const artifactPdfPath = path.join(artifactDir, 'Strovr_Enterprise_Prospectus.pdf');
    fs.copyFileSync(pdfPath, artifactPdfPath);
    console.log(`Saved in artifacts at: ${artifactPdfPath}`);
  }
})();
