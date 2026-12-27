// Bot chơi hết phần 2: 6 chương, thử cả lựa chọn sai, 3 kết thúc. node tools/playtest.cjs <url> <thư mục ảnh>
const { chromium } = require(process.env.PW); const fs = require('fs'), os = require('os'), path = require('path');
const [url, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const root = os.homedir() + '/.cache/ms-playwright'; const d = fs.readdirSync(root).filter((x) => x.startsWith('chromium_headless_shell-')).sort().pop();
const sub = fs.readdirSync(path.join(root, d)).find((x) => x.startsWith('chrome-')); const exe = path.join(root, d, sub, 'chrome-headless-shell');
(async () => {
  const b = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] });
  const touch = process.argv[4] === 'phone';
  const p = await (await b.newContext(touch ? { viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true } : { viewport: { width: 1920, height: 1080 } })).newPage(); const ui = require('./real-ui.cjs')(p, touch); const errs = [];
  p.on('pageerror', (e) => errs.push('page ' + e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push('console ' + m.text()); });
  p.on('response', (r) => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
  await p.goto(url); await p.waitForTimeout(2500); await p.screenshot({ path: out + '/01-title.png' });
  const idle = () => p.waitForFunction(() => { game.closeReader(); return game.scene === 'play' && !game.busy; }, null, { timeout: 60000, polling: 100 });
  const on = (id) => p.waitForFunction((i) => document.getElementById(i).classList.contains('on'), id, { timeout: 8000 });
  const A = (...ids) => ids.map((i) => ['act', i]), beam = (n) => ['beam', n], wh = (...c) => ['wheels', c], shot = (n) => ['shot', n], ch = (n) => ['ch', n];
  const steps = [
    ...A('khai'), shot('02-san'), ...A('cua'), beam(3), ...A('cua'), beam(5), ...A('cua'), shot('03-giantho'), ...A('raBep', 'thang', 'cho'), beam(1), shot('04-bep'), ...A('raGT', 'raBuong', 'giuong'), beam(4), shot('05-buong'), ...A('raGT2', 'raSan', 'khai'), ch(2),
    ...A('goDu', 'cua', 'cot', 'raBep', 'thang', 'xa'), shot('06-gac'), ...A('xuong', 'raGT', 'raSan', 'khai'), wh(4, 7), ['close'], ...A('khai'), wh(4, 8), ch(3),
    shot('07-nhasau'), ...A('hanh', 'raBenDo', 'banTho', 'hanh', 'raBenDo'), shot('08-xommoc'), ...A('khan', 'nguaDat', 'cotChay', 'bepCu', 'treChay'), ['item', 'dao'], ['item', 'goChay'], ['item', 'dao'], ['item', 'tre'], ch(4),
    shot('09-sanmua'), ...A('cuaDem'), beam(5), ...A('cuaDem', 'banthoto', 'ngach', 'raBep', 'thang', 'cotCai'), beam(2), ...A('cotCai'), beam(6), ...A('xuong', 'raGT', 'ngach', 'raBuong'), shot('10-buong-dem'), ...A('giuong'), beam(3), ...A('giuong'), beam(7), ch(5),
    ...A('raGT2', 'raBep', 'cho', 'raGT', 'raSan', 'raKho'), wh(1, 9, 4, 6), ...A('raKho'), shot('11-kho'), ...A('hop'), wh(3, 3), ...A('hop'), beam(7), ...A('hop'), beam(2), ...A('raSan2', 'raVuon'), shot('12-vuon'), ...A('dKhai', 'dLanh', 'dTam'), ch(6),
    ...A('raVuon', 'raBen'), shot('13-ben'), ...A('cau'), ['choose', 'khac'], ...A('raVuon2', 'raSan3', 'cuaDem', 'raBuong', 'giuong', 'noi'), shot('13b-buong-trau'), ...A('raGT2', 'raSan', 'raVuon', 'raBen'),
    ...A('cau'), ['choose', 'du'], ...A('raNgoai', 'aKhai', 'aTam', 'aLanh'), shot('14a-gtsau'), ...A('aMinh', 'raNgoai'), ['end', '14-end-du'],
    ...A('cau'), ['choose', 'buong'], ...A('dTam', 'raSan3', 'raKho', 'hop', 'raSan2', 'cuaDem', 'ngachGo', 'raBep', 'cho', 'thang', 'cotCai', 'xuong', 'raGT', 'raBuong', 'giuong'), ['end', '15-end-buong'],
    ...A('cau'), ['choose', 'khac'], ...A('vach'), ['carve'], shot('16a-ben'), ...A('doi'), ['end', '16-end-khac', 1],
  ];
  await p.evaluate(() => { game.fast = true; game.start(false); });
  for (const s of steps) {
    if (!['beam', 'wheels', 'choose', 'end', 'close', 'carve'].includes(s[0])) await idle();
    const st = await p.evaluate(() => `ch${game.ch} ${game.state.room} | ${game.state.inv.join(',')}`); console.log(JSON.stringify(s), st);
    if (s[0] === 'act') await ui.act(s[1]);
    if (s[0] === 'item') await ui.item(s[1]);
    if (s[0] === 'carve') { await on('carve'); await ui.carve(); await p.screenshot({ path: out + '/carve.png' }); if (touch) await p.tap('#carveOk'); else await p.click('#carveOk'); }
    if (s[0] === 'beam') { await on('beam'); if (await p.evaluate(() => document.getElementById('beam').classList.contains('flip'))) await p.screenshot({ path: out + '/beam-flip.png' }); await ui.beam(s[1]); }
    if (s[0] === 'wheels') { await on('lock'); await ui.wheels(s[1]); }
    if (s[0] === 'close') await p.click('#lockX');
    if (s[0] === 'choose') { await on('choice'); await ui.choose(s[1]); }
    if (s[0] === 'ch') { const c = await p.evaluate(() => game.ch); if (c !== s[1]) throw new Error(`cần chương ${s[1]}, đang ${c}`); }
    if (s[0] === 'shot') { await p.evaluate(() => { game.fast = false; }); await p.waitForTimeout(1100); await p.screenshot({ path: `${out}/${s[1]}.png` }); await p.evaluate(() => { game.fast = true; }); }
    if (s[0] === 'end') { await on('endCard'); await p.waitForTimeout(400); await p.screenshot({ path: `${out}/${s[1]}.png` }); if (!s[2]) await p.click('#endRetry'); }
    await p.waitForTimeout(40);
  }
  console.log('ENDINGS', await p.evaluate(() => localStorage.getItem('blb2_endings')));
  console.log('ERRORS', errs.length ? [...new Set(errs)] : 'none'); await b.close(); process.exit(errs.length ? 2 : 0);
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
