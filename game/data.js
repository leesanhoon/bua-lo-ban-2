// Bùa Lỗ Ban 2: Thợ Cả — toàn bộ nội dung: 6 chương, 11 khu, 3 kết thúc. Truyện, người, làng đều hư cấu.
// Toạ độ theo khung 1920x1080. Mỗi script là async (G) => {...}, G là API của engine (game.js).

const ME = 'Sáu';
const KHAI = 'Khải', LANH = 'Lành', HANH = 'Hạnh', TU = 'Cụ Tư';
const PORTRAITS = { [ME]: 'por_sau', [KHAI]: 'por_khai', [LANH]: 'por_lanh', [HANH]: 'por_hanh' };
const START = { room: 'san', x: 420, inv: ['thuoc'] };

const IMAGES = ['san', 'san_mua', 'nhasau', 'xommoc', 'giantho', 'bep', 'buong', 'gac', 'kho', 'vuon', 'ben', 'cover',
  'sau', 'sau_crouch', 'por_sau', 'por_khai', 'por_lanh', 'por_hanh', 'npc_khai', 'npc_lanh', 'npc_hanh', 'lanh_ngu', 'tam_ngu', 'end_du', 'end_buong', 'end_khac', 'fin_xuong', 'fin_hien', 'fin_khai', 'fin_tam', 'fin_lanhgia', 'fin_minh',
  'i_den', 'i_thuoc', 'i_quantai', 'i_so', 'i_socai', 'i_dinh', 'i_toc', 'i_coc', 'i_bat', 'i_hinhnhan', 'i_dao', 'i_goigao', 'i_trau', 'i_trauchay', 'i_gochay', 'i_tre'];

const ITEMS = {
  thuoc:    { name: 'Thước Lỗ Ban', img: 'thuoc', read: 'thuoc' },
  denSang:  { name: 'Đèn dầu', img: 'den' },
  soGo:     { name: 'Sổ gỗ', img: 'so', read: 'soGo' },
  goiGao:   { name: 'Gói gạo', img: 'goigao' },
  ngua:     { name: 'Trâu gỗ', img: 'trau' },
  nguaChay: { name: 'Trâu gỗ cháy sém', img: 'trauchay' },
  dao:      { name: 'Dao khắc', img: 'dao' },
  goChay:   { name: 'Khúc cột cháy', img: 'gochay' },
  dinh:     { name: 'Cây đinh cong', img: 'dinh' },
  toc:      { name: 'Lọn tóc', img: 'toc' },
  bat:      { name: 'Bát mẻ', img: 'bat' },
  tre:      { name: 'Đoạn tre', img: 'tre' },
  coc:      { name: 'Cọc tre', img: 'coc' },
  quanTai:  { name: 'Quan tài nhỏ', img: 'quantai' },
  hinhNhan: { name: 'Hình nhân gỗ', img: 'hinhnhan' },
};

// Tám cung thước Lỗ Ban, theo thứ tự từ đầu thước. good = chữ đỏ.
const CUNG = [
  { n: 'Tài', good: true, y: 'tiền của' }, { n: 'Bệnh', good: false, y: 'đau ốm' }, { n: 'Ly', good: false, y: 'chia lìa' }, { n: 'Nghĩa', good: true, y: 'tình nghĩa' },
  { n: 'Quan', good: true, y: 'công danh' }, { n: 'Kiếp', good: false, y: 'mất mát' }, { n: 'Hại', good: false, y: 'tai hoạ' }, { n: 'Bản', good: true, y: 'gốc rễ' },
];
const SHED_CODE = [1, 9, 4, 6];
const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

const WOODBOOK = [
  'Nhà ông Khải, năm Bính Tuất. Gỗ lim chủ giao, tôi nhận từng súc, cột nào kèo nào đều có dấu mực của tôi.',
  'Chỗ nào đã dựng thì đếm chỗ đó: cột gian thờ, xà trên gác, bộ cửa và ngạch. Còn dư thì xếp ngoài sân, không mang về một tấc.',
];
const LEDGER = [
  'Tháng Chạp năm Bính Tuất. Thợ cả Sáu: công bốn mươi đồng bạc. Đã trả: không.',
  'Thằng Sáu đòi công ba lần. Lần thứ ba nó đứng trước sân không chịu về.',
  'Đã báo lính đồn Bến Đá: thằng Sáu chứa người trong xóm mộc. Hết nợ.',
];
const RIDDLES = [
  'Một — chỗ cao nhất, nơi mày nằm nghe mưa.',
  'Hai — chỗ ai ra vào cũng phải bước qua.',
  'Ba — chỗ người già gối đầu.',
  'Bốn — chỗ nhà mày nấu cái ăn.',
  'Năm — chỗ mày cất đồ nghề của tao. Cung Hại, đếm từ đuôi thước.',
  'Sáu — chỗ con trai mày nằm.',
  'Bảy — chỗ tao nằm.',
];

const bookPage = (cap, list, p, cls = '') => ({ pages: list.length, html: `<div class="paper book ${cls}"><div class="pg">${cap} · ${p + 1}/${list.length}</div><p>${list[p]}</p></div>` });
const READERS = {
  thuoc: () => ({ html: `<div class="ruler-view"><div class="cap">Thước Lỗ Ban của tôi. Đầu thước bên trái, đuôi thước bên phải:</div><div class="ruler">${CUNG.map((c, i) => `<div class="cung ${c.good ? 'good' : 'bad'}"><b>${i + 1}</b><span>${c.n}</span></div>`).join('')}</div><div class="cap small">${CUNG.map((c) => `${c.n}: ${c.y}`).join(' · ')}</div><div class="cap small">Chữ đỏ là cung tốt, chữ đen là cung xấu.</div></div>` }),
  soGo: (S, p) => bookPage('Sổ gỗ', WOODBOOK, p),
  socai: (S, p) => bookPage('Sổ cái của Khải', LEDGER, p, 'ledger'),
  anh: () => ({ html: '<div class="photo"><div class="ph"><div class="man a"></div><div class="man b"></div></div><p>Khải và tôi, trước ngôi nhà mới. Năm 1946.</p></div>' }),
};

const CHAPTERS = {
  1: { name: 'Nhà mới', goal: 'Đo lại ba chỗ trước khi giao nhà: cửa chính, bếp, giường. Rồi báo Khải ở sân.' },
  2: { name: 'Ba lần đòi công', goal: 'Đếm đủ số gỗ lim trong nhà: cột gian thờ, xà trên gác, bộ cửa, gỗ dư ngoài sân. Rồi nói với Khải.',
    start: async (G) => {
      await G.cine(['Lần thứ nhất, Khải bảo: để qua mùa gặt.', 'Lần thứ hai, Khải bảo: để qua rằm.', 'Lần thứ ba, tháng Chạp, nhà tôi hết gạo.']);
      await G.go('san', 420);
      await G.say([ME, 'Ông Khải. Tôi tới xin bốn mươi đồng tiền công.'], [KHAI, 'Công gì? Mày ăn bớt lim của tao. Cột nhà nghe rỗng.'],
        [ME, 'Gỗ ông giao bao nhiêu, tôi dựng bấy nhiêu. Tôi có ghi sổ.'], [KHAI, 'Vậy vào mà đếm. Đếm không đủ thì đừng có vác mặt tới đây.']);
      G.give('soGo');
    } },
  3: { name: 'Đêm hai mươi ba', goal: 'Đêm đưa ông Táo. Nói chuyện với Hạnh, đưa con trâu gỗ cho con, rồi đi vay gạo bên kia sông.',
    start: async (G) => { await G.go('nhasau', 1500); } },
  4: { name: 'Đêm mưa', goal: 'Vào nhà Khải. Món thứ nhất trên gác, món thứ hai ở ngạch cửa, món thứ ba trong gối.',
    start: async (G) => {
      await G.cine(['Đêm sau, trời mưa.', 'Tôi biết ngôi nhà đó hơn người đang ngủ trong nó.']);
      await G.go('sanmua', 300);
      await G.say([ME, 'Nhà tôi dựng. Từng cái mộng, từng cái chốt.'], [ME, 'Bảy chỗ. Tôi đã nghĩ suốt từ bến sông về đây.']);
    } },
  5: { name: 'Người trong nhà', goal: 'Cái bát dưới tro bếp. Hình nhân trong rương đồ nghề ở nhà kho. Cọc tre ngoài vườn sau.',
    start: async (G) => { await G.say([ME, 'Ba món rồi. Tay tôi hết run từ lúc nào không biết.'], [ME, 'Còn cái bếp. Còn đồ nghề của tôi. Còn mảnh vườn sau.']); } },
  6: { name: 'Bến sông', goal: 'Ra bến sông qua lối vườn sau. Trước khi đi, còn một chuyện trong buồng, chỗ thằng bé nằm.',
    start: async (G) => { await G.say([ME, 'Sáu món. Món thứ bảy không phải là đồ vật.'], [ME, 'Trong túi tôi vẫn còn con trâu gỗ cháy sém.']); } },
};

const INTRO = [
  'Quảng Nam. Năm Bính Tuất, 1946.',
  'Tôi là Sáu, thợ cả ở xóm mộc bên sông.',
  'Tôi dựng nhà cho người ta suốt mười bảy năm. Chưa nhà nào tôi dựng mà có chuyện.',
  'Cho tới ngôi nhà này.',
];

// Mỗi kết có một đoạn chơi được (begin → các điểm bấm có G.fin()), rồi mới tới tranh kết (lines; {img} đổi tranh nền).
const ENDINGS = {
  du: { title: 'Đủ bảy', tag: 'Kết thúc 1/3 · Không đường gỡ', sfx: 'bell',
    goal: 'Ngôi nhà, nhiều năm sau. Xem những tấm ảnh trên bàn thờ, rồi tìm đường ra.',
    begin: async (G) => {
      G.sfx('drip');
      await G.cine(['Tôi ném cây thước xuống sông. Không để lại một chữ nào.', 'Rồi tôi bước theo nó.', 'Tôi tưởng vậy là hết.']);
      G.empty(); await G.go('gtsau', 1500);
      await G.say([ME, 'Gian thờ. Sao tôi lại đứng ở đây?'], [ME, 'Có tấm ảnh mới trên bàn thờ.']);
    },
    lines: [
      { img: 'giantho', t: 'Một. Trên gác. Hai. Ngạch cửa. Ba. Cái gối.' },
      'Bốn. Tro bếp. Năm. Cái rương. Sáu. Mảnh vườn.',
      { img: 'end_du', t: 'Bảy. Chỗ tôi nằm.' },
      'Tôi muốn nói cho ai đó nghe cách gỡ. Nhưng cây thước ở dưới đáy sông, và nhà không còn người.',
      'Nên tôi đếm lại từ đầu.',
    ], text: 'Món thứ bảy khoá cả nhà Khải lẫn người đặt nó. Sáu dựng ngôi nhà chắc tới mức chính ông cũng không ra được.' },
  buong: { title: 'Buông tay', tag: 'Kết thúc 2/3 · Biệt xứ', sfx: 'wood',
    goal: 'Gỡ đủ sáu món trước khi trời sáng: gác, ngạch cửa, gối, tro bếp, rương ở nhà kho, vườn sau.',
    begin: async (G) => {
      await G.say([ME, 'Không.'], [ME, 'Hạnh mà thấy tôi lúc này, Hạnh sẽ không nhận ra.']);
      await G.go('vuon', 260); await G.say([ME, 'Sáu món. Phải gỡ hết trước khi nhà này thức dậy.']);
    },
    lines: [
      { img: 'end_buong', t: 'Tôi đốt hết bên đường. Chỉ giữ lại lọn tóc.' },
      'Tôi đi về phía nam. Ở đâu người ta cũng cần dựng nhà.',
      'Cứ đêm hai mươi ba tháng Chạp, tôi gọt một con trâu gỗ để ngoài hiên, rắc quanh nó một lớp tro bếp.',
      'Mười chín năm, sáng ra lớp tro vẫn phẳng.',
      { img: 'fin_hien', t: 'Năm thứ hai mươi, trên lớp tro có dấu chân. Nhỏ, đi chân trần.', sfx: 'sigh' },
      'Dấu chân đứng cạnh con trâu một lúc. Rồi đi vào nhà.',
      'Đêm đó tôi để cửa mở.',
    ], text: 'Không ai trả nợ cho Sáu, cũng không ai xin lỗi ông. Nhưng nhà Khải ngủ yên, và có người tìm được đường về với ông.' },
  khac: { title: 'Bảy câu khắc', tag: 'Kết thúc 3/3 · Kết thật', sfx: 'knock3',
    goal: 'Khắc bảy câu lên mặt sau cây thước, bên vách bếp. Rồi trở ra bến sông.',
    begin: async (G) => {
      await G.say([ME, 'Tôi không tha cho Khải.'], [ME, 'Nhưng thằng bé ngủ trong kia chưa nợ ai cái gì. Phải có một con đường cho nó.']);
      await G.go('bep', 1500); await G.say([ME, 'Khắc ở đây, bên vách bếp. Xong thì treo luôn lên đó, để người nhà này còn thấy.']);
    },
    lines: [
      { img: 'fin_xuong', t: 'Sáng ra, người làng thấy một hàng dấu chân bùn đi hết cây cầu ván.', sfx: 'row' },
      'Không có dấu nào quay về.',
      'Có người nói đã thấy chiếc xuồng giữa sông. Trên xuồng ba người, và có tiếng con nít cười.',
      { img: 'end_khac', t: 'Cây thước nằm trên vách bếp năm mươi hai năm. Mặt sau nhẵn trơn, không ai thấy chữ.' },
      'Tới một đêm mưa, có người cầm đèn bước vào, và chịu đưa tay lấy nó xuống.',
      { t: '“Một — chỗ cao nhất, nơi mày nằm nghe mưa.”', sfx: 'count' },
    ], text: 'Sáu để lại đường gỡ cho người chịu đi tìm. Người đó tên Minh, cháu nội của Khải. Chuyện của Minh là Bùa Lỗ Ban phần 1.' },
};
// Khắc xong câu nào, ông nhớ lại chuyện của câu đó.
const CARVE_NOTES = [
  'Đêm mưa đầu tiên trong nhà mới của tôi, Hạnh cũng nằm nghe, rồi nói: nhà mình không dột.',
  'Thằng nhỏ hay vấp ngạch cửa. Vấp xong nó đánh cái ngạch.',
  'Tóc Hạnh thơm mùi khói bếp.',
  'Cái bát mẻ, nó không cho ai ăn chung.',
  'Mười bảy năm cầm đục. Đây là chữ cuối cùng tôi khắc.',
  'Con trai Khải ngủ há miệng. Con tôi cũng vậy.',
  'Tôi không định về nữa.',
];
const choiceNote = (G) => (G.flag('cho_ngua') ? 'Con trâu gỗ đang nằm cạnh thằng bé.' : 'Trong túi còn con trâu gỗ cháy sém.');
const choiceBlock = (G, k) => (k === 'khac' && !G.flag('cho_ngua') ? 'Khắc cho ai? Tôi còn chưa dám nhìn mặt thằng bé trong buồng. Con trâu gỗ vẫn còn trong túi tôi.' : null);

// ---------- helpers cho kịch bản ----------
const undo = (G, n) => G.fin() === 'buong' && !G.flag('r' + n);
async function undone(G, n) {
  G.set('r' + n); const left = [1, 2, 3, 4, 5, 6].filter((k) => !G.flag('r' + k)).length;
  if (left === 4 || left === 2) { G.sfx('rooster'); await G.wait(1500); await G.say([ME, left === 4 ? 'Gà gáy lần thứ nhất.' : 'Gà gáy lần thứ hai. Trời đang xám dần.']); }
  if (left) return G.hint(`Còn ${left} món phải gỡ.`);
  G.sfx('rooster'); await G.wait(1200);
  await G.say([ME, 'Đủ sáu. Nhà này lại là một ngôi nhà, như hôm tôi giao nó.'], [ME, 'Bốn mươi đồng, tôi không đòi nữa. Hai mẹ con thì không ai trả được.']);
  await G.finish('buong');
}
const ch = (G) => G.ch();
const out = (G) => (ch(G) >= 4 ? 'sanmua' : 'san');
const COMBOS = { // khoá: hai id xếp theo bảng chữ cái
  'dao+goChay': async (G) => { G.drop('goChay'); G.sfx('wood'); await G.wait(500); G.give('quanTai');
    await G.say([ME, 'Khúc cột nhà tôi. Tôi khoét nó thành một cỗ quan tài bằng bàn tay.'], [ME, 'Gỗ cháy rồi mà vẫn thơm.']); await ready3(G); },
  'dao+tre': async (G) => { G.drop('tre'); G.sfx('creak2'); await G.wait(500); G.give('coc');
    await G.say([ME, 'Tôi vót nhọn đoạn tre, quấn giấy bùa vàng quanh thân.']); await ready3(G); },
};
async function ready3(G) { // đủ đồ ở xóm mộc thì sang chương 4
  if (['quanTai', 'dinh', 'toc', 'bat', 'coc', 'nguaChay'].every((i) => G.has(i))) {
    await G.say([TU, 'Sáu. Lính đồn Bến Đá kéo tới lúc nửa đêm. Có người báo xóm mình chứa người.'], [ME, 'Ai báo?'], [TU, 'Nhà nào mới có lính tới uống rượu mừng, thì nhà đó.'], [ME, '…']);
    await G.chapter(4);
  }
}
async function placed(G, k) {
  G.set(k); G.sfx('count'); await G.wait(500);
  if (ch(G) === 4 && ['p1', 'p2', 'p3'].every(G.flag)) return G.chapter(5);
  if (ch(G) === 5 && ['p4', 'p5', 'p6'].every(G.flag)) {
    await G.go('sanmua', 700); G.sfx('door'); G.set('lanh_ra'); await G.wait(700);
    await G.say([ME, 'Cửa mở. Chị Lành đứng trên hiên, tay che ngọn đèn.'], [LANH, '…Thầy Sáu?'], [ME, 'Tôi đứng yên. Mưa chảy từ tóc xuống mắt.'],
      [LANH, 'Tôi nghe chuyện xóm mộc rồi. Chị Hạnh… thằng nhỏ…'], [LANH, 'Bốn mươi đồng, tôi sẽ để dành. Bao lâu tôi cũng để dành.'],
      [ME, 'Chị không hỏi tôi đang làm gì. Chị cũng không kêu ai.'], [LANH, 'Thầy đi đi, trước khi nhà tôi dậy.']);
    G.sfx('door'); await G.wait(400); G.unset('lanh_ra');
    return G.chapter(6);
  }
}
const measured = async (G, k) => { G.set(k); G.sfx('wood'); if (['d1', 'd2', 'd3'].every(G.flag)) await G.say([ME, 'Cả ba chỗ đều vào cung đỏ. Ra báo ông Khải được rồi.']); };
const beamMiss = async (G) => { G.sfx('locked'); await G.say([ME, 'Không phải. Xem lại cây thước đã.']); };

const ROOMS = {
  san: {
    name: 'Sân nhà mới', bg: 'san', dark: 0.12, floor: 985, minX: 140, maxX: 1780, startX: 420, amb: 'outside', step: 'dirt', ph: 330, fog: 0, out: true,
    onEnter: async (G) => {
      if (G.flag('intro_san')) return; G.set('intro_san');
      await G.say([ME, 'Ngôi nhà rường xong rồi. Ba gian hai chái, gỗ lim, mộng khít không lọt sợi tóc.'],
        [KHAI, 'Thầy Sáu đo lại lần chót cho tôi yên tâm. Cửa chính phải vào cung công danh. Bếp phải vào cung tiền của. Giường thì cung tình nghĩa.'],
        [ME, 'Ông cứ để tôi.'], ['', 'Bấm vào cây thước ở thanh dưới để xem tám cung.']);
    },
    spots: [
      { id: 'khai', name: 'Ông Khải', x: 1180, y: 640, w: 170, h: 340, wx: 1060,
        act: async (G) => {
          if (ch(G) === 1) {
            if (!['d1', 'd2', 'd3'].every(G.flag)) return G.say([KHAI, 'Đo xong cả ba chỗ hẵng nói. Cửa, bếp, giường.']);
            await G.say([ME, 'Xong cả rồi, ông Khải.'], [KHAI, 'Khéo lắm. Đứng vào đây, tôi mướn thợ chụp một tấm làm kỷ niệm.']);
            G.sfx('match'); G.flicker(); await G.wait(500); await G.read('anh');
            await G.say([ME, 'Còn bốn mươi đồng tiền công…'], [KHAI, 'Ngày vui, nhắc tiền làm gì. Để qua mùa gặt.']);
            return G.chapter(2);
          }
          await G.say([KHAI, 'Sao? Mày đếm được bao nhiêu súc lim?']);
          G.openWheels({ title: 'Số gỗ lim', sub: 'Cộng hết những chỗ đã đếm: cột, xà, bộ cửa, gỗ dư.', values: DIGITS, code: [4, 8], ok: ROOMS.san.onCount });
        } },
      { id: 'cua', name: 'Cửa chính', x: 590, y: 540, w: 240, h: 270, wx: 710, door: true, arrow: 'up',
        act: async (G) => {
          if (!G.flag('d1')) {
            await G.say([ME, 'Cửa chính. Khải muốn cung công danh.']);
            return G.openBeam({ title: 'Khung cửa chính', sub: 'Mép cửa phải rơi vào cung công danh. Đếm từ đầu thước (trái).', answer: 4, wrong: beamMiss,
              ok: async (G) => { await G.say([ME, 'Cung Quan. Cái chốt kín tôi cũng giấu đúng vạch này, chỉ thợ mới biết.']); await measured(G, 'd1'); } });
          }
          if (ch(G) === 2 && !G.flag('g3')) { G.set('g3'); await G.say([ME, 'Bộ cửa với ngạch: năm súc.']); }
          G.sfx('door'); return G.go('giantho', 960);
        } },
      { id: 'goDu', name: 'Gỗ xếp ngoài sân', x: 40, y: 900, w: 390, h: 150, wx: 330,
        act: async (G) => { if (ch(G) === 2) { G.set('g4'); return G.say([ME, 'Gỗ dư, còn nguyên dấu mực của tôi: ba súc.']); } await G.say([ME, 'Lim dư. Của chủ thì để lại cho chủ.']); } },
      { id: 'gieng', name: 'Giếng', x: 1580, y: 680, w: 260, h: 290, wx: 1500,
        act: async (G) => { G.sfx('drip'); await G.say([ME, 'Giếng mới đào. Nước trong, ngọt.']); } },
    ],
    draw: (G) => G.npc('npc_khai', 1265, 335, -1),
    onCount: async (G) => {
      await G.say([ME, 'Cột mười sáu. Xà hai mươi bốn. Cửa năm. Dư ba. Bốn mươi tám súc, đúng số ông giao.'], [KHAI, '…'],
        [KHAI, 'Mày là thợ, mày nói sao chẳng được. Đồ nghề của mày tao giữ. Hết chuyện.'], [ME, 'Không có đồ nghề thì tôi lấy gì mà sống?'],
        [KHAI, 'Khoá nhà kho tao đặt đúng năm dựng nhà, cho mày nhớ. Về đi!']);
      G.sfx('slam'); await G.wait(900); G.drop('soGo');
      await G.say([ME, 'Tôi đứng giữa sân tới tối. Không ai mở cửa.'], [LANH, 'Thầy Sáu… thầy cầm đỡ gói gạo này. Đừng để nhà tôi thấy.']);
      G.give('goiGao'); await G.chapter(3);
    },
  },

  sanmua: {
    name: 'Sân, đêm mưa', bg: 'san_mua', dark: 0.42, floor: 985, minX: 140, maxX: 1790, startX: 300, amb: 'rain', step: 'mud', ph: 330, fog: 0.5, out: true, rain: true,
    spots: [
      { id: 'cuaDem', name: 'Cửa chính', x: 660, y: 480, w: 280, h: 340, wx: 800, door: true, arrow: 'up',
        act: async (G) => {
          if (G.flag('cua_dem')) { G.sfx('door'); return G.go('giantho', 960); }
          await G.say([ME, 'Cài then trong. Nhưng cái chốt kín thì chỉ mình tôi biết.']);
          G.openBeam({ title: 'Chốt kín trên khung cửa', sub: 'Tôi đã giấu nó ở đúng cung của cửa chính. Vạch thứ mấy?', answer: 4,
            wrong: async (G) => { G.sfx('locked'); await G.say([ME, 'Không phải. Ngày giao nhà, Khải đòi cửa chính vào cung công danh.']); },
            ok: async (G) => { G.set('cua_dem'); G.sfx('unlock'); await G.say([ME, 'Chốt trượt ra, không một tiếng động. Tôi làm nó êm như vậy.']); } });
        } },
      { id: 'gieng', name: 'Giếng', x: 1452, y: 740, w: 340, h: 220, wx: 1400, act: async (G) => { G.sfx('drip'); await G.say([ME, 'Nước giếng dâng lên gần miệng. Đen kịt.']); } },
      { id: 'raKho', name: 'Nhà kho', x: 1810, y: 560, w: 110, h: 360, wx: 1780, door: true, cond: (G) => ch(G) >= 5,
        act: async (G) => {
          if (G.flag('kho_mo')) { G.sfx('door'); return G.go('kho', 420); }
          G.sfx('locked'); await G.say([ME, 'Ổ khoá bốn vòng số. “Đúng năm dựng nhà, cho mày nhớ.”']);
          G.openWheels({ title: 'Ổ khoá nhà kho', sub: 'Bốn vòng số bằng đồng.', values: DIGITS, code: SHED_CODE, ok: async (G) => { G.set('kho_mo'); G.sfx('unlock'); await G.say([ME, 'Tôi nhớ chứ.']); } });
        } },
      { id: 'raVuon', name: 'Lối ra vườn sau', x: 0, y: 560, w: 115, h: 420, wx: 160, door: true, cond: (G) => ch(G) >= 5, act: (G) => G.go('vuon', 1660) },
    ],
    draw: (G) => { if (G.flag('lanh_ra')) G.npc('npc_lanh', 800, 300, -1); },
  },

  giantho: {
    name: 'Gian thờ', bg: 'giantho', dark: 0.6, floor: 985, minX: 200, maxX: 1720, startX: 960, amb: 'inside', step: 'wood', ph: 340, fog: 0,
    onEnter: async (G) => {
      if (!G.has('denSang')) { await G.say([LANH, 'Thầy cầm cây đèn này mà soi. Trong nhà tối rồi.']); G.give('denSang'); await G.say([ME, 'Cảm ơn chị. Bếp bên trái, buồng bên phải.']); }
      if (ch(G) === 4 && !G.flag('intro_gt4')) { G.set('intro_gt4'); G.sfx('creak'); await G.wait(600); await G.say([ME, 'Mùi rượu. Khải ngủ say ở chái bên kia.'], [ME, 'Có cuốn sổ để quên trên bàn thờ.']); }
    },
    spots: [
      { id: 'banthoto', name: 'Bàn thờ', x: 810, y: 540, w: 300, h: 360, wx: 960,
        act: async (G) => {
          if (ch(G) >= 4 && !G.flag('read_so4')) { G.set('read_so4'); await G.read('socai');
            return G.say([ME, '“Đã báo lính đồn Bến Đá.”'], [ME, '“Hết nợ.”'], [ME, 'Tôi đọc lại ba lần. Chữ Khải viết rất đẹp.']); }
          await G.say([ME, ch(G) >= 4 ? 'Hương vẫn cháy. Nhà này còn người để thắp hương.' : 'Bàn thờ gỗ gụ, tôi chạm mất hai tháng.']);
        } },
      { id: 'cot', name: 'Cột gian thờ', x: 585, y: 200, w: 75, h: 690, wx: 700, cond: (G) => ch(G) <= 2,
        act: async (G) => { if (ch(G) === 2) { G.set('g1'); return G.say([ME, 'Cột lớn cột nhỏ, đủ mười sáu cây. Mười sáu súc.']); } await G.say([ME, 'Cột lim, gõ nghe đặc như đá.']); } },
      { id: 'ngach', name: 'Ngạch cửa', x: 560, y: 905, w: 800, h: 75, wx: 960, cond: (G) => ch(G) >= 4 && !G.flag('p2'),
        act: async (G) => (G.has('dinh') ? G.useOn('dinh', 'ngach') : G.say([ME, 'Ngạch cửa. Ai ra vào cũng phải bước qua.'])),
        use: { dinh: async (G) => {
          if (!G.flag('p1')) return G.say([ME, 'Phải theo thứ tự. Món đầu tiên nằm chỗ cao nhất.']);
          G.drop('dinh'); G.sfx('wood'); await G.wait(500);
          await G.say([ME, 'Tôi đóng cây đinh từ dưới lên, mũi chĩa ngược.'], [ME, 'Nhà tôi cũng có ngạch cửa. Thằng nhỏ hay vấp ở đó.']);
          await placed(G, 'p2'); } } },
      { id: 'ngachGo', name: 'Ngạch cửa', x: 560, y: 905, w: 800, h: 75, wx: 960, cond: (G) => undo(G, 2),
        act: async (G) => { G.sfx('wood'); await G.say([ME, 'Tôi nhổ cây đinh, miết phẳng thớ gỗ bằng ngón tay.'], [ME, 'Thằng Tâm có vấp thì cũng chỉ vấp thôi.']); return undone(G, 2); } },
      { id: 'raBep', name: 'Ra bếp', x: 60, y: 430, w: 200, h: 490, wx: 250, door: true, act: (G) => G.go('bep', 1620) },
      { id: 'raBuong', name: 'Vào buồng', x: 1680, y: 430, w: 200, h: 490, wx: 1690, door: true, act: (G) => G.go('buong', 260) },
      { id: 'raSan', name: 'Ra sân', x: 1400, y: 770, w: 240, h: 170, wx: 1520, door: true, always: true, arrow: 'down', act: (G) => { G.sfx('door'); return G.go(out(G), 880); } },
    ],
  },

  bep: {
    name: 'Bếp', bg: 'bep', dark: 0.6, floor: 955, minX: 170, maxX: 1700, startX: 1620, amb: 'inside', step: 'dirt', ph: 330, fog: 0,
    spots: [
      { id: 'cho', name: 'Bếp củi', x: 430, y: 670, w: 490, h: 225, wx: 680,
        act: async (G) => {
          if (!G.flag('d2')) return G.openBeam({ title: 'Bệ bếp', sub: 'Khải muốn bếp vào cung tiền của. Vạch thứ mấy?', answer: 0, wrong: beamMiss,
            ok: async (G) => { await G.say([ME, 'Cung Tài. Nhà này sẽ không thiếu ăn.']); await measured(G, 'd2'); } });
          if (undo(G, 4)) { G.sfx('bowl'); await G.say([ME, 'Tôi bới tro, lật cái bát lên. Phủi sạch, đặt ngay ngắn cạnh bếp.'], [ME, 'Bát ngửa là nhà còn người ăn cơm.']); return undone(G, 4); }
          if (G.has('bat') && ch(G) >= 4) return G.useOn('bat', 'cho');
          await G.say([ME, 'Ba ông đầu rau. Tro còn ấm.']);
        },
        use: { bat: async (G) => {
          if (ch(G) < 5) return G.say([ME, 'Chưa. Phải xong ba món đầu đã.']);
          G.drop('bat'); G.sfx('bowl'); await G.wait(500);
          await G.say([ME, 'Cái bát thằng nhỏ hay ăn. Tôi úp nó xuống tro, vun lại cho kín.'], [ME, 'Bát úp là nhà không còn ai ăn cơm. Như nhà tôi.']);
          await placed(G, 'p4'); } } },
      { id: 'vach', name: 'Vách bếp', x: 1000, y: 330, w: 270, h: 200, wx: 1130, cond: (G) => G.fin() === 'khac' && !G.flag('treo'),
        act: async (G) => { await G.say([ME, 'Mặt sau cây thước còn trống. Tôi lấy con dao khắc ra.']); G.openCarve(ROOMS.bep.onCarved); } },
      { id: 'lu', name: 'Lu gạo', x: 985, y: 610, w: 160, h: 245, wx: 1060, act: async (G) => G.say([ME, 'Lu gạo đầy tới miệng.'], ...(ch(G) >= 2 ? [[ME, 'Đầy tới miệng.']] : [])) },
      { id: 'thang', name: 'Thang lên gác', x: 1285, y: 200, w: 220, h: 700, wx: 1390, door: true, arrow: 'up',
        act: async (G) => (ch(G) === 1 ? G.say([ME, 'Trên gác không có gì phải đo.']) : G.go('gac', 620)) },
      { id: 'raGT', name: 'Về gian thờ', x: 1630, y: 340, w: 180, h: 600, wx: 1680, door: true, act: (G) => G.go('giantho', 260) },
    ],
    draw: (G, ctx) => { if (G.flag('treo')) G.drawRuler(ctx, 1010, 420, 240); },
    onCarved: async (G) => {
      G.drop('thuoc'); G.set('treo'); G.sfx('wood'); await G.wait(700);
      await G.say([ME, 'Khắc xong, chữ chìm vào gỗ. Chỉ người chịu đi tìm mới thấy.'], [ME, 'Tôi nghe tiếng chèo ngoài bến.'], [ME, 'Giờ này làm gì có đò.']);
      G.sfx('row'); await G.go('bensang', 1620);
    },
  },

  buong: {
    name: 'Buồng', bg: 'buong', dark: 0.6, floor: 975, minX: 200, maxX: 1760, startX: 260, amb: 'inside', step: 'wood', ph: 340, fog: 0,
    draw: (G) => {
      if (ch(G) < 4) return;
      G.pic('lanh_ngu', 540, 742, 410); G.pic('tam_ngu', 1062, 799, 148);
      if (G.flag('cho_ngua')) G.pic('i_trauchay', 1112, 776, 38, 0.9);
      for (const [x, y, w, h] of [[1046, 733, 18, 90], [1062, 742, 150, 13], [1082, 750, 9, 60], [1108, 750, 9, 60], [1134, 750, 10, 60], [1160, 750, 10, 60], [1186, 750, 9, 60], [1211, 731, 18, 90]]) G.front(x, y, w, h); // cọc, thanh ngang và song tre phía trước nôi
    },
    onEnter: async (G) => {
      if (ch(G) >= 4 && !G.flag('intro_b4')) { G.set('intro_b4'); await G.say([ME, 'Chị Lành ngủ, quay mặt vào vách. Thằng Tâm nằm cái nôi bên cạnh.'], [ME, 'Tôi nín thở.']); }
    },
    spots: [
      { id: 'giuong', name: 'Giường', x: 450, y: 330, w: 550, h: 560, wx: 730,
        act: async (G) => {
          if (!G.flag('d3')) return G.openBeam({ title: 'Chân giường', sub: 'Khải muốn giường vào cung tình nghĩa. Vạch thứ mấy?', answer: 3, wrong: beamMiss,
            ok: async (G) => { await G.say([ME, 'Cung Nghĩa.'], [ME, 'Ván sàn quanh giường tám tấm. Tấm thứ bảy tôi đóng bằng chốt tre nên không kêu. Bảy tấm kia thì kêu.']); await measured(G, 'd3'); } });
          if (ch(G) === 4 && !G.flag('p3') && G.has('toc')) return G.useOn('toc', 'giuong');
          if (undo(G, 3)) {
            G.sfx('page'); await G.say([ME, 'Tôi tháo đường may, lấy lọn tóc của Hạnh ra.'], [LANH, '…Thầy quay lại.'], [ME, 'Tôi lấy lại đồ của tôi. Chị cứ ngủ đi.'],
              [LANH, 'Dưới gối có bảy đồng. Của tôi, không phải của nhà tôi. Thầy cầm đi đường.'], [ME, 'Tôi không cầm. Cầm rồi thì thành ra hết nợ.'], [LANH, '…'], [LANH, 'Vậy thì tôi nhớ. Tôi nhớ giùm cho cả nhà này.']);
            return undone(G, 3); }
          if (ch(G) >= 6) return G.say([ME, 'Chị Lành quay mặt vào vách. Tôi biết chị còn thức.']);
          await G.say([ME, ch(G) >= 4 ? 'Hai cái gối. Tôi không nhìn lâu.' : 'Giường gụ, chạm hoa mai.']);
        },
        use: { toc: async (G) => {
          if (!G.flag('p2')) return G.say([ME, 'Phải theo thứ tự. Trên gác, rồi ngạch cửa, rồi mới tới đây.']);
          await G.say([ME, 'Phải bước tới sát giường mà không ai thức. Chỉ có một tấm ván không kêu.']);
          G.openBeam({ title: 'Ván sàn cạnh giường', sub: 'Tám tấm ván. Đặt chân lên tấm nào?', answer: 6,
            wrong: async (G) => { G.sfx('creak2'); await G.wait(800); await G.say([LANH, '…Ai đó?'], [ME, 'Tôi đứng im rất lâu, tới khi hơi thở của chị đều lại.'], [ME, 'Tấm đóng bằng chốt tre. Tấm thứ bảy.']); },
            ok: async (G) => { G.drop('toc'); G.sfx('page'); await G.wait(500);
              await G.say([ME, 'Tôi tách đường may, nhét lọn tóc của Hạnh vào giữa lớp trấu, rồi khâu lại.'], [ME, 'Hạnh, em nằm đây. Đừng để họ quên em.']); await placed(G, 'p3'); } });
        } } },
      { id: 'noi', name: 'Chỗ thằng bé nằm', x: 1010, y: 665, w: 225, h: 230, wx: 1290, cond: (G) => ch(G) >= 4,
        act: async (G) => {
          if (G.flag('cho_ngua')) return G.say([ME, 'Nó ngủ, tay nắm con trâu gỗ.']);
          if (ch(G) >= 6) return G.useOn('nguaChay', 'noi');
          await G.say([ME, 'Thằng Tâm, năm tuổi. Tôi không dám nhìn mặt nó.']);
        },
        use: { nguaChay: async (G) => {
          if (ch(G) < 6) return G.say([ME, 'Không. Con trâu này là của con tôi.']);
          await G.say([ME, 'Tôi cúi xuống nhìn. Nó ngủ há miệng, y như thằng nhỏ nhà tôi.'], [ME, 'Tôi đặt con trâu cháy sém bên cạnh gối. Nó quờ tay, nắm lấy, vẫn ngủ.']);
          G.drop('nguaChay'); G.set('cho_ngua'); G.sfx('sigh'); await G.wait(900);
          await G.say([ME, 'Nó chưa nợ ai cái gì.']); } } },
      { id: 'raGT2', name: 'Về gian thờ', x: 70, y: 350, w: 280, h: 500, wx: 260, door: true, act: (G) => G.go('giantho', 1650) },
    ],
  },

  gac: {
    name: 'Gác', bg: 'gac', dark: 0.66, floor: 940, minX: 600, maxX: 1760, startX: 620, amb: 'attic', step: 'wood', ph: 300, fog: 0,
    spots: [
      { id: 'xa', name: 'Xà nhà', x: 1020, y: 375, w: 520, h: 90, wx: 1240, cond: (G) => ch(G) === 2,
        act: async (G) => { G.set('g2'); await G.say([ME, 'Xà, kèo, đòn tay. Đếm theo dấu mực: hai mươi bốn súc.']); } },
      { id: 'cotCai', name: 'Cột cái', x: 910, y: 300, w: 100, h: 590, wx: 850,
        act: async (G) => {
          if (ch(G) < 4) return G.say([ME, 'Cây cột cái, thẳng nhất trong bốn mươi tám súc.']);
          if (undo(G, 1)) { G.sfx('creak2'); await G.say([ME, 'Tôi nạy miếng nêm, lấy cỗ quan tài ra. Cái hốc còn lại, tôi trám bằng mùn cưa.'], [ME, 'Cột này đỡ nổi mái nhà thêm trăm năm.']); return undone(G, 1); }
          if (G.flag('p1')) return G.say([ME, 'Khít rồi. Không ai thấy được mép gỗ.']);
          return G.useOn('quanTai', 'cotCai');
        },
        use: { quanTai: async (G) => {
          await G.say([ME, 'Chỗ cao nhất trong nhà. Đêm mưa nằm đây nghe rõ từng giọt.'], [ME, 'Tôi khắc tám vạch từ chân cột lên. Món này phải vào cung mất mát.']);
          G.openBeam({ title: 'Cột cái', sub: 'Tám vạch, đếm từ chân cột (trái) lên. Đục hốc ở cung mất mát.', answer: 5,
            wrong: async (G) => { G.sfx('whisper'); G.flicker(); await G.say([ME, 'Không phải cung đó. Cung mất mát trên thước là cung nào?']); },
            ok: async (G) => { G.drop('quanTai'); G.sfx('wood'); await G.wait(600); await G.say([ME, 'Cung Kiếp. Tôi đặt cỗ quan tài vào hốc, nêm miếng gỗ lại.'], [ME, 'Một.']); await placed(G, 'p1'); } });
        } } },
      { id: 'xuong', name: 'Xuống bếp', x: 150, y: 740, w: 410, h: 240, wx: 610, door: true, arrow: 'down', act: (G) => G.go('bep', 1140) },
    ],
  },

  nhasau: {
    name: 'Nhà Sáu, xóm mộc', bg: 'nhasau', dark: 0.32, floor: 960, minX: 200, maxX: 1740, startX: 1500, amb: 'inside', step: 'dirt', ph: 340, fog: 0,
    onEnter: async (G) => {
      if (G.flag('intro_ns')) return; G.set('intro_ns');
      await G.say([HANH, 'Anh về rồi. Họ có trả không?'], [ME, '…Họ giữ luôn đồ nghề.'], [HANH, 'Thôi, vào nhà cho ấm. Hôm nay đưa ông Táo, em vẫn để phần cơm.']);
    },
    spots: [
      { id: 'hanh', name: 'Hạnh và con', x: 270, y: 640, w: 270, h: 320, wx: 620,
        act: async (G) => {
          if (G.has('goiGao')) { G.drop('goiGao'); return G.say([ME, 'Có gói gạo, chị Lành lén đưa.'], [HANH, 'Chị ấy tốt. Nhưng chừng này không đủ qua Tết đâu anh.'], [HANH, 'Con nó đòi con trâu gỗ anh hứa. Anh để trên bàn thợ đó.']); }
          if (G.has('ngua')) return G.useOn('ngua', 'hanh');
          if (!G.flag('cho_con')) return G.say([HANH, 'Con trâu gỗ, anh để trên bàn thợ đó.']);
          await G.say([HANH, 'Anh sang bên kia sông vay đỡ ít gạo. Đi sớm về sớm.']);
        },
        use: { ngua: async (G) => { G.drop('ngua'); G.set('cho_con'); G.sfx('pickup');
          await G.say([ME, 'Thằng nhỏ ôm con trâu, cười hở mấy cái răng sữa. Nó lên ba.'],
            [HANH, 'Ra Giêng là em tròn ba mươi. Lấy anh mười năm, chưa thấy anh thất hứa với ai.'],
            [HANH, 'Em thêu cái khăn này, có tên em. Anh giữ đi đường cho ấm.'], [HANH, 'Anh sang bên kia sông vay đỡ ít gạo nhé. Đi sớm về sớm.']); } } },
      { id: 'banTho', name: 'Bàn thợ', x: 590, y: 540, w: 390, h: 340, wx: 790,
        act: async (G) => {
          if (!G.flag('got_ngua')) { G.set('got_ngua'); G.give('ngua'); G.give('dao'); return G.say([ME, 'Con trâu gỗ, còn thiếu cái đuôi. Tôi gọt nốt.'], [ME, 'Con dao khắc là thứ duy nhất Khải không giữ.']); }
          await G.say([ME, 'Bàn thợ trống trơn. Chỗ cái bào vẫn còn hằn vết.']);
        } },
      { id: 'raBenDo', name: 'Đi vay gạo', x: 1510, y: 300, w: 290, h: 590, wx: 1640, door: true,
        act: async (G) => {
          if (!G.flag('cho_con')) return G.say([ME, 'Chưa. Phải đưa con trâu cho thằng nhỏ đã.']);
          await G.say([HANH, 'Anh nhớ về trước khi con ngủ.']); G.sfx('door');
          await G.cine(['Tôi vay được ba lon gạo.', 'Đò ra giữa sông thì tôi thấy trời phía xóm mộc đỏ lên.', 'Ông lái đò buông chèo. Không ai nói gì.', 'Tôi về tới nơi khi trời đã xám.']);
          await G.go('xommoc', 1640);
        } },
    ],
    draw: (G) => G.npc('npc_hanh', 400, 300, 1),
  },

  xommoc: {
    name: 'Xóm mộc', bg: 'xommoc', dark: 0.26, floor: 965, minX: 160, maxX: 1760, startX: 1640, amb: 'garden', step: 'dirt', ph: 310, fog: 0.4, out: true,
    onEnter: async (G) => {
      if (G.flag('intro_xm')) return; G.set('intro_xm'); await G.wait(1200);
      await G.say([ME, '…'], [ME, 'Hạnh?'], [ME, 'Không ai trả lời. Cũng không có tiếng chó.'],
        [TU, 'Sáu… Bà con đưa hai mẹ con ra gò rồi. Tụi tao chờ mày không được.'], [ME, 'Tôi bới tro bằng tay.'], ['', 'Tìm những gì còn lại. Bấm con dao rồi bấm một món khác để gọt.']);
    },
    spots: [
      { id: 'khan', name: 'Chỗ cái giường tre', x: 600, y: 700, w: 280, h: 160, wx: 740, cond: (G) => !G.flag('got_toc'),
        act: async (G) => { G.set('got_toc'); G.give('toc'); await G.say([ME, 'Cụ Tư giữ lại cho tôi một lọn tóc của Hạnh.'], [ME, 'Tôi xé cái khăn Hạnh thêu làm khăn tang, buộc lại. Chữ tên em vẫn còn đỏ.']); await ready3(G); } },
      { id: 'nguaDat', name: 'Món đồ chơi dưới đất', x: 1100, y: 840, w: 200, h: 150, wx: 1060, cond: (G) => !G.flag('got_nc'),
        act: async (G) => { G.set('got_nc'); G.give('nguaChay'); await G.wait(700); await G.say([ME, 'Con trâu gỗ. Cháy sém một bên.'], [ME, 'Cái đuôi tôi mới gọt vẫn còn.']); await ready3(G); } },
      { id: 'cotChay', name: 'Cột nhà cháy', x: 340, y: 520, w: 90, h: 390, wx: 470, cond: (G) => !G.flag('got_go'),
        act: async (G) => { G.set('got_go'); G.give('goChay'); G.give('dinh'); await G.say([ME, 'Cột nhà tôi. Tôi bẻ lấy một khúc, và cây đinh cong còn găm trong đó.']); } },
      { id: 'bepCu', name: 'Bếp cũ', x: 1290, y: 670, w: 160, h: 140, wx: 1370, cond: (G) => !G.flag('got_bat'),
        act: async (G) => { G.set('got_bat'); G.give('bat'); await G.say([ME, 'Cái bát của thằng nhỏ. Mẻ miệng, không vỡ.'], [ME, 'Phần cơm của tôi chắc đã nằm trong nồi.']); await ready3(G); } },
      { id: 'treChay', name: 'Bụi tre', x: 30, y: 130, w: 290, h: 280, wx: 220, cond: (G) => !G.flag('got_tre'),
        act: async (G) => { G.set('got_tre'); G.give('tre'); await G.say([ME, 'Bụi tre đầu xóm cháy nửa bên. Tôi chặt một đoạn.']); } },
    ],
  },

  kho: {
    name: 'Nhà kho', bg: 'kho', dark: 0.58, floor: 950, minX: 380, maxX: 1760, startX: 420, amb: 'shed', step: 'dirt', ph: 330, fog: 0,
    spots: [
      { id: 'hop', name: 'Rương đồ nghề', x: 1060, y: 745, w: 255, h: 185, wx: 1000,
        act: async (G) => {
          if (undo(G, 5)) { G.sfx('lid'); await G.say([ME, 'Tôi lấy hình nhân ra. Ba mươi ba vạch, tôi gọt sạch từng vạch.'], [ME, 'Bào, đục, tôi quấn lại trong vải dầu. Lần này tôi vác đi.']); return undone(G, 5); }
          if (G.flag('p5')) return G.say([ME, 'Đồ nghề của tôi. Tôi không cần nữa.']);
          if (G.has('hinhNhan')) return G.useOn('hinhNhan', 'hop');
          await G.say([ME, 'Bào, đục, quấn vải dầu, còn nguyên. Mười bảy năm của tôi.'], [ME, 'Tôi lấy một khúc gỗ, gọt thành hình người. Rồi khắc vạch dọc thân.'], [ME, 'Bao nhiêu vạch? Bằng tuổi Hạnh, cộng với tuổi của con.']);
          G.openWheels({ title: 'Số vạch trên hình nhân', sub: 'Tuổi Hạnh ra Giêng, cộng tuổi thằng nhỏ.', values: DIGITS, code: [3, 3],
            ok: async (G) => { G.sfx('wood'); G.give('hinhNhan'); await G.say([ME, 'Ba mươi ba vạch.'], [ME, 'Hai mẹ con có bấy nhiêu năm. Đàn ông nhà này cũng sẽ có bấy nhiêu.']); } });
        },
        use: { hinhNhan: async (G) => {
          await G.say([ME, 'Tôi đặt hình nhân dưới đáy rương, làm một cái chốt không lỗ chìa.'], [ME, 'Chốt ở cung tai hoạ. Lần này tôi đặt ngược thước: đuôi thước nằm bên trái.']);
          G.openBeam({ title: 'Nắp rương đồ nghề', sub: 'Thước đang đặt ngược như hình. Đóng chốt ngay dưới cung tai hoạ.', flip: true, answer: 1,
            wrong: async (G) => { G.sfx('locked'); await G.say([ME, 'Không khớp. Cung tai hoạ là cung Hại. Tìm chữ Hại trên thước, rồi đóng chốt ngay dưới nó.']); },
            ok: async (G) => { G.drop('hinhNhan'); G.sfx('lid'); await G.wait(500); await G.say([ME, 'Cung Hại. Chốt ăn khít.']); await placed(G, 'p5'); } });
        } } },
      { id: 'raSan2', name: 'Ra sân', x: 40, y: 300, w: 220, h: 600, wx: 400, door: true, act: (G) => { G.sfx('door'); return G.go('sanmua', 1750); } },
    ],
  },

  vuon: {
    name: 'Vườn sau', bg: 'vuon', dark: 0.46, floor: 960, minX: 160, maxX: 1760, startX: 1660, amb: 'rain', step: 'mud', ph: 300, fog: 0.8, out: true, rain: true,
    onEnter: async (G) => {
      if (G.flag('intro_v')) return; G.set('intro_v');
      await G.say([ME, 'Khải đã nhờ thầy địa chọn sẵn ba phần đất cho nhà mình, cắm cọc đá làm dấu.'], [ME, 'Người ta còn sống mà đã có chỗ nằm. Hạnh với con thì nằm chung một manh chiếu.']);
    },
    spots: [
      { id: 'dKhai', name: 'Phần đất của Khải', x: 560, y: 620, w: 240, h: 270, wx: 680, act: (G) => ROOMS.vuon.plot(G, 'Khải'), use: { coc: (G) => ROOMS.vuon.plot(G, 'Khải') } },
      { id: 'dTam', name: 'Phần đất của con trai', x: 840, y: 620, w: 240, h: 270, wx: 960, act: (G) => ROOMS.vuon.plot(G, 'Tâm'), use: { coc: (G) => ROOMS.vuon.plot(G, 'Tâm') } },
      { id: 'dLanh', name: 'Phần đất của Lành', x: 1160, y: 620, w: 240, h: 270, wx: 1260, act: (G) => ROOMS.vuon.plot(G, 'Lành'), use: { coc: (G) => ROOMS.vuon.plot(G, 'Lành') } },
      { id: 'raSan3', name: 'Về sân', x: 1790, y: 700, w: 130, h: 300, wx: 1740, door: true, act: (G) => G.go('sanmua', 200) },
      { id: 'raBen', name: 'Ra bến sông', x: 0, y: 700, w: 140, h: 300, wx: 190, door: true, cond: (G) => ch(G) >= 6, act: (G) => G.go('ben', 1620) },
    ],
    plot: async (G, who) => {
      if (who === 'Tâm' && undo(G, 6)) { G.sfx('dust'); await G.say([ME, 'Tôi nhổ cây cọc. Đất nhão, nó lên dễ hơn lúc đóng xuống.'], [ME, 'Lớn lên đi con. Sống cho lâu.']); return undone(G, 6); }
      if (G.flag('p6')) return G.say([ME, 'Đất đã lấp lại. Mưa xoá hết dấu.']);
      if (who === 'Khải') return G.say([ME, 'Khải thì đã có phần của Khải trong nhà. Chỗ này không cần.']);
      if (who === 'Lành') return G.say([ME, 'Không. Chị đã cho nhà tôi gói gạo.']);
      if (!G.flag('p5')) return G.say([ME, 'Phần đất của thằng bé. Chưa tới lượt. Còn cái rương trong nhà kho.']);
      if (!G.flag('p4')) return G.say([ME, 'Phần đất của thằng bé. Chưa tới lượt. Còn cái bếp.']);
      G.drop('coc'); G.sfx('dust'); await G.wait(700);
      await G.say([ME, 'Khải lấy mất con trai tôi. Tôi đóng cây cọc xuống chỗ con trai Khải sẽ nằm.'], [ME, 'Tới nhát thứ ba thì tôi thấy mình đang khóc.']);
      await placed(G, 'p6');
    },
  },

  ben: {
    name: 'Bến sông', bg: 'ben', dark: 0.42, floor: 900, minX: 440, maxX: 1760, startX: 1620, amb: 'river', step: 'wood', ph: 290, fog: 0.5, path: [[440, 672], [1060, 792], [1240, 880], [1760, 905]], out: true, rain: true, water: true,
    onEnter: async (G) => {
      if (G.flag('intro_ben')) return; G.set('intro_ben');
      await G.say([ME, 'Mưa ngớt. Phía đông có một vệt sáng.'], [ME, 'Sáu món đã nằm yên trong nhà đó. Còn cây thước trong tay tôi.'], ['', 'Ra cuối cầu ván để quyết định. Bạn vẫn có thể quay lại ngôi nhà.']);
    },
    spots: [
      { id: 'xuong', name: 'Chiếc xuồng', x: 110, y: 690, w: 420, h: 200, wx: 560, act: async (G) => G.say([ME, 'Xuồng của ai buộc đây. Mưa đọng nửa khoang.']) },
      { id: 'cau', name: 'Cuối cầu ván', x: 545, y: 600, w: 560, h: 220, wx: 480,
        act: async (G) => { if (G.fin()) return G.say([ME, 'Chưa. Tôi còn việc phải làm trong ngôi nhà kia.']); await G.say([ME, 'Tôi đứng cuối cầu, cầm cây thước. Tám cung, bốn đỏ, bốn đen.'], [ME, 'Món thứ bảy là do tôi chọn.']); G.openChoice(); } },
      { id: 'raVuon2', name: 'Về vườn sau', x: 1780, y: 560, w: 140, h: 400, wx: 1740, door: true, act: (G) => G.go('vuon', 200) },
    ],
  },

  // --- các khu chỉ có trong đoạn kết ---
  gtsau: { // kết "Đủ bảy": Sáu mắc kẹt trong gian thờ, ảnh thờ thêm dần theo năm
    name: 'Gian thờ', bg: 'giantho', dark: 0.5, floor: 985, minX: 200, maxX: 1720, startX: 1500, amb: 'attic', step: 'wood', ph: 340, fog: 0.5, ghost: true,
    photos: [
      { id: 'aKhai', img: 'fin_khai', name: 'Tấm ảnh thứ nhất', x: 700, say: [[ME, 'Khải. Ba mươi ba tuổi. Mới có ba năm.'], [ME, 'Tôi đã muốn thấy cảnh này. Sao tôi không thấy nhẹ đi?']], next: '1974' },
      { id: 'aTam', img: 'fin_tam', name: 'Tấm ảnh thứ hai', x: 834, say: [[ME, 'Ai đây? Tôi không quen người này.'], [ME, '…Cái miệng.'], [ME, 'Thằng Tâm. Nó cũng ba mươi ba.']], next: '1998' },
      { id: 'aLanh', img: 'fin_lanhgia', name: 'Tấm ảnh thứ ba', x: 1000, say: [[ME, 'Chị Lành. Tóc bạc hết rồi.'], [ME, 'Dưới đáy rương của chị có một túi vải. Bốn mươi đồng, đủ. Ghi tên tôi.'], [ME, 'Chị để dành cả đời, mà không biết đem trả ở đâu.']], next: 'Cũng năm đó' },
      { id: 'aMinh', img: 'fin_minh', name: 'Tấm ảnh thứ tư', x: 1134, say: [[ME, 'Đứa cháu nội. Tên Minh.'], [ME, 'Nó đi khắp nhà tìm cách gỡ. Nó lật cả cây thước của tôi trong giấc mơ, mà mặt sau không có chữ nào.'], [ME, 'Tôi đứng ngay cạnh nó. Tôi nói mà nó không nghe.']] },
    ],
    get spots() {
      return this._s || (this._s = [
        ...this.photos.map((p, i) => ({ id: p.id, name: p.name, x: p.x, y: 470, w: 104, h: 134, wx: p.x + 52, cond: (G) => i === 0 || G.flag('s_' + this.photos[i - 1].id),
          act: async (G) => {
            await G.say(...p.say); if (G.flag('s_' + p.id)) return;
            G.sfx('count'); if (p.next) await G.cine([p.next]);
            G.set('s_' + p.id); G.flicker(); G.sfx(p.next ? 'whisper' : 'sigh'); await G.wait(500);
            await G.say(p.next ? [ME, 'Lại thêm một tấm.'] : [ME, 'Hết người rồi. Tôi muốn ra ngoài.']);
          } })),
        { id: 'raNgoai', name: 'Ra sân', x: 1400, y: 770, w: 240, h: 170, wx: 1520, door: true, always: true, arrow: 'down',
          act: async (G) => {
            G.sfx('door'); await G.go('gtsau', 420);
            if (!G.flag('s_aMinh')) return G.say([ME, 'Tôi vừa bước ra sân. Sao vẫn là gian thờ?']);
            await G.say([ME, 'Cửa nào cũng mở vào đây.'], [ME, 'Mộng tôi đóng, khít không lọt sợi tóc.'], [ME, 'Khít quá. Tới tôi cũng không ra được.']);
            await G.finish('du');
          } },
      ]);
    },
    draw(G, ctx) { this.photos.forEach((p, i) => { if (i === 0 || G.flag('s_' + this.photos[i - 1].id)) G.frame(ctx, p.img, p.x, 470, 104, 134); }); },
  },

  bensang: { // kết "Bảy câu khắc": Hạnh và con đợi ở cầu ván
    name: 'Bến sông, gần sáng', bg: 'ben', dark: 0.24, floor: 900, minX: 440, maxX: 1760, startX: 1620, amb: 'dawn', step: 'wood', ph: 290, fog: 1, path: [[440, 672], [1060, 792], [1240, 880], [1760, 905]], out: true, water: true,
    onEnter: async (G) => { if (G.flag('intro_bs')) return; G.set('intro_bs'); await G.say([ME, 'Mưa thưa dần. Trời hửng.'], [ME, 'Có ai ngồi đợi trên cầu.']); },
    draw: (G, ctx) => { // trời hửng: ánh vàng nhạt từ phía sông
      ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(330, 330, 0, 330, 330, 1300); g.addColorStop(0, 'rgba(235,190,130,.55)'); g.addColorStop(0.5, 'rgba(130,120,125,.3)'); g.addColorStop(1, 'rgba(60,75,95,.15)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080); ctx.restore(); G.npc('npc_hanh', 740, 205, 1, 730, 0.86);
    },
    spots: [
      { id: 'doi', name: 'Người đợi trên cầu', x: 640, y: 520, w: 210, h: 215, wx: 900,
        act: async (G) => {
          await G.say([HANH, 'Anh về trễ.'], [ME, '…'], [ME, 'Con ngủ chưa?'], [HANH, 'Chưa. Nó nói đợi cha.'],
            [ME, 'Con trâu của con… anh cho thằng nhỏ trong nhà kia rồi.'], [HANH, 'Thì anh gọt con khác. Giờ mình có thiếu gì thì giờ đâu.'],
            [ME, 'Người ta chưa trả tiền công cho anh.'], [HANH, 'Em biết. Thôi, vào ăn cơm. Em vẫn để phần.']);
          G.sfx('sigh'); await G.wait(700); await G.finish('khac');
        } },
    ],
  },
};

if (typeof module !== 'undefined') module.exports = { ITEMS, ROOMS, CUNG, CHAPTERS, INTRO, ENDINGS, READERS, IMAGES, COMBOS, PORTRAITS };
