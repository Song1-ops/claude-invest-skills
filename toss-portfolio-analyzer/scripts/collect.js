/**
 * 토스증권 포트폴리오 수집 스크립트
 * 사용법: node collect.js
 * 브라우저 열림 → 직접 로그인 → 보유 종목 화면 이동 → touch /tmp/toss_ready
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUTPUT = path.join(__dirname, '../project/latest_portfolio.json');
const TRIGGER = '/tmp/toss_ready';

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({ viewport: { width: 480, height: 900 } });
  const page = await context.newPage();

  console.log('토스증권 접속 중...');
  try {
    await page.goto('https://tossinvest.com', { waitUntil: 'domcontentloaded', timeout: 60000 });
  } catch(e) { console.log('접속 완료 (타임아웃 무시)'); }

  console.log('\n=== 로그인 후 내 계좌 → 자산 화면으로 이동하세요 ===');
  console.log(`준비되면: touch ${TRIGGER}\n`);

  try { fs.unlinkSync(TRIGGER); } catch(_) {}

  await new Promise((resolve, reject) => {
    const start = Date.now();
    const timer = setInterval(() => {
      if (fs.existsSync(TRIGGER)) { clearInterval(timer); resolve(); }
      else if (Date.now() - start > 300000) { clearInterval(timer); reject(new Error('5분 타임아웃')); }
    }, 1000);
  });

  const url = page.url();
  const title = await page.title();
  const content = await page.evaluate(() => document.body.innerText);

  const data = { url, title, content, timestamp: new Date().toISOString() };
  fs.writeFileSync(OUTPUT, JSON.stringify(data, null, 2));
  console.log(`✅ 저장: ${OUTPUT}`);

  await browser.close();
})().catch(e => { console.error(e.message); process.exit(1); });
