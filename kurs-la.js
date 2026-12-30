'use strict';
/* Латынь (LingvoFiber): курс по жизни Горация, от детства в Венузии до «Exegi monumentum».
   Движок заданий общий с хинди и турецким (KENGINE в kurs-hi2.js), формат банков описан там.
   Латынь внутри русского текста выделяется *звёздочками*. Темы лежат в kurs-la1.js и дальше. */
(() => {
const nfc = s => String(s).normalize('NFC').trim();
/* долготы, j, v/u, ё и регистр на проверку не влияют. «й» остаётся буквой: бреве снимаем только с латинских гласных */
const bareLa = s => String(s || '').toLowerCase().normalize('NFD').replace(/([a-z])[\u0304\u0306]+/g, '$1').normalize('NFC').replace(/ё/g, 'е').replace(/æ/g, 'ae').replace(/œ/g, 'oe').replace(/j/g, 'i').replace(/[.!?;:,"“”«»…—–()]/g, ' ').replace(/\s+/g, ' ').trim();
const clean = s => bareLa(s).replace(/v/g, 'u');
const SK = { w: 'Слова' };

const K = window.KURSLA = { L: 'la', of: 'латыни', by: 'По-латыни', by2: 'по-латыни', adj: 'мой латинский текст', ph: 'Quīntus…', folder: 'Курс латыни', rt: 'Маршрут',
  skid: 'tk:lsk', SK, make: () => [], check: (v, q) => ({ ok: q.a.some(a => clean(a) === clean(v)), sk: [], note: '' }), clean, ROUTE: [], SEC: {}, themes: {}, pool: [], _: {},
  about: 'Сюжет идёт через весь курс: жизнь Квинта Горация Флакка от детства в Венузии до славы первого поэта Рима. Грамматика идёт в порядке латинской системы: имя, глагол, синтаксис. Каждая тема опирается на уже пройденное.' };

/* проверка. Порядок слов свободный, но только внутри своей части фразы: «Коза будит Дава, а Дав пугает козу» и наоборот — разные фразы.
   Часть кончается знаком препинания или союзом et, sed, quia, если по обе стороны есть глагол. Предлог стоит при своём имени,
   quoque сразу после своего слова, nōn перед глаголом или перед тем же словом, что в образце, et соединяет те же слова */
const PREP = new Set('in ad per sub e ex cum prope'.split(' ')), CONJ = new Set(['et', 'sed', 'quia']);
const isVerb = w => /[aeiu]n?t$/.test(w) && !/^(et|ut|at|aut|caput|quot|tot)$/.test(w) || w === 'est';
const cut = a => String(a).split(/[.!?;:,«»…—–]+/).map(clean).filter(Boolean).flatMap(p => {
  const out = [[]]; p.split(' ').forEach((w, i, l) => { if (CONJ.has(w) && out[out.length - 1].some(isVerb) && l.slice(i + 1).some(isVerb)) out.push([]); out[out.length - 1].push(w); }); return out; });
const bag = l => l.slice().sort().join(' ');
/* годится ли перестановка X для части P */
const fitsPart = (P, X) => bag(P) === bag(X) && X.every((w, i) => {
  if (i === 0 && CONJ.has(P[0]) && w !== P[0]) return false;
  const k = P.indexOf(w), n = X[i + 1], pn = P[k + 1], pn2 = P[k + 2];
  if (PREP.has(w)) return P.some((v, j) => v === w && (n === P[j + 1] || (P[j + 2] && n === P[j + 2] && !isVerb(n) && X[i + 2] === P[j + 1])));
  if (w === 'quoque') return X[i - 1] === P[k - 1];
  if (w === 'non') return !!n && (n === pn || isVerb(n) || P.includes('est') && P.indexOf('in') < 0 && !isVerb(n) && pn && (n === pn2 || pn === 'est'));
  if (w === 'et' && i > 0 && k > 0) return bag([X[i - 1], n || '']) === bag([P[k - 1], pn || '']);
  return true; });
const fits = (a, x) => { const P = cut(a), X = x.split(' '), go = Q => { let i = 0; return Q.every(p => { const ok = fitsPart(p, X.slice(i, i + p.length)); i += p.length; return ok; }) && i === X.length; };
  if (go(P)) return true; const q = P.findIndex(p => p[0] === 'quia'); return q > 0 && go([P[q], ...P.slice(0, q), ...P.slice(q + 1)]); };   // придаточное с quia может стоять первым
const RU = /[а-я]/i, ENDS = /^(|a|am|ae|as|us|um|o|os|i|is|e|em|es|er|r|rem|rum|ro|x|cem|cis|t|nt|at|et|it|unt|ant|ent)$/;
/* русский ответ: «он спит» = «спит»; можно переписать карточку целиком: «гуляет, ходит» */
const ruAns = v => clean(String(v).replace(/\([^)]*\)/g, ' ')).replace(/^(он|она|оно) /, '');
function check(v, q) {
  const x = clean(v); if (!x) return { ok: false, sk: [], note: '' };
  if (q.a.some(a => clean(a) === x)) return { ok: true };
  if (q.t === 'pick') return { ok: false, sk: [], note: q.hint || '' };
  if (RU.test(q.a[0])) { const L = q.a.map(ruAns), P = String(v).replace(/\([^)]*\)/g, ' ').split(/[,;\/]/).map(ruAns).filter(Boolean); if (L.includes(ruAns(v)) || P.length && P.every(p => L.includes(p))) return { ok: true }; }
  if (/^[^\s]+-[^\s]+$/.test(q.a[0])) { const h = s => clean(s).replace(/[\s-]+/g, '-'); if (q.a.some(a => h(a) === h(String(v).replace(/[–—]/g, '-')))) return { ok: true }; }   // слоги через пробел или тире
  const sorted = s => bag(s.split(' ')), X = x.split(' ');
  for (const a of q.a) if (sorted(clean(a)) === sorted(x)) { if (q.t === 'order') return { ok: false, sk: [], note: 'Слова верные. Здесь нужен обычный порядок: ' + q.a[0] };
    if (RU.test(a) ? X.length < 6 : q.a.some(z => fits(z, x))) return { ok: true, note: RU.test(a) ? '' : 'Верно: порядок слов в латыни свободный. Обычный порядок: ' + a }; }
  if (q.a.some(a => sorted(clean(a)) === sorted(x))) return { ok: false, sk: [], note: 'Слова верные, но стоят не на своих местах, и смысл меняется. Переставлять слова можно только внутри одной части фразы, предлог держится своего слова.' };
  let best = null; const V = bareLa(v).split(' ');
  for (const a of q.a) { const A = clean(a).split(' '), O = a.normalize('NFC').replace(/[.!?;:,"«»…—–()]/g, ' ').trim().split(/\s+/), miss = A.filter(w => !X.includes(w)), extra = X.filter(w => !A.includes(w)), n = miss.length + extra.length; if (!best || n < best.n) best = { n, miss: miss.map(w => O[A.indexOf(w)] || w), extra: extra.map(w => V[X.indexOf(w)] || w) }; }
  const { miss, extra } = best, [m, e] = [miss[0], extra[0]];
  const stem = (a, b) => { a = clean(a); b = clean(b); let i = 0; while (i < a.length && a[i] === b[i]) i++; return i >= 2 && ENDS.test(a.slice(i)) && ENDS.test(b.slice(i)); };
  const note = miss.length === 1 && extra.length === 1 ? (!RU.test(m) && stem(m, e) ? `Проверьте окончание: не ${e}, а ${m}.` : `Вместо ${e} нужно ${m}.`) : miss.length && !extra.length ? `Не хватает: ${miss.join(', ')}.` : !miss.length && extra.length ? `Лишнее: ${extra.join(', ')}.` : '';
  return { ok: false, sk: [], note: [note, q.hint].filter(Boolean).join(' ') };
}
window.KENGINE(K, { nrm: clean, soft: clean, mark: s => s.replace(/\*([^*]+)\*/g, '<b lang="la">$1</b>'), check: (v, q) => check(v, q) });
/* «Послушать» в заданиях на ударение и долготу читает слово целиком, а не слог */
{ const mk = K.make; K.make = (...a) => mk(...a).map(q => /\.(acc|st|sy|snd)\./.test(q.g || '') && !RU.test(q.q) ? { ...q, say: q.q } : q); }
/* подпись в поле ответа */
K.phOf = q => /\.acc\./.test(q.g || '') ? 'Ударный слог' : RU.test(q.a[0]) ? 'По-русски' : 'По-латыни, чёрточки не нужны';
/* все слова занятия: список и карточки */
K.lesWords = (id, l) => { const m = new Map(); K.themes[id].les[l].s.forEach(s => (s.list || []).forEach(w => { const k = clean(w[0]); if (!m.has(k)) m.set(k, w); })); return [...m.values()]; };

const E = K._.E, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
/* глава для чтения. Строки — абзацы; [латынь|подсказка] — слово с переводом по нажатию; после строки --- идёт перевод */
E.read = (t, src, more) => {
  const [la, ru = ''] = src.split(/\n\s*---\s*\n/), P = s => s.split('\n').map(nfc).filter(Boolean);
  const word = p => esc(p).replace(/\[([^\]|]+)\|([^\]]+)\]/g, (_, w, g) => `<span class="lgw" data-act="kGloss" data-g="${g.trim()}">${w}</span>`);
  const html = `<p class="sm mut">Слова с точечным подчёркиванием можно нажать: появится перевод. Остальное вы уже знаете.</p><div class="row"><button class="btn" data-act="kReadSay">Послушать</button><button class="btn ghost" data-act="kReadStop">Стоп</button></div><div class="lread" lang="la">${P(la).map((p, i) => `<p><span class="lno">${i + 1}</span>${word(p)}</p>`).join('')}</div>`
    + (ru ? `<details class="ltr"><summary>Перевод</summary>${P(ru).map(p => `<p>${esc(p)}</p>`).join('')}</details>` : '') + (more ? E.md(more) : '');
  return { k: 'rule', t, btn: 'Прочитано, дальше', html, plain: P(la).map(p => p.replace(/\[([^\]|]+)\|[^\]]+\]/g, '$1')) };
};
/* вопросы по прочитанной главе: текст главы виден рядом с вопросом */
/* строка «вопрос => верный | неверный | …» — выбор; «вопрос => ответ // другой верный» — ответ вписывают */
E.qs = (t, R, src) => { const T = E.text(t, R.plain.join('\n'), ''); T.qs = src.split('\n').map(nfc).filter(Boolean).map(l => { const i = l.indexOf(' => '), q = l.slice(0, i).trim(), r = l.slice(i + 4); return r.includes(' | ') ? [q, [r.split(' | ')[0].trim()], r.split(' | ').map(nfc)] : [q, r.split(' // ').map(nfc)]; }); return T; };
E.culture = (t, s) => ({ ...E.rule(t, s), btn: 'Дальше' });

/* Постоянные ключи шагов: отметка о пройденном привязана к имени шага, а не к его месту. Прежним шагам даём их старое место «занятие.шаг».
   K.plan(id, [[название занятия, [шаги]]]): строка '1.4' — прежний шаг, '1.4 opt' — по желанию, объект — новый шаг со своим key */
K.plan = (id, L) => { const T = K.themes[id], old = {}, used = new Set(), test = T.les[T.les.length - 1];
  T.les.forEach((M, l) => M.s.forEach((s, i) => { s.key = s.key || l + '.' + i; old[s.key] = s; }));
  const fix = s => typeof s.gens === 'string' ? { ...s, gens: K._.E.gens(id, s.gens) } : s;
  T.les = L.map(([t, S]) => ({ t, s: S.map(x => { if (typeof x !== 'string') { if (!x.key) throw new Error(id + ': шаг без key ' + x.t); return fix(x); } const [k, o] = x.split(' '); if (!old[k]) throw new Error(id + ' нет шага ' + k); used.add(k); if (o) old[k].opt = 1; return old[k]; }) }));
  T.les.push(test); used.add(test.s[0].key);
  const lost = Object.keys(old).filter(k => !used.has(k) && !(L.drop || []).includes(k)); if (lost.length) throw new Error(id + ' потеряны шаги ' + lost.join(', '));
  const keys = T.les.flatMap(M => M.s.map(s => s.key)); if (new Set(keys).size !== keys.length) throw new Error(id + ' повтор key');
  T.words = T.les.flatMap(M => M.s).flatMap(s => s.list || []); };
/* Словарные формы, примеры и родственники к карточкам: слово | форма | пример | родственники. K.cards дописывает их в карточки темы.
   Прежняя помета остаётся в w[5]: по ней приложение узнаёт карточку, которую ученик не правил, и обновляет её */
K.DICT = new Map(`
  puer | puer, puerī, муж. род, II склонение (e сохраняется) |  | 
  puella | puella, puellae, жен. род, I склонение |  | 
  pater | pater, patris, муж. род, III склонение |  | 
  māter | māter, mātris, жен. род, III склонение |  | 
  fīlius | fīlius, fīliī, муж. род, II склонение |  | 
  fīlia | fīlia, fīliae, жен. род, I склонение |  | 
  servus | servus, servī, муж. род, II склонение |  | 
  fēmina | fēmina, fēminae, жен. род, I склонение |  | 
  vīlla | vīlla, vīllae, жен. род, I склонение |  | 
  hortus | hortus, hortī, муж. род, II склонение |  | 
  culīna | culīna, culīnae, жен. род, I склонение |  | фр. culinaire «кулинарный» вместо cuisine (cuisine из позднего cocīna, coquīna)
  oppidum | oppidum, oppidī, сред. род, II склонение |  | 
  capella | capella, capellae, жен. род, I склонение |  | 
  nūtrīx | nūtrīx, nūtrīcis, жен. род, III склонение |  | фр. nourrice (из позднего nūtrīcia)
  est | sum, esse, fuī, неправильный | Quīntus in hortō est. | 
  sunt | sum, esse, fuī, неправильный | Pullia et Dāvus in vīllā sunt. | 
  magnus | magnus, magna, magnum |  | 
  parvus | parvus, parva, parvum |  | 
  bonus | bonus, bona, bonum |  | 
  fessus | fessus, fessa, fessum |  | 
  Rōmānus | Rōmānus, Rōmāna, Rōmānum; как существительное: Rōmānus, Rōmānī, муж. род |  | 
  lībertīnus | lībertīnus, lībertīnī, муж. род, II склонение |  | фр. libertin «вольнодумец, распутник»
  via | via, viae, жен. род, I склонение |  | рус. виадук
  aqua | aqua, aquae, жен. род, I склонение |  | 
  terra | terra, terrae, жен. род, I склонение |  | рус. территория
  vīta | vīta, vītae, жен. род, I склонение |  | рус. витамин
  labōrat | labōrō, labōrāre, labōrāvī, labōrātum, 1-е спр. | Pullia in culīnā labōrat. | 
  dormit | dormiō, dormīre, dormīvī, dormītum, 4-е спр. |  | 
  sedet | sedeō, sedēre, sēdī, sessum, 2-е спр. |  | фр. asseoir, séance
  cantat | cantō, cantāre, cantāvī, cantātum, 1-е спр. |  | 
  clāmat | clāmō, clāmāre, clāmāvī, clāmātum, 1-е спр. |  | рус. реклама, декламировать
  rīdet | rīdeō, rīdēre, rīsī, rīsum, 2-е спр. |  | 
  currit | currō, currere, cucurrī, cursum, 3-е спр. |  | рус. курьер
  venit | veniō, venīre, vēnī, ventum, 4-е спр. |  | 
  ambulat | ambulō, ambulāre, ambulāvī, ambulātum, 1-е спр. |  | рус. амбулатория
  cēnat | cēnō, cēnāre, cēnāvī, cēnātum, 1-е спр. |  | фр. Cène, как у cēna
  emit | emō, emere, ēmī, ēmptum, 3-е спр. | Pullia in forō emit. | 
  vendit | vendō, vendere, vendidī, venditum, 3-е спр. |  | 
  forum | forum, forī, сред. род, II склонение |  | фр. for intérieur «внутренний суд, совесть»
  taberna | taberna, tabernae, жен. род, I склонение |  | 
  mercātor | mercātor, mercātōris, муж. род, III склонение |  | 
  pānis | pānis, pānis, муж. род, III склонение |  | 
  vīnum | vīnum, vīnī, сред. род, II склонение |  | 
  piscis | piscis, piscis, муж. род, III склонение |  | 
  pōmum | pōmum, pōmī, сред. род, II склонение |  | 
  pretium | pretium, pretiī, сред. род, II склонение |  | 
  cārus | cārus, cāra, cārum | Piscis cārus est. | 
  vīlis | vīlis, vīle, III склонение (одна форма для муж. и жен. рода) | Pānis vīlis est. | 
  quantī cōnstat | cōnstō, cōnstāre, cōnstitī, 1-е спр. |  | фр. coûter (из cōnstāre)
  videt | videō, vidēre, vīdī, vīsum, 2-е спр. |  | рус. видео
  amat | amō, amāre, amāvī, amātum, 1-е спр. |  | 
  quaerit | quaerō, quaerere, quaesīvī, quaesītum, 3-е спр. | Dāvus capellam quaerit. | 
  vocat | vocō, vocāre, vocāvī, vocātum, 1-е спр. | Pullia Dāvum vocat. | 
  salūtat | salūtō, salūtāre, salūtāvī, salūtātum, 1-е спр. |  | рус. салют
  parat | parō, parāre, parāvī, parātum, 1-е спр. |  | 
  portat | portō, portāre, portāvī, portātum, 1-е спр. |  | рус. экспорт, транспорт
  habet | habeō, habēre, habuī, habitum, 2-е спр. |  | 
  audit | audiō, audīre, audīvī, audītum, 4-е спр. |  | рус. аудитория
  spectat | spectō, spectāre, spectāvī, spectātum, 1-е спр. |  | рус. спектакль
  cōnsūmit | cōnsūmō, cōnsūmere, cōnsūmpsī, cōnsūmptum, 3-е спр. |  | 
  terret | terreō, terrēre, terruī, territum, 2-е спр. | Pullia capellam terret. | 
  excitat | excitō, excitāre, excitāvī, excitātum, 1-е спр. | Capella Dāvum excitat. | 
  invenit | inveniō, invenīre, invēnī, inventum, 4-е спр. |  | 
  cēna | cēna, cēnae, жен. род, I склонение |  | 
  cibus | cibus, cibī, муж. род, II склонение |  | 
  mēnsa | mēnsa, mēnsae, жен. род, I склонение |  | фр. commensal «сотрапезник»
  ōvum | ōvum, ōvī, сред. род, II склонение |  | 
  lac | lac, lactis, сред. род, III склонение |  | 
  cāseus | cāseus, cāseī, муж. род, II склонение |  | фр. caséine; сыр по-французски fromage, от формы, в которой его делали
  rosa | rosa, rosae, жен. род, I склонение |  | 
  herba | herba, herbae, жен. род, I склонение |  | 
  tunica | tunica, tunicae, жен. род, I склонение |  | 
  iānua | iānua, iānuae, жен. род, I склонение |  | 
  baculum | baculum, baculī, сред. род, II склонение |  | 
  dominus | dominus, dominī, муж. род, II склонение |  | 
  amīcus | amīcus, amīcī, муж. род, II склонение |  | 
  vīcīnus | vīcīnus, vīcīnī, муж. род, II склонение |  | 
  lacrimat | lacrimō, lacrimāre, lacrimāvī, lacrimātum, 1-е спр. |  | 
  custōdit | custōdiō, custōdīre, custōdīvī, custōdītum, 4-е спр. |  | 
  lavat | lavō, lavāre, lāvī, lautum (lavātum), 1-е спр. |  | 
  dūcit | dūcō, dūcere, dūxī, ductum, 3-е спр. | Dāvus capellam in forum dūcit. | рус. кондуктор, продукт
  timet | timeō, timēre, timuī, 2-е спр., без супина |  | 
  laudat | laudō, laudāre, laudāvī, laudātum, 1-е спр. |  | 
  īrātus | īrātus, īrāta, īrātum |  | 
  laetus | laetus, laeta, laetum |  | фр. liesse «ликование» (из laetitia)
  miser | miser, misera, miserum (e сохраняется) |  | 
  bellus | bellus, bella, bellum |  | 
  novus | novus, nova, novum |  | 
  patrem | pater, patris, муж. род, III склонение |  | 
  mātrem | māter, mātris, жен. род, III склонение |  | 
  nūtrīcem | nūtrīx, nūtrīcis, жен. род, III склонение |  | 
  mercātōrem | mercātor, mercātōris, муж. род, III склонение |  | 
  pānem | pānis, pānis, муж. род, III склонение |  | 
  piscem | piscis, piscis, муж. род, III склонение |  | 
  et |  | Pater et fīlius in hortō sunt. | 
  sed |  | Dāvus servus est, sed Flaccus nōn est servus. | 
  nōn |  | Capella nōn est in hortō. | 
  ubi |  | Ubi est capella? | 
  quis |  | Quis est in culīnā? | 
  ecce |  | Ecce Pullia! | 
  ita |  | Pater in oppidō est? Ita! | 
  minimē |  | Capella in hortō est? Minimē! | рус. минимум
  semper |  | Dāvus semper fessus est. | фр. sempiternel «вечный»
  bene |  | Quid agis? Bene! | 
  hodiē |  | Hodiē pater in oppidō est. | 
  mox |  | Mox pater venit. | 
  subitō |  | Subitō capella clāmat. | 
  iterum |  | Dāvus iterum dormit. | рус. итерация
  cūr |  | Cūr Quīntus lacrimat? | 
  quia |  | Quīntus lacrimat, quia capellam amat. | 
  nunc |  | Nunc Dāvus labōrat. | 
  tum |  | Tum Dāvus in culīnam venit. | 
  saepe |  | Dāvus saepe dormit. | 
  numquam |  | Capella numquam dormit. | 
  salvē |  |  | фр. sauf «невредимый» (из salvus); salut из родственного salūtem, «здоровье, привет»
  valē |  |  | фр. valoir (из valēre «быть сильным, здоровым»)
  quid agis |  |  | фр. agir`.trim().split('\n').map(l => { const [w, f, ex, rel] = l.split('|').map(nfc); return [w, { f, ex, rel }]; }));
K.cards = id => K.themes[id].les.forEach(L => L.s.forEach(st => (st.list || []).forEach(w => { const D = K.DICT.get(w[0]); if (!D || w[5] !== undefined) return;
  const old = w[4] || '', rest = old.split(';').map(nfc).filter(x => x && !(D.f && /^(мужской|женский|средний) род$/.test(x)) && !(D.rel && /cuisine|salut\b|nourrice/.test(x)));
  w[5] = old; if (!w[3] && D.ex) w[3] = D.ex;
  const rel = D.rel && !rest.join(' ').includes(D.rel.replace(/^(фр|рус)\. /, '').split(/[ ,]/)[0]) ? D.rel : '';
  w[4] = [D.f, ...rest, rel].filter(Boolean).join('; '); })));
K.put = o => { const T = E.theme(o); const i = K.ROUTE.findIndex(x => x.id === o.id); K.ROUTE[i] = T; return T; };
/* маршрут: [раздел, подпись, [[id, тема, глава]]] */
const PLAN = [
  ['Часть I. Венузия', 'Детство Квинта. Система настоящего времени, перфект, три склонения, все падежи', [
    ['c01', 'Произношение и ударение. Именительный падеж', 'Caput I. Venusia'],
    ['c02', 'Винительный падеж. Прямое дополнение', 'Caput II. Capella'],
    ['c03', 'Множественное число. Инфинитив и четыре спряжения', 'Caput III. In agrō'],
    ['c04', 'Прилагательные I–II склонения. Средний род', 'Caput IV. Praecō'],
    ['c05', 'Предлоги. Аблатив места и орудия', 'Caput V. Fōns Bandusiae'],
    ['c06', 'Все лица настоящего времени. Императив и вокатив', 'Caput VI. Palumbēs'],
    ['c07', 'Генитив и датив. Полная парадигма I–II склонений', 'Caput VII. Lūdus Flāviī'],
    ['c08', 'Имперфект. Инфинитив. Глагол posse', 'Caput VIII. Diomēdēs'],
    ['c09', 'Перфект: основы и окончания', 'Caput IX. Post Cannās'],
    ['c10', 'III склонение: согласные основы', 'Caput X. Via Appia'],
    ['c11', 'Будущее время. Названия городов', 'Caput XI. Rōmam!'] ]],
  ['Часть II. Рим', 'Школа Орбилия и конец республики. Местоимения, перфектная система, пассив', [
    ['c12', 'III склонение: основы на -i. Прилагательные III склонения', 'Caput XII. Iter'],
    ['c13', 'Личные, возвратные и притяжательные местоимения. is, ea, id; ūnus, sōlus, tōtus', 'Caput XIII. Orbilius plāgōsus'],
    ['c14', 'Относительное местоимение. Плюсквамперфект', 'Caput XIV. Carmina Līvī'],
    ['c15', 'Страдательный залог: система инфекта', 'Caput XV. Forum'],
    ['c16', 'IV и V склонения', 'Caput XVI. Rēs pūblica'],
    ['c17', 'Страдательный залог: система перфекта. Причастие прошедшего времени страдательного залога', 'Caput XVII. Ālea iacta est'],
    ['c18', 'Вопросительные и неопределённые местоимения. Второе будущее', 'Caput XVIII. Toga virīlis'],
    ['c19', 'Указательные местоимения: hic, ille, iste, ipse, īdem', 'Caput XIX. Triumphus'],
    ['c20', 'Степени сравнения. Наречия', 'Caput XX. Lūdī'] ]],
  ['Часть III. Афины и война', 'Академия, мартовские иды, Филиппы. Синтаксис имени и причастия', [
    ['c21', 'Система инфинитивов. Причастие будущего времени. Accusativus cum infinitivo', 'Caput XXI. Acadēmīa'],
    ['c22', 'Числительные. Римский календарь', 'Caput XXII. Īdūs Mārtiae'],
    ['c23', 'Причастие настоящего времени. Ablativus absolutus', 'Caput XXIII. Brūtus'],
    ['c24', 'Отложительные и полуотложительные глаголы', 'Caput XXIV. Philippī'],
    ['c25', 'Неправильные и безличные глаголы: īre, ferre, velle, fierī, licet', 'Caput XXV. Paupertās audāx'] ]],
  ['Часть IV. Поэт', 'Вергилий, Меценат, сабинская усадьба. Конъюнктив и сложное предложение', [
    ['c26', 'Конъюнктив: формы и независимые употребления', 'Caput XXVI. Scrība'],
    ['c27', 'Придаточные цели, следствия и дополнительные. Cum historicum', 'Caput XXVII. Maecēnās'],
    ['c28', 'Consecutio temporum. Косвенный вопрос', 'Caput XXVIII. Iter Brundisīnum'],
    ['c29', 'Придаточные времени, причины и уступки', 'Caput XXIX. Viā Sacrā'],
    ['c30', 'Герундий, герундив, супин', 'Caput XXX. Hoc erat in vōtīs'],
    ['c31', 'Условные предложения. Косвенная речь. Nominativus cum infinitivo', 'Caput XXXI. Augustus'],
    ['c32', 'Лирические размеры. Чтение од', 'Caput XXXII. Exēgī monumentum'] ]],
];
PLAN.forEach(([sec, d2, l]) => { K.SEC[K.ROUTE.length] = [sec, d2]; l.forEach(([id, t, d]) => K.ROUTE.push({ id, t, d })); });
})();
