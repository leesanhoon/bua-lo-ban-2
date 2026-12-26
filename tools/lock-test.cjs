// Thử bảng số bằng chuột, chạm và bàn phím thật. node tools/lock-test.cjs <url> <thư mục ảnh>
const { chromium } = require(process.env.PW); const fs = require('fs'), os = require('os'), path = require('path');
const [url, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const root = os.homedir() + '/.cache/ms-playwright'; const d = fs.readdirSync(root).filter((x) => x.startsWith('chromium_headless_shell-')).sort().pop();
const sub = fs.readdirSync(path.join(root, d)).find((x) => x.startsWith('chrome-'));
(async () => {
  const b = await chromium.launch({ executablePath: path.join(root, d, sub, 'chrome-headless-shell'), args: ['--no-sandbox'] });
  for (const [name, opt] of [['pc', { viewport: { width: 1920, height: 1080 } }], ['phone', { viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true }]]) {
    const p = await (await b.newContext(opt)).newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    const vals = () => p.$$eval('#wheels .val', (v) => v.map((x) => x.textContent).join(''));
    const eq = async (want, what) => { const g = await vals(); if (g !== want) throw new Error(`${name} ${what}: cần ${want}, được ${g}`); console.log(name, what, g, 'OK'); };
    const hit = (s) => (name === 'phone' ? p.tap(s) : p.click(s)); const w = (i, c) => `#wheels .wheel:nth-child(${i}) .${c}`;
    await p.goto(url); await p.waitForTimeout(1500);
    await p.evaluate(() => { game.fast = true; game.start(false); });
    await p.waitForFunction(() => { game.closeReader(); return game.scene === 'play' && !game.busy; }, null, { timeout: 60000 });
    await p.evaluate(() => { game.state.ch = 2; game.act('khai'); }); await p.waitForSelector('#lock.on'); await p.waitForFunction(() => !game.busy);
    await hit(w(1, 'val')); await eq('10', 'bấm vào số'); await hit(w(1, 'up')); await eq('20', 'mũi tên lên');
    await hit(w(2, 'dn')); await eq('29', 'mũi tên xuống'); await hit('#lockOk');
    if (!(await p.textContent('#lockMsg'))) throw new Error('không báo sai'); await p.waitForTimeout(600); await p.screenshot({ path: `${out}/lock-${name}.png` });
    if (name === 'pc') { await p.keyboard.press('ArrowLeft'); await p.keyboard.press('4'); await p.keyboard.press('8'); await eq('48', 'gõ phím'); await p.keyboard.press('Enter'); }
    else { await hit(w(1, 'up')); await hit(w(1, 'up')); await hit(w(2, 'dn')); await eq('48', 'chạm'); await hit('#lockOk'); }
    await p.waitForFunction(() => game.ch === 3, null, { timeout: 30000 }); console.log(name, 'qua chương 3; lỗi:', errs.length ? errs : 'không'); if (errs.length) process.exitCode = 2;
  }
  await b.close();
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
