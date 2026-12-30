'use strict';
/* Латынь, тема 1. Формат банков описан в kurs-hi2.js, глава для чтения в kurs-la.js (E.read). */
if (window.KURSLA) (() => {
const K = window.KURSLA, { rule, w, tab, cloze, sort, dlg, free, d, read, qs, culture } = K._.E;

/* ---------- 1. Произношение и ударение. Именительный падеж ---------- */
const R1 = read('Caput I. Venusia', `
  [Venusia|Венузия] est oppidum in [Āpūliā|в Апулии]. Oppidum nōn magnum est, sed [antīquum|древний].
  [Prope oppidum|возле городка] est vīlla parva. In [vīllā|в усадьбе] est hortus, et in [hortō|в саду] est capella.
  Quis est in hortō? Quīntus in hortō est. Quīntus est puer Rōmānus. Puer parvus est, sed nōn [timidus|робкий].
  Ubi est pater? Pater nōn est in hortō; pater in [oppidō|в городке] est. Pater est [Flaccus|Флакк]. Flaccus nōn est Rōmānus [nōbilis|знатный]; Flaccus est lībertīnus.
  Ecce [Pullia|Пуллия]! Pullia est nūtrīx. Pullia in [culīnā|на кухне] est.
  Et ubi est [Dāvus|Дав]? Dāvus est servus. Dāvus nōn est in culīnā. Dāvus in hortō est, [sub arbore|под деревом]. Dāvus est servus, sed nōn servus bonus: Dāvus semper fessus est!
  ---
  Венузия — городок в Апулии. Городок невелик, но древний.
  Возле городка есть небольшая усадьба. В усадьбе есть сад, а в саду — коза.
  Кто в саду? В саду Квинт. Квинт — римский мальчик. Мальчик маленький, но не робкий.
  Где отец? Отца в саду нет: отец в городке. Отца зовут Флакк. Флакк не знатный римлянин, Флакк — вольноотпущенник.
  Вот Пуллия! Пуллия — кормилица. Пуллия на кухне.
  А где Дав? Дав — раб. На кухне Дава нет. Дав в саду, под деревом. Дав раб, но раб не очень хороший: Дав всегда усталый!`);

const R1b = read('Caput I. Venusia (pars altera)', `
  Hodiē pater in oppidō labōrat. Pullia in culīnā labōrat; [cēnam parat|готовит ужин]. Quīntus in hortō sedet et cantat. Dāvus nōn labōrat: Dāvus sub arbore dormit.
  Subitō capella clāmat. Capella [per hortum|через сад] currit et — ecce! — [in culīnam intrat|входит в кухню].
  Pullia clāmat: «[Dāve|Дав! (обращение)]! Ubi [es|ты (есть)]?» Dāvus nōn respondet; Dāvus dormit.
  Quīntus rīdet et in culīnam currit. Capella [ē culīnā|из кухни] currit. Pullia nōn rīdet; Pullia [īrāta|сердитая] est.
  Mox pater venit. Dāvus iam nōn dormit: Dāvus in hortō labōrat. Pater [Dāvum videt|видит Дава] et rīdet. Dāvus semper labōrat — [ubi pater adest|когда отец рядом].
  ---
  Сегодня отец работает в городке. Пуллия работает на кухне: готовит ужин. Квинт сидит в саду и поёт. Дав не работает: Дав спит под деревом.
  Вдруг коза кричит. Коза бежит через сад и — вот так раз! — входит в кухню.
  Пуллия кричит: «Дав! Где ты?» Дав не отвечает: Дав спит.
  Квинт смеётся и бежит в кухню. Коза выбегает из кухни. Пуллия не смеётся: Пуллия сердита.
  Скоро приходит отец. Дав уже не спит: Дав работает в саду. Отец видит Дава и смеётся. Дав всегда работает — когда отец рядом.`);

K.put({
  id: 'c01', t: 'Произношение и ударение. Именительный падеж', d: 'Caput I. Venusia', can: 'Прочитаете латинский текст вслух по правилам классического произношения, поставите ударение в любом слове, скажете, кто где находится и что делает.',
  hint: 'Связка est (sunt во множественном числе) в обычной фразе обязательна.',
  banks: {
    snd: { R: ['Как это читается в классической латыни?', `
      c в слове Cicerō => всегда [к]: «Кикеро» | [ц] перед e и i: «Цицеро» | [ч] перед e и i: «Чичеро»
      v в слове vīlla => как английское w | как русское в | как русское ф
      ae в слове Caesar => дифтонг [ай]: «Кайсар» | долгое [э]: «Цэзар» | два слога: «Ка-эсар»
      g в слове gemma => всегда [г] | [дж] перед e | [ж] перед e
      qu в слове quis => [кв] одним слогом | [к], u не читается | [ку] двумя слогами
      s в слове rosa => всегда глухое [с] | звонкое [з] между гласными | [ш]
      ll в слове puella => долгое, удвоенное [лл] | одно [л] | мягкое [ль]
      i в слове iam => согласный [й] перед гласным | гласный [и]: «и-ам» | [ж]: «жам»
      ti в слове nātiō => всегда [ти] | [ци] перед гласным | [си] перед гласным
      oe в слове poena => дифтонг [ой] | долгое [ё] | [э]
      ph в слове philosophus => [п] с придыханием | [ф] | [пф]
      au в слове aurum => дифтонг [ау] одним слогом | [о] | [а-у] двумя слогами`] },
    st: { hint: 'Долгий предпоследний слог берёт ударение на себя; краткий отдаёт его третьему от конца. Последний слог ударным не бывает.', R: ['Где ударение?', `
      puella => pu-EL-la | PU-el-la | pu-el-LA
      culīna => cu-LĪ-na | CU-li-na | cu-li-NA
      oppidum => OP-pi-dum | op-PI-dum | op-pi-DUM
      Rōmānus => Rō-MĀ-nus | RŌ-ma-nus | Rō-ma-NUS
      capella => ca-PEL-la | CA-pel-la | ca-pel-LA
      Venusia => Ve-NU-si-a | Ve-nu-SI-a | VE-nu-si-a
      lībertīnus => lī-ber-TĪ-nus | lī-BER-ti-nus | LĪ-ber-ti-nus
      dominus => DO-mi-nus | do-MI-nus | do-mi-NUS
      fenestra => fe-NES-tra | FE-nes-tra | fe-nes-TRA
      Italia => i-TA-li-a | i-ta-LI-a | I-ta-li-a
      labōrat => la-BŌ-rat | LA-bo-rat | la-bo-RAT
      pater => PA-ter | pa-TER
      Horātius => Ho-RĀ-ti-us | HO-ra-ti-us | Ho-ra-TI-us
      fēmina => FĒ-mi-na | fē-MI-na | fē-mi-NA
      magister => ma-GIS-ter | MA-gis-ter | ma-gis-TER`] },
    sy: { hint: 'Слог долог по природе (долгий гласный или дифтонг) или по положению (он закрыт согласным; x считается за два).', R: ['Предпоследний слог в этом слове…', `
      culīna => долгий по природе: ī | долгий по положению | краткий
      puella => долгий по положению: ll | долгий по природе | краткий
      oppidum => краткий | долгий по природе | долгий по положению
      Rōmānus => долгий по природе: ā | долгий по положению | краткий
      fenestra => долгий по положению: st | долгий по природе | краткий
      Venusia => краткий | долгий по положению | долгий по природе
      amīcus => долгий по природе: ī | краткий | долгий по положению
      dominus => краткий | долгий по природе | долгий по положению`] },
    es: { nh: 'Короткие фразы: переведите на латынь', hint: 'est при одном подлежащем, sunt при двух и больше.', S: `
      Quīntus {est|sunt|nōn} puer. = Квинт — мальчик.
      Pullia nūtrīx {est|sunt|et}. = Пуллия — кормилица.
      Pater et fīlius in hortō {sunt|est|nōn}. = Отец и сын в саду.
      Dāvus {nōn|et|sed} est in culīnā. = Дава нет на кухне. // Dāvus in culīnā nōn est.
      {Ubi|Quis|Et} est capella? = Где коза?
      {Quis|Ubi|Sed} est in vīllā? = Кто в усадьбе?
      Vīlla parva est, {sed|et|nōn} bona. = Усадьба маленькая, но хорошая.
      Ecce puer {et|sed|ubi} puella! = Вот мальчик и девочка!
      Pullia et Dāvus in vīllā {sunt|est|ubi}. = Пуллия и Дав в усадьбе.
      Servus {semper|nōn|ubi} fessus est. = Раб всегда усталый.
      Flaccus {lībertīnus|lībertīnī|vīlla} est. = Флакк — вольноотпущенник.
      Fīlia in hortō {est|sunt|ecce}. = Дочь в саду.
      Aqua in culīnā {est|sunt|ubi}. = Вода на кухне.
      Ubi est aqua? Aqua {ibi|ubi|quis} est. = Где вода? Вода там.
      Via {nōn|et|ita} magna est. = Дорога не большая.
      Vīta {bona|bonus|bonum} est. = Жизнь хороша.
      Vīlla {magna|magnus|magnum} nōn est, sed hortus {magnus|magna|magnum} est. = Усадьба не большая, но сад большой.
      Pater et māter in oppidō {sunt|est|ibi}. = Отец и мать в городке.` },
    v: { nh: 'Короткие фразы: переведите на латынь', hint: 'Глагол в 3-м лице кончается на -t и обычно стоит в конце предложения.', S: `
      Dāvus in hortō {dormit|cantat|labōrat}. = Дав спит в саду.
      Pullia in culīnā {labōrat|dormit|rīdet}. = Пуллия работает на кухне.
      Quīntus in hortō {cantat|clāmat|currit}. = Квинт поёт в саду.
      Capella subitō {clāmat|cantat|sedet}. = Коза вдруг кричит.
      Puer {rīdet|dormit|labōrat}. = Мальчик смеётся.
      Pater mox {venit|currit|sedet}. = Скоро приходит отец.
      Capella in hortō {currit|sedet|dormit}. = Коза бегает по саду.
      Hodiē pater in oppidō {labōrat|ambulat|cantat}. = Сегодня отец работает в городке.
      Puella in vīllā {sedet|venit|clāmat}. = Девочка сидит в усадьбе.
      Servus {iterum|subitō|mox} dormit. = Раб снова спит.
      Nūtrīx {nōn|et|sed} rīdet. = Кормилица не смеётся.
      Fīlius in oppidō {ambulat|dormit|cēnat}. = Сын гуляет по городку.
      Mercātor {vendit|emit|dormit}. = Торговец продаёт.
      Pullia in forō {emit|vendit|cantat}. = Пуллия делает покупки на рынке.
      Dāvus in viā {currit|sedet|cēnat}. = Дав бежит по дороге.
      Pater hodiē in forō {labōrat|dormit|rīdet}. = Отец сегодня работает на рынке.` },
    m1: { hint: 'Смотрите на каждое слово: est или sunt, где стоит nōn, кто и где.', R: ['Что это значит?', `
      Pullia et Dāvus in vīllā sunt. => Пуллия и Дав в усадьбе. | Пуллия и Дав в саду. | Пуллия в усадьбе, а Дав нет. | Пуллии и Дава нет в усадьбе.
      Dāvus nōn est in culīnā. => Дава нет на кухне. | Дав на кухне. | На кухне не Дав, а Пуллия. | Дава нет в саду.
      Ubi est capella? => Где коза? | Кто в саду? | Вот коза! | Коза в саду.
      Quis est in hortō? => Кто в саду? | Где сад? | Кто на кухне? | Квинт в саду.
      Pater nōn est in hortō; pater in oppidō est. => Отца нет в саду, он в городке. | Отец в саду, а не в городке. | Отца нет ни в саду, ни в городке. | Отец в саду и в городке.
      Vīlla parva est, sed bona. => Усадьба маленькая, но хорошая. | Усадьба большая и хорошая. | Усадьба хорошая, но не маленькая. | Городок маленький, но хороший.
      Ecce Pullia! Pullia est nūtrīx. => Вот Пуллия! Пуллия — кормилица. | Где Пуллия? Пуллия — кормилица. | Вот Пуллия! Пуллия — служанка. | Вот кормилица! Кормилица — не Пуллия.
      Flaccus nōn est servus; Flaccus est lībertīnus. => Флакк не раб, он вольноотпущенник. | Флакк раб, а не вольноотпущенник. | Флакк не вольноотпущенник, он раб. | Флакк не раб и не вольноотпущенник.
      Dāvus semper fessus est. => Дав всегда усталый. | Дав никогда не бывает усталым. | Дав сегодня устал. | Дав всегда хороший.
      Puer parvus est, sed nōn fessus. => Мальчик маленький, но не устал. | Мальчик маленький и усталый. | Мальчик не маленький, но устал. | Девочка маленькая, но не устала.`] },
    m2: { hint: 'Различайте глаголы по значению: sedet сидит, dormit спит, currit бежит, venit приходит.', R: ['Что это значит?', `
      Dāvus in hortō dormit. => Дав спит в саду. | Дав сидит в саду. | Дав работает в саду. | Дав спит на кухне.
      Pullia in culīnā labōrat. => Пуллия работает на кухне. | Пуллия ужинает на кухне. | Пуллия поёт на кухне. | Пуллия работает в саду.
      Quīntus in hortō sedet et cantat. => Квинт сидит в саду и поёт. | Квинт бегает по саду и поёт. | Квинт сидит в саду и смеётся. | Квинт сидит в саду, но не поёт.
      Subitō capella clāmat. => Вдруг коза кричит. | Снова коза кричит. | Скоро коза закричит. | Вдруг коза бежит.
      Mox pater venit. => Скоро приходит отец. | Вдруг приходит отец. | Отец снова приходит. | Скоро приходит мать.
      Puella nōn rīdet. => Девочка не смеётся. | Девочка смеётся. | Не девочка смеётся. | Девочка не кричит.
      Hodiē pater in oppidō labōrat. => Сегодня отец работает в городке. | Отец всегда работает в городке. | Сегодня отец гуляет по городку. | Сегодня отец работает в саду.
      Servus iterum dormit. => Раб снова спит. | Раб скоро уснёт. | Раб вдруг уснул. | Раб снова сидит.
      Fīlius in oppidō ambulat. => Сын гуляет по городку. | Сын работает в городке. | Дочь гуляет по городку. | Сын бежит в городок.`] },
    acc: { hint: 'Последний слог ударным не бывает; долгий предпоследний берёт ударение, краткий отдаёт его третьему от конца.', T: ['Напишите ударный слог', `
      amīcus => mī
      fēmina => fē
      ambulat => am
      labōrat => bō
      hortus => hor
      Italia => ta
      Venusia => nu
      lībertīnus => tī
      tabula => ta
      persōna => sō
      senātor => nā
      iterum => i
      subitō => su
      candēla => dē
      fenestra => nes
      magister => gis
      Cicerō => Ci
      Vergilius => gi
      Horātius => rā
      Ovidius => vi
      Augustus => gus
      Catullus => tul
      Minerva => ner
      Neptūnus => tū
      Rōmulus => Rō
      Maecēnās => cē
      Athēnae => thē
      Brundisium => di
      Philippī => lip
      Lūcrētius => crē`] },
    big1: { nh: 'Длинные фразы: переведите на латынь', S: `
      Quīntus est puer Rōmānus, sed Dāvus est servus fessus. = Квинт — римский мальчик, а Дав — усталый раб. // Quīntus est puer Rōmānus, et Dāvus est servus fessus.
      Pater nōn est in hortō et nōn est in culīnā: pater in oppidō est. = Отца нет ни в саду, ни на кухне: отец в городке.
      Ubi sunt māter et fīlia? Māter et fīlia in vīllā sunt. = Где мать и дочь? Мать и дочь в усадьбе.
      Ecce servus Dāvus: bonus est, sed semper fessus est. = Вот раб Дав: он хороший, но всегда усталый.
      Quis est in hortō? Fīlius et servus. = Кто в саду? Сын и раб. // Quis in hortō est? Fīlius et servus.
      Vīlla parva est, sed hortus magnus est. = Усадьба маленькая, но сад большой.
      Flaccus nōn est servus: Flaccus est lībertīnus, sed Dāvus est servus. = Флакк не раб: Флакк вольноотпущенник, а Дав раб. // Flaccus nōn est servus: Flaccus est lībertīnus, et Dāvus est servus.
      Ubi est via? Via ibi est, sed nōn magna est. = Где дорога? Дорога там, но она не большая.
      Salvē, Pullia! Quid agis? Bene! = Здравствуй, Пуллия! Как дела? Хорошо!
      In vīllā est aqua, et in hortō est capella. = В усадьбе есть вода, а в саду коза. // In vīllā est aqua, sed in hortō est capella.
      Fīlius et fīlia in hortō sunt, sed nūtrīx in culīnā est. = Сын и дочь в саду, а кормилица на кухне. // Fīlius et fīlia in hortō sunt, et nūtrīx in culīnā est.
      Vīta in oppidō nōn semper bona est, sed vīta in vīllā bona est. = Жизнь в городке не всегда хорошая, но жизнь в усадьбе хорошая.` },
    big2: { nh: 'Длинные фразы: переведите на латынь', S: `
      Hodiē pater in oppidō labōrat, sed Quīntus in hortō cantat. = Сегодня отец работает в городке, а Квинт поёт в саду. // Hodiē pater in oppidō labōrat, et Quīntus in hortō cantat.
      Dāvus iterum dormit, et Pullia clāmat. = Дав снова спит, и Пуллия кричит.
      Subitō capella clāmat et currit. = Вдруг коза кричит и бежит.
      Mox pater venit, et Dāvus iterum labōrat. = Скоро приходит отец, и Дав снова работает.
      Puella in culīnā sedet et rīdet. = Девочка сидит на кухне и смеётся.
      Ubi est pater? Pater in oppidō ambulat. = Где отец? Отец гуляет по городку.
      Puer nōn dormit: puer cēnat. = Мальчик не спит: мальчик ужинает.
      Mercātor in forō clāmat, sed Pullia nōn rīdet. = Торговец кричит на рынке, но Пуллия не смеётся.
      Hodiē Pullia in forō emit, et mercātor vendit. = Сегодня Пуллия делает покупки на рынке, а торговец продаёт. // Hodiē Pullia in forō emit, sed mercātor vendit.
      Pānis vīlis est, sed vīnum cārum est. = Хлеб дешёвый, а вино дорогое. // Pānis vīlis est, et vīnum cārum est.
      Quīntus in tabernā sedet, sed nōn cēnat. = Квинт сидит в лавке, но не ужинает.
      Subitō pater venit, sed Dāvus iterum dormit. = Вдруг приходит отец, а Дав снова спит. // Subitō pater venit, et Dāvus iterum dormit.` },
    sp: { hint: 'Звук [к] пишется c (перед любой гласной), [w] пишется v, [кw] пишется qu, [й] в начале слова пишется i, [ай] пишется ae, [ой] пишется oe.', T: ['В скобках латинское слово, записанное русскими буквами так, как оно звучит. Напишите его латиницей. Долготы можно не ставить', `
      [кwи́:нтус] => Quīntus
      [ки́керо:] => Cicerō
      [ка́йсар] => Caesar
      [wи́:лла] => vīlla
      [пуэ́лла] => puella
      [ге́мма] => gemma
      [кwис] => quis
      [йам] => iam
      [по́йна] => poena
      [а́урум] => aurum
      [кули́:на] => culīna
      [wену́сиа] => Venusia
      [капэ́лла] => capella
      [ро́са] => rosa
      [на́:тио:] => nātiō
      [кэ́:нат] => cēnat
      [маги́стэр] => magister
      [са́лwе:] => salvē
      [йу́:лиус] => Iūlius
      [кwид а́гис] => quid agis`] },
    w1a: { hint: 'Долготы можно не ставить. Сочетания с in пишите целиком, как в карточке.', T: ['Как это по-латыни?', `
      мальчик => puer
      девочка => puella
      отец => pater
      мать => māter
      сын => fīlius
      дочь => fīlia
      раб => servus
      женщина => fēmina
      усадьба => vīlla
      сад => hortus
      кухня => culīna
      городок => oppidum
      коза => capella
      кормилица => nūtrīx
      дорога => via
      вода => aqua
      земля => terra
      жизнь => vīta
      где => ubi
      кто => quis
      там => ibi
      вот => ecce
      но => sed
      всегда => semper
      большой => magnus
      маленький => parvus
      хороший => bonus
      усталый => fessus
      вольноотпущенник => lībertīnus
      здравствуй => salvē // avē
      прощай => valē
      хорошо => bene
      как дела? => quid agis
      нет, вовсе нет => minimē
      да => ita
      в саду => in hortō
      на кухне => in culīnā
      в усадьбе => in vīllā`] },
    w1b: { hint: 'Пишите по-русски одним словом или как в карточке.', T: ['Что это значит? Напишите по-русски', `
      puer => мальчик // ребёнок
      puella => девочка // девушка
      pater => отец
      māter => мать
      fīlius => сын
      fīlia => дочь
      servus => раб // слуга
      fēmina => женщина
      vīlla => усадьба // загородный дом // вилла
      hortus => сад
      culīna => кухня
      oppidum => городок // город
      capella => коза // козочка
      nūtrīx => кормилица // няня
      via => дорога // путь
      aqua => вода
      terra => земля
      vīta => жизнь
      ubi => где
      quis => кто
      ibi => там
      ecce => вот
      sed => но // а
      semper => всегда
      magnus => большой // великий
      parvus => маленький // небольшой
      bonus => хороший // добрый
      fessus => усталый // уставший // устал
      Rōmānus => римский // римлянин
      lībertīnus => вольноотпущенник
      valē => прощай // до свидания // будь здоров
      bene => хорошо
      minimē => нет // вовсе нет
      ita => да // так`] },
    w1f: { hint: 'Французское слово выросло из латинского: ищите общий корень.', T: ['Какое латинское слово живёт во французском слове? Напишите его', `
      père => pater
      mère => māter
      fils => fīlius
      fille => fīlia
      femme => fēmina
      culinaire => culīna
      nourrice => nūtrīx
      ville => vīlla
      horticulture => hortus
      bon => bonus
      magnifique => magnus
      serf => servus
      romain => Rōmānus
      puéril => puer
      terre => terra
      voie => via
      vie => vīta
      aquarelle => aqua
      où => ubi`] },
    au1: { nh: 'Известные латинские фразы: переведите, слова в скобках подсказаны', hint: 'Слова в скобках подсказаны. Порядок слов можно взять обычный.', S: `
      Īra furor brevis est. = Гнев — краткое безумие (гнев īra, безумие furor, краткий brevis). Гораций, «Послания» I, 2, 62
      Est modus in rēbus. = Есть мера в вещах (мера modus, в вещах in rēbus). Гораций, «Сатиры» I, 1, 106
      Ibi semper est victōria, ubi concordia est. = Там всегда победа, где согласие (победа victōria, согласие concordia). Публилий Сир, «Сентенции»
      Ubi bene, ibi patria. = Где хорошо, там и родина (родина patria). Пословица по Цицерону, «Тускуланские беседы» V, 108
      Fortūna caeca est. = Судьба слепа (судьба fortūna, слепая caeca). Цицерон, «О дружбе» 54
      Nōmen est ōmen. = Имя — знак судьбы (имя nōmen, знак судьбы ōmen). Пословица по Плавту, «Перс» 625
      Lupus in fābulā. = Лёгок на помине, буквально «волк в сказке» (волк lupus, в сказке in fābulā). Теренций, «Братья» 537
      Mēns sāna in corpore sānō. = Здоровый дух в здоровом теле (дух mēns, здоровый sāna, в здоровом теле in corpore sānō). Ювенал, «Сатиры» X, 356: у него это то, о чём стоит просить богов
      Salvē, lucrum! = Здравствуй, прибыль! (прибыль lucrum). Надпись на пороге дома в Помпеях; там написано lucru, без m, которую почти не произносили
      Errāre hūmānum est. = Ошибаться свойственно человеку (ошибаться errāre, человеческое hūmānum). Пословица; мысль есть у Цицерона, «Филиппики» XII, 5` },
    au1t: { T: ['Впишите пропущенное слово в известной латинской фразе', `
      Īra furor brevis … . => est = Гнев — краткое безумие. Гораций
      … modus in rēbus. => Est = Есть мера в вещах. Гораций
      Ibi semper est victōria, … concordia est. => ubi = Там всегда победа, где согласие. Публилий Сир
      Ubi bene, … patria. => ibi = Где хорошо, там и родина. Пословица
      Fortūna caeca … . => est = Судьба слепа. Цицерон
      Lupus … fābulā. => in = Волк в сказке, то есть лёгок на помине. Теренций
      … , lucrum! => Salvē = Здравствуй, прибыль! Надпись в Помпеях
      Mēns sāna … corpore sānō. => in = Здоровый дух в здоровом теле. Ювенал`] },
    pk1: { hint: 'Ответ можно дать коротко (In hortō) или полной фразой (Capella in hortō est).', T: ['Посмотрите на картинку и ответьте по-латыни', `
      Ubi est capella? => Capella in hortō est // In hortō est // In hortō = Где коза?
      Ubi est Pullia? => Pullia in culīnā est // In culīnā est // In culīnā = Где Пуллия?
      Ubi est Quīntus? => Quīntus in hortō est // In hortō est // In hortō = Где Квинт?
      Ubi est Dāvus? => Dāvus in hortō est // In hortō est // In hortō // Sub arbore // Dāvus sub arbore est // Dāvus in hortō est, sub arbore = Где Дав?
      Quis est in culīnā? => Pullia in culīnā est // Pullia est in culīnā // Pullia = Кто на кухне?
      Quis est fessus? => Dāvus fessus est // Dāvus est fessus // Dāvus = Кто устал?
      Ubi est pater? => Pater in oppidō est // In oppidō est // In oppidō = Где отец? Его на картинке нет: вспомните главу.`] },
    pk1f: { hint: 'Исправьте одно слово или напишите фразу заново.', T: ['Неверно! Исправьте по картинке', `
      Pullia in hortō est. => Pullia in culīnā est // Pullia nōn est in hortō, sed in culīnā // Pullia nōn est in hortō = Пуллия в саду.
      Capella in culīnā est. => Capella in hortō est // Capella nōn est in culīnā, sed in hortō // Capella nōn est in culīnā = Коза на кухне.
      Dāvus in culīnā est. => Dāvus in hortō est // Dāvus nōn est in culīnā, sed in hortō // Dāvus nōn est in culīnā = Дав на кухне.
      Quīntus magnus est. => Quīntus parvus est // Quīntus nōn magnus est // Quīntus puer parvus est = Квинт большой.
      Pater in hortō est. => Pater nōn est in hortō // Pater in hortō nōn est // Pater in oppidō est = Отец в саду.
      Dāvus fessus nōn est. => Dāvus fessus est // Dāvus semper fessus est = Дав не устал.
      Quīntus et Dāvus in culīnā sunt. => Quīntus et Dāvus in hortō sunt // Quīntus et Dāvus nōn sunt in culīnā = Квинт и Дав на кухне.`] },
    pk2: { hint: 'Ответ можно дать коротко (Pater) или полной фразой (Pater venit).', T: ['Посмотрите на картинку и ответьте по-латыни', `
      Quis venit? => Pater venit // Flaccus venit // Pater // Flaccus = Кто приходит?
      Quis labōrat? => Dāvus labōrat // Dāvus = Кто работает?
      Ubi labōrat Dāvus? => Dāvus in hortō labōrat // In hortō labōrat // In hortō = Где работает Дав?
      Ubi est capella? => Capella in hortō est // In hortō est // In hortō = Где коза?
      Ubi sunt Pullia et Quīntus? => Pullia et Quīntus in hortō sunt // In hortō sunt // In hortō = Где Пуллия и Квинт?
      Quis rīdet? => Quīntus rīdet // Quīntus // Pater rīdet // Pullia rīdet // Pater // Pullia = Кто смеётся?`] },
    pk2f: { hint: 'Подставьте глагол, который видно на картинке.', T: ['Неверно! Исправьте по картинке', `
      Dāvus dormit. => Dāvus labōrat // Dāvus nōn dormit, sed labōrat // Dāvus nōn dormit = Дав спит.
      Pater in oppidō est. => Pater in vīllā est // Pater in hortō est // Pater venit // Pater nōn est in oppidō = Отец в городке.
      Pater currit. => Pater ambulat // Pater venit // Pater nōn currit = Отец бежит.
      Pullia clāmat. => Pullia rīdet // Pullia nōn clāmat = Пуллия кричит.
      Capella in culīnā est. => Capella in hortō est // Capella nōn est in culīnā = Коза на кухне.
      Quīntus cantat. => Quīntus rīdet // Quīntus nōn cantat = Квинт поёт.
      Dāvus sedet. => Dāvus labōrat // Dāvus nōn sedet = Дав сидит.`] },
    w2a: { hint: 'Долготы можно не ставить.', T: ['Как это по-латыни?', `
      работает => labōrat
      спит => dormit
      сидит => sedet
      поёт => cantat
      кричит => clāmat
      смеётся => rīdet
      бежит => currit
      приходит => venit
      гуляет => ambulat
      ужинает => cēnat
      покупает => emit
      продаёт => vendit
      сегодня => hodiē
      скоро => mox
      вдруг => subitō
      снова => iterum
      площадь, рынок => forum
      лавка => taberna
      торговец => mercātor
      хлеб => pānis
      вино => vīnum
      рыба => piscis
      плод, фрукт => pōmum // mālum
      цена => pretium
      дорогой => cārus
      дешёвый => vīlis
      сколько стоит? => quantī cōnstat`] },
    w2b: { hint: 'Пишите по-русски так, как в карточке.', T: ['Что это значит? Напишите по-русски', `
      labōrat => работает // трудится
      dormit => спит
      sedet => сидит
      cantat => поёт
      clāmat => кричит
      rīdet => смеётся
      currit => бежит // бегает
      venit => приходит // идёт // приезжает
      ambulat => гуляет // ходит
      cēnat => ужинает // обедает
      emit => покупает // делает покупки
      vendit => продаёт
      hodiē => сегодня
      mox => скоро
      subitō => вдруг // внезапно
      iterum => снова // опять
      taberna => лавка // таверна // магазин
      mercātor => торговец // купец
      pānis => хлеб
      vīnum => вино
      piscis => рыба
      pōmum => яблоко // плод // фрукт
      pretium => цена
      cārus => дорогой
      vīlis => дешёвый`] },
    w2f: { hint: 'Французское слово выросло из латинского: ищите общий корень.', T: ['Какое латинское слово живёт во французском слове? Напишите его', `
      dormir => dormit
      chanter => cantat
      courir => currit
      venir => venit
      rire => rīdet
      labourer => labōrat
      réclamer => clāmat
      ambulance => ambulat
      subit => subitō
      vendre => vendit
      pomme => pōmum
      poisson => piscis
      pain => pānis
      vin => vīnum
      prix => pretium
      cher => cārus
      vil => vīlis
      taverne => taberna
      mercantile => mercātor
      bien => bene`] },
    fo: { nh: 'На рынке: переведите на латынь', hint: 'Связка est в обычной фразе обязательна; прилагательное согласуется с существительным: pānis bonus, vīnum bonum, taberna parva.', S: `
      Pānis {bonus|bona|bonum} est. = Хлеб хороший.
      Vīnum {bonum|bonus|bona} est. = Вино хорошее.
      Taberna {parva|parvus|parvum} est. = Лавка маленькая.
      Piscis {magnus|magna|magnum} est. = Рыба большая.
      Pretium {parvum|parvus|parva} est. = Цена маленькая.
      Mercātor in forō {clāmat|cēnat|dormit}. = Торговец кричит на рынке.
      Mercātor {vendit|emit|venit}, Pullia {emit|vendit|venit}. = Торговец продаёт, Пуллия покупает.
      Pānis {nōn|ubi|quis} cārus est. = Хлеб не дорогой.
      Pōmum nōn cārum est, {sed|ubi|quis} piscis cārus est. = Яблоко не дорогое, а рыба дорогая. // Pōmum nōn cārum est, et piscis cārus est.
      {Quantī|Quis|Ubi} cōnstat vīnum? = Сколько стоит вино?
      Ubi est taberna? Taberna in {forō|hortō|culīnā} est. = Где лавка? Лавка на рынке.
      Taberna nōn magna est, sed {bona|bonus|bonum}. = Лавка не большая, но хорошая.` },
    au2: { nh: 'Известные латинские фразы: переведите, слова в скобках подсказаны', hint: 'Слова в скобках подсказаны. Порядок слов можно взять обычный.', S: `
      Tempus fugit. = Время бежит (время tempus, бежит, убегает fugit). По Вергилию, «Георгики» III, 284
      Hīc habitat fēlīcitās. = Здесь живёт счастье (здесь hīc, живёт habitat, счастье fēlīcitās). Надпись в Помпеях
      Quandōque bonus dormītat Homērus. = Иногда дремлет и славный Гомер (иногда quandōque, дремлет dormītat, Гомер Homērus). Гораций, «Наука поэзии» 359; у него quandōque значит «всякий раз, когда»
      Cantābit vacuus cōram latrōne viātor. = Путник с пустым кошельком будет петь и перед разбойником (будет петь cantābit, пустой vacuus, перед разбойником cōram latrōne, путник viātor). Ювенал, «Сатиры» X, 22
      Haud semper errat fāma. = Молва не всегда ошибается (не haud, ошибается errat, молва fāma). Тацит, «Агрикола» 9
      In vīnō vēritās. = Истина в вине (в вине in vīnō, истина vēritās). Пословица, ср. Плиний Старший, «Естественная история» XIV, 141
      Pecūnia nōn olet. = Деньги не пахнут (деньги pecūnia, пахнет olet). По Светонию, «Веспасиан» 23
      Vēnit summa diēs. = Пришёл последний день (пришёл vēnit с долгим ē, последний summa, день diēs). Вергилий, «Энеида» II, 324
      Labor omnia vincit. = Труд побеждает всё (труд labor, всё omnia, побеждает vincit). По Вергилию, «Георгики» I, 145; у него vīcit, «победил»` },
    au2t: { T: ['Впишите пропущенное слово в известной латинской фразе', `
      Haud … errat fāma. => semper = Молва не всегда ошибается. Тацит
      In … vēritās. => vīnō = Истина в вине. Пословица
      Pecūnia … olet. => nōn = Деньги не пахнут. Светоний
      Quandōque … dormītat Homērus. => bonus = Иногда дремлет и славный Гомер. Гораций`] },
    nt1: { T: ['Переведите на русский', `
      Ubi est Pullia? Pullia in culīnā est, sed Dāvus in hortō est. => Где Пуллия? Пуллия на кухне, а Дав в саду.
      Vīlla parva est, sed hortus magnus et bonus est. => Усадьба маленькая, но сад большой и хороший.
      Quis est in viā? Fēmina et puella in viā sunt. => Кто на дороге? На дороге женщина и девочка.
      Flaccus nōn est servus Rōmānus: Flaccus lībertīnus est. => Флакк не римский раб: Флакк вольноотпущенник.
      Aqua in culīnā nōn est: aqua ibi est, in hortō. => На кухне воды нет: вода там, в саду.
      Salvē, Pullia! Quid agis? — Bene! Vīta in vīllā bona est. => Здравствуй, Пуллия! Как дела? — Хорошо! Жизнь в усадьбе хорошая.
      Ecce pater et māter! Fīlius et fīlia in oppidō nōn sunt. => Вот отец и мать! Сына и дочери в городке нет.
      Capella in hortō est: capella nōn magna, sed parva est. => Коза в саду: коза не большая, а маленькая.`] },
    nt2: { T: ['Переведите на русский', `
      Hodiē pater in forō labōrat, et Quīntus in viā currit. => Сегодня отец работает на рынке, а Квинт бежит по дороге.
      Mercātor clāmat: «Piscis magnus! Pānis bonus!» => Торговец кричит: «Большая рыба! Хороший хлеб!»
      Pullia emit, sed nōn rīdet: pretium magnum est. => Пуллия делает покупки, но не смеётся: цена большая.
      Subitō capella venit et in forō currit. => Вдруг приходит коза и бегает по рынку.
      Dāvus iterum dormit, sed mox pater venit. => Дав снова спит, но скоро приходит отец.
      Vīnum cārum est, sed pānis vīlis est. => Вино дорогое, а хлеб дешёвый.
      Quantī cōnstat piscis? Piscis nōn cārus est. => Сколько стоит рыба? Рыба не дорогая.
      Puella in hortō sedet et cantat, et puer rīdet. => Девочка сидит в саду и поёт, а мальчик смеётся.`] },
    p: { P: ['Соедините глагол и перевод', `
      labōrat = работает
      dormit = спит
      sedet = сидит
      cantat = поёт
      clāmat = кричит
      rīdet = смеётся
      currit = бежит
      venit = приходит
      ambulat = гуляет
      cēnat = ужинает`] },
  },
  les: [
    { t: 'Как читать латынь', s: [
      rule('Классическое произношение', `
        Мы читаем латынь так, как её произносили образованные римляне I века до н. э., во времена Цицерона и Горация. Это произношение восстановлено по описаниям римских грамматиков, по стихотворному размеру, по ошибкам в надписях и по передаче латинских слов в греческом. Русская школьная традиция читает иначе («Цицерон», «Цезарь»): она пришла через средневековое церковное произношение, в котором *c* перед *e* и *i* уже стало [ц]. Традиционное чтение вы встретите в словарях и цитатах, но в курсе мы держимся классического.
        # Согласные
        | Буква | Звук | Пример
        | c | всегда [к] | *Cicerō* [ки́керо:]
        | g | всегда [г] | *gemma* [ге́мма]
        | v | [w], как англ. w | *vīlla* [wи́:лла]
        | i перед гласным | [й] | *iam* [йам]
        | qu | [кw] одним звуком | *quis* [кwис]
        | s | всегда глухое [с] | *rosa* [ро́са]
        | ti | всегда [ти] | *nātiō* [на́:тио:]
        | h | лёгкий выдох, как в англ. hat (голос в приложении итальянский и *h* не произносит) | *hortus*
        | ph, th, ch | [п], [т], [к] с придыханием (греческие слова) | *philosophus*
        | x | [кс] | *saxum*
        Удвоенные согласные произносятся вдвое дольше одиночных, как в русском «ванна»: *puel-la*, *op-pidum*.
        # Гласные и дифтонги
        Гласные бывают краткие и долгие, и это различает слова: *mālum* «яблоко» и *malum* «зло», *pōpulus* «тополь» и *populus* «народ». Долгий гласный длится примерно вдвое дольше и в учебных текстах помечается чертой сверху, макроном: *ā ē ī ō ū*. Чёрточек римляне не ставили, хотя в надписях долгий гласный иногда отмечен особым значком, апексом. В курсе макроны стоят везде, а при вводе ответа их можно не набирать.
        Долгота различает не только слова, но и формы одного слова: *venit* «приходит», *vēnit* «пришёл».
        Дифтонги произносятся одним слогом: *ae* [ай], *oe* [ой], *au* [ау]: *Caesar* [ка́йсар], *poena* [по́йна], *aurum* [а́урум]. Буква *y* в греческих словах звучит как немецкое ü или французское u.
        # Чего не делать по русской привычке
        Безударные гласные в латыни не ослабляются. По-русски безударное *о* звучит как [а], здесь этого нет: *Rōmānus* читается [ро:ма́:нус], *oppidum* начинается с ясного [о]. Согласные перед *e* и *i* не смягчаются: *lībertīnus* с твёрдыми [л] и [т].
        Перед *s* и *t* звонкое *b* оглушается: *urbs* [урпс]. Сочетание *gu* перед гласным после *n* звучит как [гw]: *lingua* [ли́нгwа]. Конечное *m* произносилось слабо, гласный перед ним становился носовым.
        ! Справка: откуда «Цезарь»
        ! В народной речи дифтонг *ae* рано стянулся в [э], а *c* перед передними гласными к концу античности смягчилось и дало [ц] или [ч]. Немцы заимствовали имя *Caesar* раньше этого: *Kaiser* сохраняет и [к], и дифтонг. Русское «цезарь» и французское *César* отражают позднее произношение. Во французском судьба *c* зависела от следующего гласного: перед *e* звучит [s] (*centum* → *cent*), перед *a* звучит [ʃ] (*cārum* → *cher*), перед *o* и *u* сохранилось [k] (*cor* → *cœur*).`),
      d('Как это читается и пишется', 16, 'snd sp'),
      rule('Долгота слога и ударение', `
        Латинское ударение не свободное, как в русском, а вычисляется по одному правилу. Чтобы им пользоваться, нужно различать долготу гласного и долготу слога.
        # Деление на слоги
        В слове столько слогов, сколько гласных и дифтонгов. Граница проходит так:
        - одиночный согласный отходит к следующему слогу: *do-mi-nus*; *qu* считается одним согласным: *a-qua*, как и *ph*, *th*, *ch*;
        - два гласных подряд, если это не дифтонг, принадлежат разным слогам: *fī-li-a*, *Ve-nu-si-a*;
        - из группы согласных к следующему слогу отходит только последний: *op-pi-dum*, *pu-el-la*, *ma-gis-ter*;
        - взрывной с плавным (*b, p, d, t, g, c* + *l, r*; *mūta cum liquidā*) не разделяется и отходит целиком: *te-ne-brae*, *fe-nes-tra*.
        # Долгота слога
        Слог, который кончается на краткий гласный, краток. Все остальные долги: по природе, если в слоге долгий гласный или дифтонг (*cu-lī-na*, *Cae-sar*), по положению, если он закрыт согласным (*pu-el-la*, *fe-nes-tra*). Буква *x* обозначает два звука, поэтому слог перед ней тоже закрыт: *saxum* звучит [сак-сум].
        Отсюда видно, почему *te-ne-brae* ударно на первом слоге: группа *br* ушла к последнему слогу, и предпоследний остался открытым и кратким.
        Гласный перед другим гласным, как правило, краток: *fīlia*, *Venusia*. Поэтому слова на *-ia*, *-ius*, *-ium* почти всегда ударны на третьем слоге от конца.
        # Закон предпоследнего слога
        - Последний слог ударения не несёт (кроме односложных слов).
        - Двусложные слова ударны на первом слоге: *PA-ter*, *HOR-tus*.
        - В многосложных всё решает предпоследний слог: если он долгий, ударение на нём; если краткий, ударение отходит на третий от конца.
        > pu-EL-la = долгий по положению
        > cu-LĪ-na = долгий по природе
        > OP-pi-dum = предпоследний краткий, ударение на третьем от конца
        > Ve-NU-si-a = то же
        Дальше третьего слога от конца ударение не отходит никогда, поэтому в длинных словах оно стоит ближе к концу: *lī-ber-TĪ-nus*. Частица *-que* «и» примыкает к слову и считается его слогом: *po-pu-LUS-que*.
        ! Справка: почему во французском ударение на последнем слоге
        ! Французский унаследовал латинское ударение, но в народной речи Галлии безударные слоги после ударного ослабли и отпали. Ударный слог стал последним: *TA-bu-la* → table, *cī-vi-TĀ-tem* → cité, *can-TĀ-re* → chanter. Поэтому по французскому слову часто можно угадать, где стояло латинское ударение.`),
      tab('Слоги и ударение', 'Разделите слово на слоги через дефис и выпишите ударный слог. Долготы можно не ставить.', ['Слово', 'По слогам', 'Ударный слог'], [
        ['puella', '?pu-el-la', '?el'], ['culīna', '?cu-lī-na', '?lī'], ['oppidum', '?op-pi-dum', '?op'], ['fenestra', '?fe-nes-tra', '?nes'],
        ['Rōmānus', '?Rō-mā-nus', '?mā'], ['dominus', '?do-mi-nus', '?do'], ['capella', '?ca-pel-la', '?pel'], ['magister', '?ma-gis-ter', '?gis'],
        ['lībertīnus', '?lī-ber-tī-nus', '?tī'], ['Venusia', '?Ve-nu-si-a', '?nu'], ['ambulat', '?am-bu-lat', '?am'], ['Horātius', '?Ho-rā-ti-us', '?rā'],
        ['senātor', '?se-nā-tor', '?nā'], ['tabula', '?ta-bu-la', '?ta']]),
      sort('Куда падает ударение', 'Разложите слова по тому, на какой слог падает ударение.', ['на предпоследний', 'на третий от конца'], [
        'puella, culīna, Rōmānus, capella, fenestra, amīcus, labōrat, senātor, Augustus, Catullus, Minerva, Neptūnus, Maecēnās', 'Horātius, oppidum, dominus, Venusia, fēmina, Italia, ambulat, iterum, tabula, Cicerō, Vergilius, Ovidius, Rōmulus, Brundisium, subitō']),
      d('Ударный слог', 18, 'acc'),
      d('Долгота и ударение', 10, 'sy st'),
      rule('Прочитайте вслух: крылатые слова', `
        Читайте каждую строку вслух несколько раз. Значение слов пока не важно: следите за тем, чтобы *c* звучало как [к], *v* как [w], *ae* как [ай], а ударение стояло по закону предпоследнего слога. *Carpe* и *Caesar* звучат «карпе» и «кайсар».
        > Vēnī, vīdī, vīcī. = Пришёл, увидел, победил. Слова Цезаря о победе при Зеле, 47 год до н. э.: по Плутарху, из письма другу в Рим, по Светонию, надпись в его триумфе
        > Ālea iacta est. = Жребий брошен. Слова Цезаря при переходе Рубикона, 49 год до н. э.; у Светония порядок слов другой: iacta ālea est
        > Ō tempora! Ō mōrēs! = О времена! О нравы! Цицерон, первая речь против Катилины
        > Carpe diem. = Лови день. Гораций, «Оды» I, 11
        > Senātus populusque Rōmānus. = Сенат и народ римский: SPQR на надписях, монетах и до сих пор на крышках люков Рима
        > Avē, imperātor, moritūrī tē salūtant. = Здравствуй, император, идущие на смерть приветствуют тебя. Светоний, «Божественный Клавдий» 21
        > Gutta cavat lapidem. = Капля долбит камень. Овидий, «Письма с Понта» IV, 10, 5
        > Per aspera ad astra. = Через тернии к звёздам. Пословица, восходит к Сенеке
        > Exēgī monumentum aere perennius. = Я воздвиг памятник прочнее меди. Гораций, «Оды» III, 30: этим стихотворением кончается наш курс`),
    ] },
    { t: 'Кто где', note: 'es:tr 10, big1:tr 8, au1:tr 4, nt1 8', s: [
      w(`puer = Мальчик ;  ; мужской род; фр. puéril «ребяческий»
        puella = Девочка ;  ; женский род
        pater = Отец ;  ; мужской род; фр. père
        māter = Мать ;  ; женский род; фр. mère
        fīlius = Сын ;  ; мужской род; фр. fils
        fīlia = Дочь ;  ; женский род; фр. fille
        servus = Раб ;  ; мужской род; фр. serf «крепостной», servir «служить»
        fēmina = Женщина ;  ; женский род; фр. femme`, 'Слова карточками: семья и дом'),
      w(`vīlla = Усадьба, загородный дом ;  ; женский род; фр. ville «город»: усадьбы со временем разрослись в деревни и города
        hortus = Сад ;  ; мужской род; фр. horticulture «садоводство»
        culīna = Кухня ;  ; женский род; фр. culinaire «кулинарный»; cuisine происходит от другого слова, coquīna
        oppidum = Городок ;  ; средний род
        capella = Коза ;  ; женский род; уменьшительное от capra «коза», отсюда фр. chèvre
        nūtrīx = Кормилица, няня ;  ; женский род; фр. nourrice (из позднего nūtrīcia)
        est = Есть, является; находится ;  ; фр. est
        sunt = Есть, находятся (их много) ;  ; фр. sont
        in = В, на (где?) ; in hortō, in culīnā ; фр. en
        nōn = Не ;  ; фр. non
        et = И ;  ; фр. et
        sed = Но
        ubi = Где ;  ; фр. où
        quis = Кто ;  ; родственно фр. qui
        ecce = Вот
        ibi = Там ; Ibi est capella.
        salvē = Здравствуй ;  ; того же корня фр. salut
        valē = Прощай, до свидания ;  ; буквально «будь здоров»; фр. valoir «стоить»
        quid agis = Как дела? ; Salvē! Quid agis? ; фраза целиком, буквально «что делаешь?»
        bene = Хорошо ;  ; фр. bien
        ita = Да; так
        minimē = Нет, вовсе нет`, 'Слова карточками: где и кто'),
      w(`magnus = Большой ;  ; фр. magnifique «великолепный»
        parvus = Маленький
        bonus = Хороший ;  ; фр. bon
        fessus = Усталый
        Rōmānus = Римский; римлянин ;  ; фр. romain
        lībertīnus = Вольноотпущенник ;  ; бывший раб
        semper = Всегда
        via = Дорога, путь ;  ; женский род; фр. voie, voyage «путешествие»
        aqua = Вода ;  ; женский род; фр. eau, aquarelle «акварель»
        terra = Земля ;  ; женский род; фр. terre
        vīta = Жизнь ;  ; женский род; фр. vie, vital «жизненный»`, 'Слова карточками: какой, дорога, вода, жизнь'),
      rule('Именительный падеж. Связка esse', `
        Латынь — язык флективный: отношения слов в предложении выражаются окончаниями, а не порядком слов и не предлогами. Как и в русском, у имени три рода (мужской, женский, средний), два числа и шесть падежей: *nōminātīvus* (именительный), *genetīvus* (родительный), *datīvus* (дательный), *accūsātīvus* (винительный), *ablātīvus* (отложительный, или аблатив: в нём слились три древних падежа, поэтому он отвечает на вопросы «откуда», «чем» и «где») и *vocātīvus* (звательный).
        # Nominativus
        Именительный падеж называет подлежащее и именную часть сказуемого:
        > Quīntus est puer. = Квинт — мальчик.
        > Pullia est nūtrīx. = Пуллия — кормилица.
        # Артикля нет
        Латынь обходится без артикля: *puella* значит и «девочка», и «эта девочка», как в русском. Французский артикль вырос из латинского указательного местоимения *ille* «тот»: *illa fīlia* → la fille. В латыни Горация до этого ещё далеко.
        # Связка est, sunt
        Глагол *esse* «быть» в настоящем времени, в отличие от русского, как правило, стоит в предложении: *Quīntus est puer*. Опускают его в пословицах и кратких изречениях, где важна сжатость: *Ubi bene, ibi patria*. В переводах на латынь ставьте связку всегда. *Est* значит также «находиться» и «существовать»: *In hortō est capella* «В саду (есть) коза». При двух и более подлежащих стоит форма множественного числа *sunt*: *Pater et fīlius in hortō sunt*.
        Отрицание *nōn* ставится перед тем словом, которое отрицается, чаще всего перед глаголом: *Dāvus nōn est in culīnā*. Вопрос со словами *quis* «кто» и *ubi* «где» строится без всякой перестановки: *Ubi est Dāvus?* Вопрос без вопросительного слова в разговоре передаётся одной интонацией, а в письменной речи к первому слову обычно присоединяется частица *-ne*: *Labōratne Dāvus?*
        Сочетания *in vīllā* «в усадьбе», *in hortō* «в саду», *in oppidō* «в городке» пока запоминайте целиком: это не именительный падеж, а аблатив места, о нём тема 5.
        ! Французский
        ! *est* и *sunt* живут во французском почти без изменений: est, sont. Даже орфография *est* сохранила латинское *s*, которое не произносится с XIII века.`),
      d('Есть, где, кто', 16, 'es:gap,fix,tr,ord,ear'),
      sort('Какого рода', 'Разложите слова по родам. Род у слов на -a и -us подсказывает окончание, у остальных его надо помнить.', ['мужской', 'женский', 'средний'], [
        'puer, pater, fīlius, servus, hortus, lībertīnus', 'puella, māter, fīlia, fēmina, vīlla, culīna, capella, nūtrīx, via, aqua, terra, vīta', 'oppidum']),
      tab('Кто где', 'Напишите по-латыни, кто где находится.', ['Кто', 'Где', 'По-латыни'], [
        ['Квинт', 'в саду', '?Quīntus in hortō est'], ['Пуллия', 'на кухне', '?Pullia in culīnā est'], ['отец', 'в городке', '?Pater in oppidō est'],
        ['Пуллия и Дав', 'в усадьбе', '?Pullia et Dāvus in vīllā sunt'], ['коза', 'не на кухне', '?Capella nōn est in culīnā'], ['сын и дочь', 'в саду', '?Fīlius et fīlia in hortō sunt'],
        ['вода', 'на кухне', '?Aqua in culīnā est'], ['мать и дочь', 'не в городке', '?Māter et fīlia nōn sunt in oppidō'], ['дорога', 'там', '?Via ibi est'], ['кормилица', 'в усадьбе', '?Nūtrīx in vīllā est']]),
      d('Слова в деле', 22, 'w1a w1b w1f m1'),
      cloze('Кто где в усадьбе', 'Вечер, вся семья дома, кроме отца. Впишите пропущенные слова: подсказка справа от поля.', `
        Pater in oppidō {est:есть}. Quīntus et Pullia in vīllā {sunt:есть}. Dāvus {nōn:не} est in culīnā. {Ubi:где} est Dāvus? Dāvus in hortō est: fessus est. {Quis:кто} est in culīnā? Pullia in culīnā est. Vīlla parva est, {sed:но} {bona:хорошая}. {Ecce:вот} capella {et:и} puer!
        Ubi est {aqua:вода}? Aqua {ibi:там} est, in culīnā. {Via:дорога} nōn magna est, sed bona. Vīlla nōn est in {oppidō:в городке}, et {terra:земля} bona est. Fēmina in culīnā {est:есть}: {nūtrīx:кормилица} est.
        Ecce pater in vīllā! «Salvē, Pullia! {Quid agis:как дела}?» — «{Bene:хорошо}!» — «Et ubi est Dāvus?» — «Dāvus {semper:всегда} fessus est!» — «{Valē:прощай}, vīta {bona:хорошая}!»`),
      dlg('Диалог: отец на минуту заглянул домой. Вы — Пуллия', `
        Flaccus: Salvē, Pullia! Ubi est Quīntus?
        —: Здравствуй! Квинт в саду. = Salvē! Quīntus in hortō est
        Flaccus: Et ubi est Dāvus? In hortō?
        —: Нет, Дава нет в саду. Дав на кухне. = Minimē, Dāvus nōn est in hortō. Dāvus in culīnā est // Minimē, Dāvus in hortō nōn est. Dāvus in culīnā est
        Flaccus: In culīnā? Dāvus fessus est?
        —: Да, Дав всегда усталый. = Ita, Dāvus semper fessus est // Ita, semper fessus est
        Flaccus: Et capella? Ubi est capella?
        —: Вот коза! Коза в саду. = Ecce capella! Capella in hortō est
        Flaccus: Bona capella! Et aqua? Aqua in culīnā est?
        —: Нет, воды на кухне нет: вода там, в саду. = Minimē, aqua nōn est in culīnā: aqua ibi est, in hortō // Minimē, aqua in culīnā nōn est: aqua ibi est, in hortō
        Flaccus: Et Quīntus? Quīntus fessus est?
        —: Нет, Квинт не устал. Квинт хороший мальчик! = Minimē, Quīntus nōn est fessus. Quīntus est puer bonus // Minimē, Quīntus nōn est fessus. Quīntus bonus puer est
        Flaccus: Bene! Quid agis, Pullia?
        —: Хорошо! Жизнь в усадьбе хорошая. = Bene! Vīta in vīllā bona est
        Flaccus: Valē, Pullia!
        —: Прощай! = Valē!`),
      d('По картинке: кто где', 12, 'pk1 pk1f'),
      d('Длинные фразы', 10, 'big1:tr'),
      R1,
      qs('Вопросы к главе', R1, `
        Где находится Венузия? => в Апулии | в Риме | на Сицилии
        Кто в саду вместе с Квинтом и Давом? => коза | кухня | кормилица
        Кто отец Квинта по положению? => вольноотпущенник, бывший раб | знатный римлянин | раб
        Ubi est Venusia? Ответьте по-латыни. => in Āpūliā // Venusia in Āpūliā est
        Quis est nūtrīx? Ответьте по-латыни. => Pullia // Pullia est nūtrīx // Pullia nūtrīx est
        Ubi est pater? Ответьте по-латыни. => in oppidō // pater in oppidō est
        Ubi est Dāvus? Ответьте по-латыни. => in hortō // Dāvus in hortō est // sub arbore // Dāvus in hortō est, sub arbore
        Каким рабом выглядит Дав? => ленивым: он всегда устал | строгим | очень хорошим`),
      d('Известные латинские фразы', 12, 'au1:tr au1t'),
      culture('Венузия', `
        Квинт Гораций Флакк родился 8 декабря 65 года до н. э. в Венузии, на границе Апулии и Лукании, в той части Италии, которую на карте видно как подъём «сапога». Город был римской колонией: в 291 году до н. э., в конце войн с самнитами, сюда вывели, по Дионисию Галикарнасскому, около двадцати тысяч поселенцев, чтобы держать в руках горную область. Через Венузию прошла *Via Appia*, главная дорога из Рима на юг, к портам Брундизия и к Греции.
        Сам Гораций шутил, что не знает, апулиец он или луканец: колонисты Венузии пахали землю по обе стороны границы.
        > Lūcānus an Āpulus anceps = луканец или апулиец, не разберёшь (Сатиры II, 1, 34)
        Сегодня это город Веноза в Базиликате. Там показывают «дом Горация», хотя на деле это остатки римских терм, и стоит памятник поэту. Имена Флакка, Дава и, возможно, Пуллии (чтение этой строки в рукописях спорно) взяты из жизни и стихов Горация; подробности домашней жизни мы додумали, но так, чтобы они не спорили с тем, что о нём известно.`),
    ] },
    { t: 'Кто что делает', note: 'v:tr 7, fo:tr 5, big2:tr 8, au2:tr 4, nt2 6', s: [
      w(`labōrat = Работает ;  ; фр. labourer «пахать»
        dormit = Спит ;  ; фр. dormir
        sedet = Сидит
        cantat = Поёт ;  ; фр. chanter
        clāmat = Кричит ;  ; фр. réclamer «требовать», proclamer «провозглашать»
        rīdet = Смеётся ;  ; фр. rire
        currit = Бежит ;  ; фр. courir
        venit = Приходит ;  ; фр. venir
        ambulat = Гуляет, ходит ;  ; фр. ambulance «скорая помощь»: когда-то передвижной госпиталь, шедший за армией
        cēnat = Ужинает
        hodiē = Сегодня ;  ; фр. aujourd'hui
        mox = Скоро
        subitō = Вдруг ;  ; фр. subit «внезапный»
        iterum = Снова
        emit = Покупает
        vendit = Продаёт ;  ; фр. vendre
        forum = Площадь, рынок ; in forō ; средний род; центр каждого римского города
        taberna = Лавка ; in tabernā ; женский род; фр. taverne «трактир»
        mercātor = Торговец ;  ; мужской род; фр. mercantile «торгашеский»
        pānis = Хлеб ;  ; мужской род; фр. pain
        vīnum = Вино ;  ; средний род; фр. vin
        piscis = Рыба ;  ; мужской род; фр. poisson
        pōmum = Плод, фрукт (яблоко, груша) ;  ; средний род; фр. pomme
        pretium = Цена ;  ; средний род; фр. prix
        cārus = Дорогой ;  ; фр. cher
        vīlis = Дешёвый ;  ; фр. vil «низкий, подлый»: дешёвое стало презренным
        quantī cōnstat = Сколько стоит? ; Quantī cōnstat piscis? ; фраза целиком; из cōnstāre фр. coûter`, 'Слова карточками: что делают и на рынке'),
      rule('Глагол: третье лицо настоящего времени', `
        Латинская глагольная форма собирается из основы и личного окончания. Окончание *-t* обозначает третье лицо единственного числа: «он, она, оно». Отдельное местоимение-подлежащее не нужно, лицо уже выражено окончанием: *labōrat* «(он, она) работает».
        > Pullia labōrat. = Пуллия работает.
        > Dormit. = Он спит. Она спит.
        # Основы
        Перед окончанием стоит основа. По её последнему звуку глаголы делятся на четыре спряжения.
        | Спряжение | Основа | Форма на -t
        | I | *labōrā-* | *labōrat*
        | II | *sedē-* | *sedet*
        | III | *curr-*, с соединительным гласным | *currit*
        | IV | *dormī-* | *dormit*
        Долгий гласный основы перед конечным *-t* сократился, поэтому в *labōrat* и *dormit* он краток; в других лицах долгота вернётся: *labōrās* «ты работаешь». По форме на *-it* нельзя отличить III спряжение от IV, для этого нужен инфинитив (тема 3).
        *Venit* с кратким *e* значит «приходит», *vēnit* с долгим «пришёл»: это другая основа, основа перфекта.
        # Время и вид
        Латинский презенс обозначает и действие вообще, и действие, которое происходит сейчас: *Pullia labōrat* «Пуллия работает» и «Пуллия сейчас работает». Отдельной формы для действия в момент речи, как is working в английском, в латыни нет.
        # Порядок слов
        Обычный порядок латинской прозы: подлежащее в начале, глагол в конце, всё остальное между ними: *Dāvus sub arbore dormit*. Но порядок свободен, потому что смысл держится на окончаниях: перестановка меняет только то, что выделено. *Dormit Dāvus* скорее «Спит-то Дав». В переводах на латынь курс принимает любой порядок верных слов.
        ! Французский
        ! В современном французском латинское *-t* третьего лица выпало из произношения и местами из письма: *cantat* → il chante. Но в *est-il*, *dit-il*, *fait-il* (из *est*, *dīcit*, *facit*) оно слышно до сих пор. По их образцу -t- стали вставлять и туда, где оно давно исчезло: *a-t-il*, *chante-t-il*.`),
      d('Что делают', 18, 'v:gap,fix,tr,ord,ear fo:gap,tr,fix'),
      tab('Кто что делает', 'Составьте фразу по-латыни.', ['Кто', 'Где', 'Что делает', 'По-латыни'], [
        ['Пуллия', 'на кухне', 'работает', '?Pullia in culīnā labōrat'], ['Дав', 'в саду', 'спит', '?Dāvus in hortō dormit'], ['отец', 'в городке', 'гуляет', '?Pater in oppidō ambulat'],
        ['дочь', 'в усадьбе', 'поёт', '?Fīlia in vīllā cantat'], ['коза', 'в саду', 'бегает', '?Capella in hortō currit'], ['мальчик', 'на кухне', 'ужинает', '?Puer in culīnā cēnat'],
        ['торговец', 'на рынке', 'продаёт', '?Mercātor in forō vendit'], ['Пуллия', 'в лавке', 'делает покупки', '?Pullia in tabernā emit'], ['Квинт', 'на дороге', 'бежит', '?Quīntus in viā currit'], ['торговец', 'в лавке', 'спит', '?Mercātor in tabernā dormit']]),
      cloze('День в усадьбе и на рынке', 'Впишите глаголы в нужной форме: перевод справа от поля.', `
        Pater in oppidō {ambulat:гуляет}. Quīntus in hortō {sedet:сидит} et {cantat:поёт}. Pullia in culīnā {cēnat:ужинает}. Subitō capella {currit:бежит} et {clāmat:кричит}. Servus nōn {labōrat:работает}; servus {iterum:снова} {dormit:спит}. Puer {rīdet:смеётся}.
        {Hodiē:сегодня} Pullia et Quīntus in {forō:на рынке} sunt. Forum magnum est, et {mercātor:торговец} clāmat: «Pānis bonus! {Piscis:рыба} magnus!» Pullia {emit:покупает}, mercātor {vendit:продаёт}.
        «{Quantī cōnstat:сколько стоит} vīnum?» — «Vīnum {cārum:дорогое} est, sed {pānis:хлеб} vīlis est.» Quīntus in {tabernā:в лавке} sedet et {rīdet:смеётся}: {pōmum:яблоко} bonum est. {Mox:скоро} Pullia et Quīntus in vīllā sunt.`),
      d('Слова в деле', 22, 'w2a w2b w2f m2 p'),
      dlg('Диалог: как прошёл день', `
        Flaccus: Salvē, Pullia! Ubi est Quīntus?
        —: Квинт в саду: сидит и поёт. = Quīntus in hortō est: sedet et cantat // Quīntus in hortō sedet et cantat
        Flaccus: Et Dāvus? Dāvus hodiē labōrat?
        —: Нет, Дав не работает: Дав снова спит. = Minimē, Dāvus nōn labōrat: Dāvus iterum dormit // Minimē, Dāvus hodiē nōn labōrat: iterum dormit
        Flaccus: Iterum! Et capella?
        —: Коза бегает по саду и кричит. = Capella in hortō currit et clāmat
        Flaccus: Capella clāmat, Dāvus dormit… ecce vīlla Rōmāna!`),
      dlg('Диалог: на рынке в Венузии. Вы — Пуллия, торговец расхваливает рыбу', `
        Mercātor: Salvē, nūtrīx! Ecce pānis bonus! Ecce piscis magnus!
        —: Здравствуй! Сколько стоит рыба? = Salvē! Quantī cōnstat piscis? // Salvē! Piscis quantī cōnstat?
        Mercātor: Piscis? Pretium parvum est!
        —: Цена не маленькая: рыба дорогая! = Pretium nōn parvum est: piscis cārus est // Pretium parvum nōn est: piscis cārus est
        Mercātor: Minimē! Piscis bonus est, et nōn cārus.
        —: А хлеб? Хлеб хороший? = Et pānis? Pānis bonus est? // Et pānis? Bonus est pānis?
        Mercātor: Ita! Pānis bonus et vīlis est.
        —: Хорошо! А где Квинт? = Bene! Et ubi est Quīntus? // Bene! Ubi est Quīntus?
        Mercātor: Puer? Ecce puer: in tabernā sedet!
        —: Квинт! Мальчик снова сидит в лавке! = Quīntus! Puer iterum in tabernā sedet // Quīntus! Iterum in tabernā sedet puer
        Mercātor: Puer bonus est. Valē, nūtrīx!
        —: Прощай, торговец! = Valē, mercātor! // Valē!`),
      d('По картинке: отец пришёл', 12, 'pk2 pk2f'),
      d('Длинные фразы', 10, 'big2:tr'),
      R1b,
      qs('Вопросы к главе', R1b, `
        Кто работает в городке? => отец | Дав | Пуллия
        Что делает Пуллия на кухне? => готовит ужин | спит | поёт
        Куда вбегает коза? => в кухню | в городок | под дерево
        Почему Пуллия не смеётся вместе с Квинтом? => она сердита | она спит | её нет дома
        Ubi labōrat pater? Ответьте по-латыни. => in oppidō // pater in oppidō labōrat
        Quis in hortō cantat? Ответьте по-латыни. => Quīntus // Quīntus cantat // Quīntus in hortō cantat
        Quis sub arbore dormit? Ответьте по-латыни. => Dāvus // Dāvus dormit // Dāvus sub arbore dormit
        Почему отец смеётся? => Дав при нём работает, а без него спал | Дав снова спит под деревом | коза опять вбежала в кухню`),
      d('Известные латинские фразы', 12, 'au2:tr au2t'),
      { ...free('Опишите картинку', 'Посмотрите на картинку и опишите по-латыни, что происходит: кто где и что делает. Пять-шесть коротких фраз, глагол в конце.', 'Pullia in culīnā est. Pullia nōn rīdet: Pullia clāmat. Capella in culīnā est; capella currit. Quīntus nōn clāmat: Quīntus rīdet. Dāvus in hortō dormit; Dāvus nōn labōrat.'), fk: 'freePic' },
      free('Мой дом', 'Опишите по-латыни свой дом и семью: кто где и что делает. Пять-шесть фраз из знакомых слов.', 'Ecce vīlla parva, sed bona. Pater in oppidō labōrat. Māter in culīnā est et cantat. Fīlius in hortō currit et rīdet. Fīlia nōn dormit: fīlia sedet. Servus nōn est in vīllā. Hodiē māter in forō emit: pānis vīlis est, sed vīnum cārum est.'),
      culture('Сын вольноотпущенника', `
        Отец Горация был рабом и получил свободу ещё до рождения сына. Как он оказался в рабстве, источники не говорят. По одному предположению, он был свободным жителем Венузии и попал в плен в Союзническую войну 91–88 годов до н. э., когда город воевал против Рима. По другому, он был общественным рабом колонии: граждане Венузии числились в Горациевой трибе, и отсюда могло взяться его родовое имя *Horātius*. Освобождённый обычно брал родовое имя того, кто его отпустил. По отношению к бывшему хозяину такой человек назывался *lībertus*, а по сословию *lībertīnus*. О матери Гораций не пишет ни слова, поэтому в нашем рассказе её нет.
        Вольноотпущенник был римским гражданином, но не полноправным: на высшие должности путь был закрыт, а происхождение помнили. Сын такого отца рождался уже свободным, однако ему долго припоминали отца. Гораций сам пишет о себе в Сатирах: *lībertīnō patre nātum* «рождённого от отца-вольноотпущенника» — и повторяет эти слова трижды, с вызовом.
        Флакк служил *coāctor*, сборщиком платежей на аукционах: брал небольшой процент с покупателей и продавцов. Денег хватило на усадьбу и, позднее, на лучшую школу Рима для сына. Гораций никогда не стыдился отца и писал, что, будь у него выбор, другого бы не взял.
        # Форум римского городка
        Работа Флакка шла на форуме: так называлась главная площадь каждого римского города. Вокруг форума стояли храмы, базилика для суда и сделок и ряды *tabernae*, лавок: тесное помещение с широким проёмом на улицу, где днём торговали, а ночью запирали товар деревянными ставнями. Каждый восьмой день, *nūndinae*, крестьяне со всей округи свозили на форум свой товар, и в такой день шли и торги, на которых служил Флакк.
        За мерами и весами следили выборные чиновники, эдилы. В Помпеях на форуме сохранился каменный стол с выемками разного объёма, эталонами мер для зерна и масла: покупатель мог проверить, не обманывает ли торговец.
        Мелкой монетой был медный асс; сестерций стоил четыре асса, серебряный денарий — шестнадцать. На стене помпейской таверны хозяйка Гедона написала прейскурант: за асс вино, за два асса вино получше, за четыре фалернское. Надпись на сто с лишним лет моложе нашего рассказа.
        > Assibus hīc bibitur; dipundium sī dederis, meliōra bibēs; quārtum sī dederis, vīna Falerna bibēs = Здесь пьют за асс; дашь два — выпьешь лучшего; дашь четыре — будешь пить фалернское (Помпеи, CIL IV 1679)`),
    ] },
  ],
  test: 'acc sp snd es:fix,tr w1a w1f m1 au1t v:fix,tr fo:tr,fix w2a w2f m2 au2t big1:tr big2:tr',
});

/* картинки: сцена над шагом (по названию шага) и картинки к словам (имя файла = слово без долгот) */
{ const P = { 'Именительный падеж. Связка esse': 'c01-characters', 'Венузия': 'c01-venusia', 'Caput I. Venusia': 'c01-garden', 'Вопросы к главе': null, 'По картинке: кто где': 'c01-garden',
    'Caput I. Venusia (pars altera)': 'c01-goat-kitchen', 'Опишите картинку': 'c01-goat-kitchen', 'По картинке: отец пришёл': 'c01-father-arrives',
    'Диалог: на рынке в Венузии. Вы — Пуллия, торговец расхваливает рыбу': 'c01-market', 'Сын вольноотпущенника': 'c01-auction', 'Прочитайте вслух: крылатые слова': 'c01-roman-voices' };
  K.themes.c01.les.forEach(L => L.s.forEach(st => { if (P[st.t]) st.img = 'assets/la/' + P[st.t] + '.webp'; }));
  K.pics = 'ambulat aqua cantat capella carus cenat clamat culina currit dormit emit femina filia filius forum hortus laborat mater mercator nutrix oppidum panis pater piscis pomum pretium puella puer ridet sedet servus taberna terra vendit venit via vilis villa vinum'.split(' '); }
/* ---------- 30.12.2026: отработка правил по три шага, новые слова, второе чтение; занятия разделены ---------- */
{ const E = K._.E, S = (l, i) => K.themes.c01.les[l].s[i], B = K._.BANK.c01;
  const RA = read('Familia', `
    Ecce vīlla. In vīllā sunt nūtrīx et servus: nūtrīx est Pullia, servus est Dāvus. Quis est puer? Puer est Quīntus. Quīntus est fīlius.
    Et ubi est pater? Pater est Flaccus. Flaccus nōn est in vīllā: in oppidō est.
    Quis est in oppidō? In oppidō sunt fēmina et puella. Fēmina est māter, puella est fīlia.
    Ubi est Quīntus? In culīnā? Minimē! Quīntus et Dāvus in hortō sunt. Et capella? Capella nōn est in hortō. Ecce capella: in culīnā est! «Pullia! Ubi est Pullia?»
    ---
    Вот усадьба. В усадьбе кормилица и раб: кормилица — Пуллия, раб — Дав. Кто мальчик? Мальчик — Квинт. Квинт — сын.
    А где отец? Отец — Флакк. Флакка в усадьбе нет: он в городке.
    Кто в городке? В городке женщина и девочка. Женщина — мать, девочка — дочь.
    Где Квинт? На кухне? Вовсе нет! Квинт и Дав в саду. А коза? Козы в саду нет. Вот коза: она на кухне! «Пуллия! Где Пуллия?»`);
  const RB = read('In forō', `
    Māne Pullia et Quīntus in forō sunt. Forum magnum est. Mercātor in tabernā sedet et clāmat: «Ecce piscis bonus! Ecce vīnum bonum!»
    Pullia nōn respondet, nam piscis cārus est. Deinde vir Rōmānus intrat. «Salvē! Quantī cōnstat vīnum?» — «Vīnum bonum est, sed pretium parvum!» Vir rīdet et emit.
    Pullia iam fessa est. Sed ubi est Quīntus? Quīntus nōn adest! Pullia clāmat: «[Quīnte|Квинт! (обращение)], ubi [es|ты (есть)]?»
    Subitō puer respondet: «Hīc!» Ecce Quīntus: in tabernā sedet et cēnat. Pōmum magnum est, et mercātor nōn rīdet. Pullia fessa est, tamen rīdet.
    ---
    Утром Пуллия и Квинт на рынке. Рынок большой. Торговец сидит в лавке и кричит: «Вот хорошая рыба! Вот хорошее вино!»
    Пуллия не отвечает, ведь рыба дорогая. Потом входит римлянин. «Здравствуй! Сколько стоит вино?» — «Вино хорошее, а цена маленькая!» Мужчина смеётся и покупает.
    Пуллия уже устала. Но где Квинт? Квинта рядом нет! Пуллия кричит: «Квинт, где ты?»
    Вдруг мальчик отвечает: «Здесь!» Вот Квинт: сидит в лавке и ужинает. Яблоко большое, а торговец не смеётся. Пуллия устала, но всё-таки смеётся.`);
  E.bank('c01', '', {
    x1a: { hint: 'est, если подлежащее одно; sunt, если их два и больше. «В саду» in hortō, «на кухне» in culīnā.', T: ['Впишите пропущенное', `
      Pullia nūtrīx … . => est = Пуллия — кормилица.
      Pater et māter in vīllā … . => sunt = Отец и мать в усадьбе.
      Ubi … capella? => est = Где коза?
      Ubi … puer et puella? => sunt = Где мальчик и девочка?
      Quis … in culīnā? => est = Кто на кухне?
      Fēmina et fīlia in oppidō … . => sunt = Женщина и дочь в городке.
      Servus nōn … in hortō. => est = Раба нет в саду.
      Dāvus et capella in hortō … . => sunt = Дав и коза в саду.
      Puella in … est. (кухня) => culīnā = Девочка на кухне.
      Pater in … est. (городок) => oppidō = Отец в городке.
      Capella in … est. (сад) => hortō = Коза в саду.
      Nūtrīx in … est. (усадьба) => vīllā = Кормилица в усадьбе.
      … est fīlius? => Ubi = Где сын?
      … est servus? Dāvus. => Quis = Кто раб? Дав.
      Fīlius in hortō est, … fīlia in culīnā est. => sed // et = Сын в саду, а дочь на кухне.
      Pater … est in vīllā: in oppidō est. => nōn = Отца нет в усадьбе: он в городке.
      Quīntus … Dāvus in hortō sunt. => et = Квинт и Дав в саду.
      Oppidum … est vīlla. => nōn = Городок — не усадьба.`] },
    x1b: { nh: 'Короткие фразы: переведите на латынь', hint: 'est при одном подлежащем, sunt при двух и больше; nōn перед глаголом.', S: `
      Māter in culīnā {est|sunt}. = Мать на кухне.
      Fīlius et fīlia in oppidō {sunt|est}. = Сын и дочь в городке.
      Quis est nūtrīx? Pullia nūtrīx {est|sunt}. = Кто кормилица? Кормилица — Пуллия. // Quis est nūtrīx? Nūtrīx est Pullia.
      Ubi {sunt|est} pater et servus? = Где отец и раб?
      Puella nōn {est|sunt} in vīllā. = Девочки нет в усадьбе.
      Ecce hortus! Capella ibi {est|sunt}. = Вот сад! Коза там.
      Fēmina in vīllā {est|sunt}, sed puer in hortō est. = Женщина в усадьбе, а мальчик в саду. // Fēmina in vīllā est, et puer in hortō est.
      Servus et capella nōn {sunt|est} in culīnā. = Раба и козы нет на кухне.
      Salvē, māter! Ubi {est|sunt} pater? = Здравствуй, мать! Где отец?
      Pater ibi {est|sunt}, in oppidō. = Отец там, в городке.
      Ecce puella et capella! = Вот девочка и коза!
      Quis {est|sunt} in oppidō? = Кто в городке?
      Pullia et puella in culīnā {sunt|est}. = Пуллия и девочка на кухне.
      Quīntus fīlius {est|sunt}, nōn servus. = Квинт — сын, а не раб. // Quīntus est fīlius, nōn servus. // Quīntus est fīlius, sed nōn servus.
      Dāvus servus {est|sunt}, sed Flaccus nōn est servus. = Дав раб, а Флакк не раб. // Dāvus servus est, et Flaccus nōn est servus.
      Oppidum ibi {est|sunt}. = Городок там.` },
    x1c: { hint: 'Вопрос начинается с ubi или quis; связка est, sunt обязательна.', T: ['Скажите по-латыни', `
      Козы нигде не видно. Спросите, где она. => Ubi est capella?
      На кухне кто-то есть. Спросите, кто это. => Quis est in culīnā? // Quis in culīnā est?
      Вас ищут. Скажите, что Квинт в саду. => Quīntus in hortō est
      Пуллия и Дав куда-то пропали. Спросите, где они. => Ubi sunt Pullia et Dāvus?
      Покажите на Пуллию: «Вот кормилица!» => Ecce nūtrīx // Ecce Pullia
      «Отец на кухне?» — Ответьте: вовсе нет, он в городке. => Minimē, in oppidō est // Minimē, pater in oppidō est // Minimē: in oppidō est
      «Девочка в саду?» — Ответьте: да, она там. => Ita, ibi est // Ita, puella ibi est
      Поздоровайтесь с Давом и спросите, как дела. => Salvē, Dāve! Quid agis? // Salvē! Quid agis?
      У вас спрашивают, как дела. Ответьте: «Хорошо!» => Bene
      Попрощайтесь. => Valē
      Скажите, что Флакк не раб. => Flaccus nōn est servus // Flaccus servus nōn est
      Скажите, что мать и дочь в усадьбе. => Māter et fīlia in vīllā sunt
      Коза на кухне! Покажите на неё и скажите, где она. => Ecce capella! In culīnā est // Ecce capella! Capella in culīnā est // Ecce capella in culīnā
      Вас спросили, кто такой Дав. => Dāvus est servus // Dāvus servus est // Servus est // Servus
      Скажите, что женщины нет в городке. => Fēmina nōn est in oppidō // Fēmina in oppidō nōn est`] },
    x2a: { hint: 'Прилагательное согласуется в роде: bonus с мужским, bona с женским, bonum со средним. Оно не рифмуется с существительным: pater bonus, nūtrīx fessa.', T: ['Скажите по-латыни', `
      большая усадьба => vīlla magna
      большой городок => oppidum magnum
      большой сад => hortus magnus
      хороший отец => pater bonus
      хорошая мать => māter bona
      усталая кормилица => nūtrīx fessa
      усталый раб => servus fessus
      маленькая коза => capella parva
      маленький городок => oppidum parvum
      маленький мальчик => puer parvus
      римский мальчик => puer Rōmānus
      римская женщина => fēmina Rōmāna
      римский городок => oppidum Rōmānum
      хорошая вода => aqua bona
      хорошая жизнь => vīta bona
      усталый отец => pater fessus
      усталая мать => māter fessa
      большая дорога => via magna
      маленькая кухня => culīna parva
      хорошая земля => terra bona`] },
    x2b: { nh: 'Какой: переведите на латынь', hint: 'Прилагательное стоит в том же роде, что и существительное.', S: `
      Nūtrīx semper {fessa|fessus|fessum} est. = Кормилица всегда усталая.
      Oppidum {parvum|parvus|parva} est, sed bonum. = Городок маленький, но хороший.
      Pater {bonus|bona|bonum} est. = Отец хороший.
      Māter {fessa|fessus|fessum} nōn est. = Мать не усталая.
      Fēmina {Rōmāna|Rōmānus|Rōmānum} in viā est. = Римская женщина на дороге.
      Via {magna|magnus|magnum} est, sed vīlla parva est. = Дорога большая, а усадьба маленькая. // Via magna est, et vīlla parva est.
      Terra {bona|bonus|bonum} est, sed hortus parvus est. = Земля хорошая, но сад маленький.
      Venusia oppidum {Rōmānum|Rōmānus|Rōmāna} est. = Венузия — римский городок.
      Capella {parva|parvus|parvum} in hortō est. = Маленькая коза в саду.
      Aqua ibi {bona|bonus|bonum} est. = Вода там хорошая.
      Quīntus puer {Rōmānus|Rōmāna|Rōmānum} est, sed pater lībertīnus est. = Квинт — римский мальчик, а отец — вольноотпущенник. // Quīntus puer Rōmānus est, et pater lībertīnus est.
      Culīna nōn {magna|magnus|magnum} est. = Кухня не большая.
      Servus {bonus|bona|bonum} semper in vīllā est. = Хороший раб всегда в усадьбе.
      Vīta in oppidō nōn semper {bona|bonus|bonum} est. = Жизнь в городке не всегда хорошая.
      Puella {parva|parvus|parvum} est, sed nōn fessa. = Девочка маленькая, но не усталая.
      Hortus {magnus|magna|magnum} et bonus est. = Сад большой и хороший.` },
    x2c: { hint: 'Сначала вспомните род существительного, потом поставьте прилагательное.', T: ['Возразите или ответьте по-латыни', `
      Vīlla magna est? (Нет, маленькая.) => Minimē, vīlla parva est // Minimē, parva est // Vīlla parva est
      Oppidum parvum est? (Нет, большое.) => Minimē, oppidum magnum est // Minimē, magnum est // Oppidum magnum est
      Nūtrīx fessa est? (Да, всегда.) => Ita, nūtrīx semper fessa est // Ita, semper fessa est
      Pater Rōmānus est? (Нет, он вольноотпущенник.) => Minimē, pater lībertīnus est // Minimē, lībertīnus est
      Aqua bona est? (Нет, не хорошая.) => Minimē, aqua nōn bona est // Minimē, aqua bona nōn est // Minimē, nōn bona est // Minimē, nōn est bona
      Quis est fessus? (Дав.) => Dāvus // Dāvus fessus est // Dāvus est fessus
      Quis est fessa? (Мать.) => Māter // Māter fessa est // Māter est fessa
      Скажите, что дочь маленькая. => Fīlia parva est
      Скажите, что сын маленький. => Fīlius parvus est
      Вам нравится сад. Скажите, что он большой и хороший. => Hortus magnus et bonus est // Hortus bonus et magnus est
      Вам нравится кухня. Скажите, что она большая и хорошая. => Culīna magna et bona est // Culīna bona et magna est
      Скажите, что мать и кормилица в усадьбе, а Дав на дороге. => Māter et nūtrīx in vīllā sunt, sed Dāvus in viā est // Māter et nūtrīx in vīllā sunt, et Dāvus in viā est
      Покажите: «Вот римский городок!» => Ecce oppidum Rōmānum
      Покажите: «Вот хорошая коза!» => Ecce capella bona // Ecce bona capella
      Скажите, что жизнь хорошая. => Vīta bona est`] },
    x4a: { hint: 'Окончание -t уже значит «он, она, оно». Отдельного слова для «он» не нужно.', T: ['Скажите одним словом по-латыни', `
      он спит => dormit
      она поёт => cantat
      он кричит => clāmat
      она смеётся => rīdet
      он бежит => currit
      она приходит => venit
      он гуляет => ambulat
      она ужинает => cēnat
      он сидит => sedet
      она работает => labōrat
      он не спит (два слова) => nōn dormit
      она не смеётся (два слова) => nōn rīdet
      он снова спит (два слова) => iterum dormit
      она всегда работает (два слова) => semper labōrat
      он вдруг кричит (два слова) => subitō clāmat
      она скоро приходит (два слова) => mox venit`] },
    x4b: { nh: 'Без подлежащего: переведите на латынь', hint: 'Если ясно, о ком речь, подлежащее не повторяют: In hortō est: dormit.', S: `
      Ubi est Dāvus? In hortō est: dormit. = Где Дав? Он в саду: спит.
      Quīntus in culīnā sedet. Nōn cēnat: rīdet. = Квинт сидит на кухне. Он не ужинает: он смеётся.
      Pullia fessa est, sed labōrat. = Пуллия усталая, но работает.
      Pater nōn est in vīllā: in oppidō ambulat. = Отца нет в усадьбе: он гуляет по городку.
      Capella clāmat et in hortō currit. = Коза кричит и бегает по саду. // Capella in hortō currit et clāmat.
      Puella sedet et cantat. = Девочка сидит и поёт.
      Servus nōn labōrat: iterum dormit. = Раб не работает: он снова спит.
      Hodiē māter nōn cantat, sed clāmat. = Сегодня мать не поёт, а кричит.
      Mox venit et cēnat. = Он скоро приходит и ужинает.
      Quis in viā ambulat? = Кто гуляет по дороге?
      Subitō rīdet et currit. = Вдруг он смеётся и бежит.
      Nūtrīx in vīllā semper labōrat. = Кормилица в усадьбе всегда работает.
      Fīlius nōn dormit: in hortō ambulat. = Сын не спит: он гуляет по саду.
      Fēmina in viā sedet: fessa est. = Женщина сидит на дороге: она усталая.` },
    x4c: { hint: 'Подлежащее, место, глагол: Dāvus in hortō dormit. Порядок можно менять.', T: ['Ответьте или спросите по-латыни', `
      Dāvus labōrat? (Нет, спит.) => Minimē, dormit // Minimē, Dāvus dormit // Minimē, nōn labōrat: dormit // Minimē: dormit
      Quīntus cantat? (Нет, кричит.) => Minimē, clāmat // Minimē, Quīntus clāmat // Minimē: clāmat
      Pullia rīdet? (Нет, она усталая.) => Minimē, fessa est // Minimē, Pullia fessa est // Minimē: fessa est
      Quis in hortō currit? (Коза.) => Capella // Capella currit // Capella in hortō currit
      Ubi pater ambulat? (В городке.) => In oppidō // Pater in oppidō ambulat // In oppidō ambulat
      Ubi puella cēnat? (На кухне.) => In culīnā // Puella in culīnā cēnat // In culīnā cēnat
      Кто-то поёт в саду. Спросите, кто. => Quis in hortō cantat? // Quis cantat in hortō?
      Спросите, где спит Дав. => Ubi Dāvus dormit? // Ubi dormit Dāvus?
      Скажите, что отец сегодня не работает. => Pater hodiē nōn labōrat // Hodiē pater nōn labōrat
      Скажите, что коза снова кричит. => Capella iterum clāmat
      Скажите, что скоро приходит мать. => Mox māter venit // Māter mox venit
      Позовите всех к окну: вот отец, он бежит! => Ecce pater! Currit // Ecce pater! Pater currit // Ecce pater currit
      Скажите, что мальчик сидит, но не ужинает. => Puer sedet, sed nōn cēnat
      Скажите, что девочка гуляет и поёт. => Puella ambulat et cantat // Puella cantat et ambulat
      Скажите, что Дав всегда спит в саду. => Dāvus semper in hortō dormit`] },
    x5a: { hint: 'Долготы можно не ставить.', T: ['Как это по-латыни?', `
      уже => iam
      здесь => hīc // hic
      утром => māne
      потом, затем => deinde
      однако, всё-таки => tamen
      ведь => nam
      отвечает => respondet
      входит => intrat
      рядом, присутствует => adest
      мужчина => vir
      домочадцы => familia
      древний => antīquus
      под деревом => sub arbore`] },
    x5b: { nh: 'Новые слова во фразах: переведите на латынь', hint: 'nam «ведь» начинает новое предложение; iam nōn значит «уже не».', S: `
      Dāvus iam nōn dormit: labōrat. = Дав уже не спит: он работает.
      Hīc est culīna, ibi est hortus. = Здесь кухня, там сад.
      Māne Pullia in culīnā labōrat. = Утром Пуллия работает на кухне.
      Pater cēnat, deinde dormit. = Отец ужинает, потом спит.
      Dāvus fessus est, tamen labōrat. = Дав усталый, но всё-таки работает. // Dāvus fessus est, sed tamen labōrat.
      Pullia rīdet, nam Quīntus cantat. = Пуллия смеётся, ведь Квинт поёт.
      Pullia clāmat, sed Dāvus nōn respondet. = Пуллия кричит, но Дав не отвечает.
      Subitō vir Rōmānus intrat. = Вдруг входит римлянин. // Subitō Rōmānus intrat.
      Pater adest, et Dāvus labōrat. = Отец рядом, и Дав работает.
      Flaccus vir bonus est. = Флакк — хороший человек.
      Familia parva est, sed bona. = Семья маленькая, но хорошая.
      Venusia oppidum antīquum est. = Венузия — древний городок.
      Dāvus sub arbore sedet et cantat. = Дав сидит под деревом и поёт.
      Fēmina Rōmāna in forō ambulat. = Римская женщина гуляет по рынку.
      Fēmina in tabernā emit. = Женщина делает покупки в лавке.
      Pōmum parvum est, sed bonum. = Яблоко маленькое, но хорошее.
      Pretium magnum est, nam pānis cārus est. = Цена большая, ведь хлеб дорогой.
      Piscis vīlis est, sed nōn bonus. = Рыба дешёвая, но не хорошая.` },
    x5r: { hint: 'Род слов piscis, pānis мужской, у pōmum, vīnum, pretium средний.', T: ['Скажите по-латыни', `
      хороший хлеб => pānis bonus
      большая рыба => piscis magnus
      дорогая рыба => piscis cārus
      дорогое яблоко => pōmum cārum
      большая цена => pretium magnum
      хорошее вино => vīnum bonum
      маленькая лавка => taberna parva
      римский торговец => mercātor Rōmānus
      древний рынок => forum antīquum
      усталый мужчина => vir fessus`] },
  });
  /* фразы без слов рынка: они нужны раньше, чем занятие о рынке. Ключ памяти прежний */
  B.v0 = { ...B.v, l: B.v.l.filter(x => !/emit|vendit|[Mm]ercātor|for[uō]|tabern/.test(x.full)) };
  /* карточки порциями до 14 */
  const cutW = (st, n, t, key) => { const l = st.list; st.list = l.slice(0, n); return { k: 'words', t, key, list: l.slice(n) }; };
  const w1 = S(1, 1); w1.t = 'Слова карточками: дом и кто где';
  { const L = w1.list, late = ['ecce', 'ibi', 'salvē', 'valē', 'quid agis', 'bene', 'ita', 'minimē']; w1.list = [...L.filter(x => !late.includes(x[0])), ...L.filter(x => late.includes(x[0]))]; }
  const w1b = cutW(w1, 14, 'Слова карточками: вопрос и ответ', '1.1b');
  S(2, 0).t = 'Слова карточками: что делают и когда';
  const w2b = cutW(S(2, 0), 14, 'Слова карточками: на рынке', '2.0b');
  const w2c = { ...w(`iam = Уже ; Dāvus iam nōn dormit. ; с отрицанием «больше не»; спрятано во фр. déjà, jamais
    hīc = Здесь ; Hīc est culīna, ibi est hortus.
    māne = Утром, рано утром ; Māne Pullia in culīnā labōrat. ; фр. demain «завтра» из dē māne
    deinde = Потом, затем ; Pater cēnat, deinde dormit.
    tamen = Однако, всё-таки ; Dāvus fessus est, tamen labōrat.
    nam = Ведь, потому что ; Pullia rīdet, nam Quīntus cantat. ; начинает новое предложение
    respondet = Отвечает ; Dāvus nōn respondet: dormit. ; respondeō, respondēre, respondī, respōnsum, 2-е спр.; фр. répondre
    intrat = Входит ; Subitō pater intrat. ; intrō, intrāre, intrāvī, intrātum, 1-е спр.; фр. entrer
    adest = Здесь, рядом, присутствует ; Pater adest! ; adsum, adesse, adfuī: приставка ad- и est
    vir = Мужчина; муж ; Flaccus vir bonus est. ; vir, virī, муж. род, II склонение; фр. viril «мужской»
    familia = Домочадцы, семья ; Familia parva est. ; familia, familiae, жен. род, I склонение; все, кто живёт в доме, вместе с рабами; фр. famille
    antīquus = Древний, старинный ; Oppidum antīquum est. ; antīquus, antīqua, antīquum; фр. antique
    sub arbore = Под деревом ; Dāvus sub arbore sedet. ; фраза целиком; arbor «дерево» женского рода, фр. arbre`, 'Слова карточками: когда, почему, кто рядом'), key: '2.0c' };
  const rGen = { ...rule('Род и согласование', `
    У имени три рода: мужской, женский и средний. По окончанию именительного падежа слово часто подсказывает свой род: *-a* обычно у слов женского рода (*puella*, *culīna*), *-us* у мужского (*hortus*, *servus*), *-um* у среднего (*oppidum*). Исключения объясняются значением: *poēta* «поэт» и *nauta* «моряк» мужского рода, потому что так называют мужчин.
    У слов на другие окончания (*puer*, *pater*, *nūtrīx*) род запоминается вместе со словом, поэтому он указан на карточке.
    # Прилагательное
    Прилагательное согласуется с существительным в роде, числе и падеже. У *bonus* три формы именительного падежа:
    | Род | Окончание | Пример
    | мужской | *-us* | *hortus bonus*, *pater bonus*
    | женский | *-a* | *vīlla bona*, *nūtrīx bona*
    | средний | *-um* | *oppidum bonum*
    Согласование не значит рифма. *Pater* кончается на *-er*, *nūtrīx* на *-x*, но прилагательное смотрит на род: *pater fessus*, *nūtrīx fessa*.
    > Nūtrīx fessa est. = Кормилица усталая.
    > Oppidum parvum est, sed bonum. = Городок маленький, но хороший.
    В латыни прилагательное чаще стоит после существительного: *puer parvus*, *fēmina Rōmāna*. Подробно о прилагательных говорит тема 4.
    ! Русский и французский подводят
    ! Род одного и того же слова в разных языках расходится. *Piscis* «рыба» мужского рода, как французское poisson. *Pōmum* «плод» среднего, а la pomme женского: французский принял множественное число *pōma* за женское единственное.`), key: '1.3b' };
  const dr = (key, t, n, gens, more) => ({ ...d(t, n, gens), key, ...more }), rl = { rl: 1 };
  Object.assign(S(0, 5), { n: 12 }); Object.assign(S(0, 6), { n: 8 });
  Object.assign(S(1, 7), { gens: E.gens('c01', 'w1a w1f'), split: 14 }); Object.assign(S(2, 5), { gens: E.gens('c01', 'w2a w2f'), split: 14 });
  Object.assign(S(1, 4), { t: 'Отработка: есть, где, кто', rl: 1 }); Object.assign(S(2, 2), { t: 'Фразы: на рынке и дома' });
  S(1, 10).n = 8; S(2, 8).n = 8;
  { const T = K.themes.c01.les, t = T[T.length - 1].s[0]; t.gens = [...t.gens, ...E.gens('c01', 'x2a x2b:tr x4b:tr x5b:tr')]; }
  K.plan('c01', [
    ['Как читать латынь', ['0.0', '0.1', '0.2', '0.3', '0.4', '0.5', '0.6', '0.7']],
    ['Кто где', ['1.0', '1.1', '1.3', dr('1.x1a', 'Отработка: формы', 15, 'x1a', rl), w1b, dr('1.x1b', 'Отработка: в предложении', 15, 'x1b:tr,fix,ord', rl), dr('1.x1c', 'Отработка: скажите сами', 15, 'x1c', rl), { ...RA, key: '1.ra' },
      { ...qs('Вопросы к тексту', RA, `
        Quis est servus? Ответьте по-латыни. => Dāvus // Dāvus est servus // servus est Dāvus // Dāvus servus est
        Ubi est Flaccus? Ответьте по-латыни. => in oppidō // Flaccus in oppidō est // in oppidō est
        Кто та женщина, что в городке? => мать девочки | кормилица Квинта | хозяйка усадьбы
        Ubi sunt Quīntus et Dāvus? Ответьте по-латыни. => in hortō // in hortō sunt // Quīntus et Dāvus in hortō sunt
        Почему в конце зовут Пуллию? => на кухне коза | в саду нет Квинта | пришёл отец`), key: '1.raq' }]],
    ['Какой', ['1.2', rGen, '1.5', dr('1.x2a', 'Отработка: формы', 15, 'x2a', rl), dr('1.x2b', 'Отработка: в предложении', 15, 'x2b:tr,fix,ord', rl), dr('1.x2c', 'Отработка: скажите сами', 15, 'x2c', rl), '1.4', '1.6', '1.7', '1.8', dr('1.m1', 'Читаем: что это значит?', 8, 'm1')]],
    ['Венузия', ['1.12', '1.13', '1.10', '1.9', '1.11', '1.14', '1.16 opt', '1.15 opt']],
    ['Кто что делает', ['2.0', '2.1', dr('2.x4a', 'Отработка: формы', 15, 'x4a', rl), dr('2.x4b', 'Отработка: в предложении', 15, 'x4b:tr v0:tr,fix,ord', rl), dr('2.x4c', 'Отработка: скажите сами', 15, 'x4c', rl), dr('2.m2', 'Читаем: что это значит?', 8, 'm2')]],
    ['На рынке', [w2b, '2.2', '2.3', '2.5', '2.7', w2c, dr('2.x5b', 'Новые слова во фразах', 15, 'x5b:tr,ord x5a'), dr('2.x5r', 'Какой: на рынке', 10, 'x5r'), '2.4', { ...RB, key: '2.rb' },
      { ...qs('Вопросы к тексту', RB, `
        Почему Пуллия не отвечает торговцу? Ответьте по-русски. => рыба дорогая // дорого // потому что рыба дорогая // дорогая рыба
        Quis vīnum bonum emit? Ответьте по-латыни. => vir // vir Rōmānus // vir emit // vir Rōmānus emit // Rōmānus
        Ubi est Quīntus? Ответьте по-латыни. => in tabernā // in tabernā est // Quīntus in tabernā est // in tabernā sedet // Quīntus in tabernā sedet
        Почему торговец не смеётся? => мальчик ест его яблоко | вино не купили | Пуллия кричит
        Quis fessa est, sed rīdet? Ответьте по-латыни. => Pullia // Pullia fessa est, sed rīdet // Pullia rīdet`), key: '2.rbq' }]],
    ['Коза на кухне', ['2.10', '2.11', '2.8', '2.6', '2.9', '2.12', '2.13', '2.14 opt', '2.16 opt', '2.15 opt']],
  ]);
}
[[1, 1], [2, '1b', 1], [4, 2], [5, '2b', 2]].forEach(([l, sid, was = sid]) => Object.assign(K.themes.c01.les[l], { sid, was, v: 2 }));
K.added = new Set('iam hīc māne deinde tamen nam respondet intrat adest vir familia antīquus'.split(' ').concat('sub arbore'));
K.cards('c01');
K.pool = Object.values(K.themes).flatMap(T => T.words.map(x => x[0]));
})();
