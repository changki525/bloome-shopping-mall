const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({ headless: true });

  const files = [
    { input: 'kmong_main_lp.html', output: 'kmong_main_lp.png', width: 652, height: 488 },
    { input: 'kmong_main_web.html', output: 'kmong_main_web.png', width: 652, height: 488 },
    { input: 'detail_01.html', output: 'detail_01.png', width: 900, height: 1200 },
    { input: 'detail_02.html', output: 'detail_02.png', width: 900, height: 900 },
    { input: 'detail_03.html', output: 'detail_03.png', width: 900, height: 1200 },
    { input: 'detail_04.html', output: 'detail_04.png', width: 900, height: 1100 },
    { input: 'detail_05.html', output: 'detail_05.png', width: 900, height: 1400 },
    { input: 'detail_06.html', output: 'detail_06.png', width: 900, height: 800 },
    { input: 'detail_07.html', output: 'detail_07.png', width: 900, height: 1200 },
    { input: 'detail_08.html', output: 'detail_08.png', width: 900, height: 800 },
    { input: 'detail_09.html', output: 'detail_09.png', width: 900, height: 600 },
  ];

  for (const f of files) {
    const page = await browser.newPage();
    await page.setViewport({ width: f.width, height: f.height, deviceScaleFactor: 2 });
    await page.goto('file://' + path.resolve(__dirname, f.input), { waitUntil: 'networkidle0', timeout: 30000 });
    await page.screenshot({ path: path.resolve(__dirname, f.output), type: 'png', clip: { x: 0, y: 0, width: f.width, height: f.height } });
    console.log(`Exported: ${f.output} (${f.width * 2}x${f.height * 2}px @2x)`);
    await page.close();
  }

  await browser.close();
  console.log('Done!');
})();
