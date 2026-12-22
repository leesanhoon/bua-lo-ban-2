// Chụp vài cảnh cần xem tận mắt: màn hình chính, cầu ván, hội thoại. node tools/look.cjs <url> <thư mục>
const { chromium } = require(process.env.PW); const fs = require('fs'), os = require('os'), path = require('path');
const [url, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const root = os.homedir() + '/.cache/ms-playwright'; const d = fs.readdirSync(root).filter((x) => x.startsWith('chromium_headless_shell-')).sort().pop();
const sub = fs.readdirSync(path.join(root, d)).find((x) => x.startsWith('chrome-'));
(async () => {
  const b = await chromium.launch({ executablePath: path.join(root, d, sub, 'chrome-headless-shell'), args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); const errs = [];
  p.on('pageerror', (e) => errs.push(e.message)); p.on('response', (r) => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
  await p.goto(url); await p.waitForTimeout(3000); await p.screenshot({ path: out + '/title.png' });
  await p.evaluate(() => { game.fast = true; game.start(false); });
  await p.waitForFunction(() => { game.closeReader(); return game.scene === 'play' && !game.busy; }, null, { timeout: 60000 });
  await p.evaluate(() => { game.fast = false; game.act('khai'); }); await p.waitForTimeout(1500); await p.screenshot({ path: out + '/dialog.png' });
  for (const x of [480, 800, 1150]) {
    await p.evaluate((x) => { game.peek('ben', null); game.player.x = game.player.tx = x; game.player.face = -1; }, x);
    await p.waitForTimeout(700); await p.screenshot({ path: `${out}/ben-${x}.png` });
  }
  console.log('ERRORS', errs.length ? errs : 'none'); await b.close();
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
