'use strict';
/* Латынь, тема 2. Формат банков описан в kurs-hi2.js, глава для чтения в kurs-la.js (E.read). */
if (window.KURSLA) (() => {
const K = window.KURSLA, { rule, w, tab, cloze, sort, dlg, free, d, read, qs, culture } = K._.E;

/* ---------- 2. Винительный падеж. Прямое дополнение ---------- */
const R2 = read('Caput II. Capella', `
  Māne Pullia in culīnā labōrat: cēnam parat. In mēnsā sunt cāseus, ōvum, pānis et lac.
  Capella in hortō est. Herbam capella nōn amat; rosam amat. Capella rosam videt et rosam cōnsūmit.
  Mox capella iānuam videt. Iānua [aperta|открыта] est. Capella in culīnam intrat.
  Quid capella in culīnā videt? Mēnsam videt, et in mēnsā cibum! Capella cāseum cōnsūmit et lac bibit.
  Subitō Pullia capellam videt. Pullia clāmat et Dāvum vocat: «[Dāve|Дав! (обращение)]!» Sed Dāvus nōn audit: Dāvus sub arbore dormit.
  Pullia baculum capit et capellam terret. Capella [ē culīnā|из кухни] currit, per hortum currit et — ecce! — Dāvum excitat.
  Dāvus [īrātus|сердитый] est. Dāvus tunicam [suam|свою] quaerit, sed tunicam nōn invenit. Ubi est tunica? Capella tunicam habet!
  Quīntus capellam et Dāvum spectat et rīdet: Quīntus capellam amat. Sed Pullia nōn rīdet: cēna nōn est, et cāseus nōn est.
  ---
  Рано утром Пуллия работает на кухне: готовит ужин. На столе сыр, яйцо, хлеб и молоко.
  Коза в саду. Траву коза не любит, любит розы. Коза видит розу и съедает её.
  Скоро коза замечает дверь. Дверь открыта. Коза входит в кухню.
  Что коза видит на кухне? Видит стол, а на столе еду! Коза съедает сыр и выпивает молоко.
  Вдруг Пуллия видит козу. Пуллия кричит и зовёт Дава: «Дав!» Но Дав не слышит: Дав спит под деревом.
  Пуллия берёт палку и пугает козу. Коза выбегает из кухни, бежит через сад и — вот так раз! — будит Дава.
  Дав сердит. Дав ищет свою тунику, но не находит. Где туника? Туника у козы!
  Квинт смотрит на козу и на Дава и смеётся: Квинт любит козу. Но Пуллии не смешно: ужина нет, и сыра нет.`);

const R2b = read('Caput II. Capella (pars altera)', `
  Hodiē vīcīnus ad iānuam venit. Vīcīnus īrātus est et Flaccum quaerit.
  «Ubi est dominus?» Dāvus vīcīnum timet. «Dominus in hortō est», respondet Dāvus.
  Vīcīnus in hortum currit. «Capella tua hortum meum [vāstat|разоряет]! Rosam cōnsūmit, herbam cōnsūmit, tunicam [uxōris|жены] cōnsūmit!»
  Flaccus vīcīnum audit, deinde capellam spectat. Capella rosam nōn invenit et herbam cōnsūmit. Flaccus nōn rīdet. «Hodiē Dāvus capellam in forum dūcit», inquit Flaccus.
  Quīntus patrem audit et lacrimat. Cūr Quīntus lacrimat? Quia capellam amat, et capella Quīntum amat.
  Dāvus capellam in forum dūcit; Quīntus quoque in forum venit. In forō mercātor capellam spectat. «Capella parva est», inquit mercātor, «pretium parvum est.»
  Sed capella mercātōrem nōn amat. Subitō capella in tabernam currit et pānem [mercātōris|торговца] cōnsūmit! Nunc mercātor quoque īrātus est: capellam nōn emit.
  Tum Dāvus, Quīntus et capella in vīllam [veniunt|приходят]. Flaccus fīlium laetum videt et tandem rīdet: «Bene. Capella in vīllā manet. Sed nunc Dāvus capellam semper custōdit!»
  Itaque Dāvus capellam custōdit. Saepe sub arbore sedet et capellam spectat — et saepe dormit. Et capella? Capella numquam dormit.
  ---
  Сегодня к двери приходит сосед. Сосед сердит и ищет Флакка.
  «Где хозяин?» Дав боится соседа. «Хозяин в саду», — отвечает Дав.
  Сосед бежит в сад. «Твоя коза разоряет мой сад! Ест розы, ест траву, ест тунику моей жены!»
  Флакк выслушивает соседа, потом смотрит на козу. Коза не находит роз и ест траву. Флакку не смешно. «Сегодня Дав ведёт козу на рынок», — говорит Флакк.
  Квинт слышит отца и плачет. Почему Квинт плачет? Потому что любит козу, и коза любит Квинта.
  Дав ведёт козу на рынок; Квинт тоже идёт на рынок. На рынке торговец разглядывает козу. «Коза маленькая, — говорит торговец, — цена маленькая».
  Но коза торговца не любит. Вдруг коза вбегает в лавку и съедает хлеб торговца! Теперь и торговец сердит: козу он не покупает.
  Тогда Дав, Квинт и коза возвращаются в усадьбу. Флакк видит радостного сына и наконец смеётся: «Хорошо. Коза остаётся в усадьбе. Но теперь Дав всегда её сторожит!»
  И вот Дав сторожит козу. Часто он сидит под деревом и смотрит на козу — и часто спит. А коза? Коза не спит никогда.`);

K.put({
  id: 'c02', t: 'Винительный падеж. Прямое дополнение', d: 'Caput II. Capella', can: 'Скажете, кто кого видит, любит, ищет и зовёт; поставите в винительный падеж слова I и II склонения и самые частые слова III; различите «где» и «куда» с предлогом in.',
  hint: 'Прямое дополнение стоит в винительном падеже: -am, -um, -em; средний род не меняется.',
  banks: {
    ac: { nh: 'Короткие фразы: переведите на латынь', hint: 'Прямое дополнение стоит в винительном падеже: -a → -am, -us → -um. У среднего рода -um не меняется.', S: `
      Quīntus {capellam|capella|capellum} amat. = Квинт любит козу.
      Pullia {cēnam|cēna|cēnum} parat. = Пуллия готовит ужин.
      Dāvus {tunicam|tunica|tunicum} quaerit. = Дав ищет тунику.
      Capella {rosam|rosa|rosum} cōnsūmit. = Коза ест розу.
      Pater {fīlium|fīlius|fīliam} videt. = Отец видит сына.
      Puella {hortum|hortus|horta} spectat. = Девочка смотрит на сад.
      Servus {baculum|baculō|baculam} portat. = Раб несёт палку.
      Mercātor {vīnum|vīnus|vīnam} vendit. = Торговец продаёт вино.
      Fēmina {aquam|aqua|aquum} portat. = Женщина несёт воду.
      Dominus {servum|servus|serva} excitat. = Хозяин будит раба.
      Capella {herbam|herba|herbum} nōn amat. = Коза не любит траву.
      Quīntus {amīcum|amīcus|amīca} salūtat. = Квинт приветствует друга.
      {Quem|Quid|Quis} Pullia vocat? = Кого зовёт Пуллия?
      {Quid|Quem|Quis} capella cōnsūmit? = Что ест коза?
      {Quis|Quem|Quid} rosam cōnsūmit? = Кто ест розу?
      Vīcīnus {vīllam|vīlla|vīllum} habet. = У соседа есть усадьба.
      Puer {ōvum|ōvus|ōvam} invenit. = Мальчик находит яйцо.
      Pullia {lac|lactem|lacem} portat. = Пуллия несёт молоко.
      Dāvus {cibum|cibus|ciba} semper quaerit. = Дав всегда ищет еду.
      Capella {iānuam|iānua|iānuum} videt. = Коза видит дверь.
      Quīntus {cāseum|cāseus|cāsea} nōn amat. = Квинт не любит сыр.
      Pater {vīllam parvam|vīlla parva|vīllam parvum} habet. = У отца маленькая усадьба.
      Puer {cibum bonum|cibus bonus|cibum bonam} amat. = Мальчик любит хорошую еду.
      Capella {puerum|puer|puera} nōn terret. = Коза не пугает мальчика.` },
    af: { hint: 'I склонение: -a → -am. II склонение: -us → -um, puer → puerum. Средний род не меняется. Прилагательное идёт за существительным.', T: ['Поставьте в винительный падеж: кого? что?', `
      capella => capellam
      hortus => hortum
      cēna => cēnam
      dominus => dominum
      puer => puerum
      oppidum => oppidum
      baculum => baculum
      lac => lac
      ōvum => ōvum
      tunica => tunicam
      amīcus => amīcum
      iānua => iānuam
      vīcīnus => vīcīnum
      cāseus => cāseum
      vīlla parva => vīllam parvam
      hortus magnus => hortum magnum
      cibus bonus => cibum bonum
      vīnum bonum => vīnum bonum
      servus fessus => servum fessum
      rosa magna => rosam magnam`] },
    m3: { hint: 'Кто действует — именительный (-a, -us); на кого направлено действие — винительный (-am, -um). Место слова роли не решает.', R: ['Что это значит?', `
      Pullia Dāvum vocat. => Пуллия зовёт Дава. | Дав зовёт Пуллию. | Пуллия ищет Дава. | Пуллия зовёт козу.
      Capellam Quīntus amat. => Квинт любит козу. | Коза любит Квинта. | Квинт видит козу. | Коза любит сад.
      Dāvum capella excitat. => Коза будит Дава. | Дав будит козу. | Коза пугает Дава. | Дав будит Пуллию.
      Quid capella cōnsūmit? => Что ест коза? | Кого видит коза? | Кто ест розу? | Где коза?
      Quem Pullia quaerit? => Кого ищет Пуллия? | Что ищет Пуллия? | Кто ищет Пуллию? | Где Пуллия?
      Dominus servum nōn audit. => Хозяин не слышит раба. | Раб не слышит хозяина. | Хозяин не видит раба. | Хозяин слышит раба.
      Capella herbam nōn amat, sed rosam. => Коза любит не траву, а розу. | Коза любит траву, а не розу. | Коза не любит ни траву, ни розу. | Роза не нравится козе.
      Pater vīllam parvam habet. => У отца маленькая усадьба. | У отца большая усадьба. | Отец видит маленькую усадьбу. | У отца маленький сад.
      Amīcum Quīntus salūtat. => Квинт приветствует друга. | Друг приветствует Квинта. | Квинт зовёт друга. | Квинт приветствует соседа.
      Servus baculum portat. => Раб несёт палку. | Раб ищет палку. | Раб несёт тунику. | Хозяин несёт палку.`] },
    w3a: { hint: 'Долготы можно не ставить.', T: ['Как это по-латыни?', `
      видит => videt
      любит => amat
      ищет => quaerit
      зовёт => vocat
      приветствует => salūtat
      готовит => parat
      несёт => portat
      имеет => habet
      слышит => audit
      смотрит => spectat
      съедает => cōnsūmit
      пугает => terret
      будит => excitat
      находит => invenit
      кого? => quem
      что? => quid
      ужин => cēna
      еда => cibus
      стол => mēnsa
      яйцо => ōvum
      молоко => lac
      сыр => cāseus
      роза => rosa
      трава => herba
      туника => tunica
      дверь => iānua
      палка => baculum
      хозяин => dominus
      друг => amīcus
      сосед => vīcīnus`] },
    w3b: { hint: 'Пишите по-русски так, как в карточке.', T: ['Что это значит? Напишите по-русски', `
      videt => видит
      amat => любит
      quaerit => ищет
      vocat => зовёт // называет
      salūtat => приветствует // здоровается
      parat => готовит
      portat => несёт // носит
      habet => имеет // держит // у него есть // владеет
      audit => слышит // слушает
      spectat => смотрит // смотрит на // разглядывает
      cōnsūmit => съедает // ест
      terret => пугает
      excitat => будит
      invenit => находит
      quem => кого
      quid => что
      cēna => ужин // обед
      cibus => еда // пища
      mēnsa => стол
      ōvum => яйцо
      lac => молоко
      cāseus => сыр
      rosa => роза
      herba => трава
      tunica => туника
      iānua => дверь
      baculum => палка
      dominus => хозяин // господин
      amīcus => друг
      vīcīnus => сосед`] },
    w3f: { hint: 'Французское слово выросло из латинского: ищите общий корень.', T: ['Какое латинское слово живёт во французском слове? Напишите его', `
      voir => videt
      aimer => amat
      requête => quaerit
      vocation => vocat
      saluer => salūtat
      préparer => parat
      porter => portat
      avoir => habet
      audition => audit
      spectacle => spectat
      consumer => cōnsūmit
      terreur => terret
      exciter => excitat
      inventer => invenit
      Cène => cēna
      œuf => ōvum
      lait => lac
      herbe => herba
      tunique => tunica
      bacille => baculum
      dominer => dominus
      ami => amīcus
      voisin => vīcīnus
      quoi => quid`] },
    p3: { P: ['Соедините глагол и перевод', `
      videt = видит
      amat = любит
      quaerit = ищет
      vocat = зовёт
      portat = несёт
      habet = имеет
      audit = слышит
      terret = пугает
      excitat = будит
      invenit = находит`] },
    big3: { nh: 'Длинные фразы: переведите на латынь', S: `
      Pullia in culīnā cēnam parat, et Quīntus in hortō capellam spectat. = Пуллия на кухне готовит ужин, а Квинт в саду смотрит на козу. // Pullia in culīnā cēnam parat, sed Quīntus in hortō capellam spectat.
      Capella rosam videt et cōnsūmit. = Коза видит розу и съедает её. // Capella rosam videt et rosam cōnsūmit.
      Dāvus tunicam quaerit, sed tunicam nōn invenit. = Дав ищет тунику, но не находит её. // Dāvus tunicam quaerit, sed nōn invenit.
      Quem vocat Pullia? Pullia servum vocat, sed servus dormit. = Кого зовёт Пуллия? Пуллия зовёт раба, но раб спит.
      Quid capella in culīnā invenit? Cāseum et lac! = Что находит коза на кухне? Сыр и молоко!
      Dominus vīllam parvam, sed hortum magnum habet. = У хозяина маленькая усадьба, но большой сад. // Dominus vīllam parvam habet, sed hortum magnum. // Dominus vīllam parvam habet, sed hortum magnum habet.
      Quīntus capellam amat, sed capella herbam nōn amat. = Квинт любит козу, а коза не любит траву. // Quīntus capellam amat, et capella herbam nōn amat.
      Vīcīnus amīcum salūtat et vīnum bonum portat. = Сосед приветствует друга и несёт хорошее вино.
      Puer in hortō ōvum invenit et rīdet. = Мальчик находит в саду яйцо и смеётся.
      Mercātor in forō cāseum bonum vendit, sed pretium magnum est. = Торговец продаёт на рынке хороший сыр, но цена большая.
      Capella Dāvum excitat, et Dāvus capellam terret. = Коза будит Дава, а Дав пугает козу. // Capella Dāvum excitat, sed Dāvus capellam terret.
      Pullia nōn rīdet: capella cēnam cōnsūmit! = Пуллия не смеётся: коза съедает ужин!` },
    nt3: { T: ['Переведите на русский', `
      Pullia cēnam parat, sed capella cāseum cōnsūmit. => Пуллия готовит ужин, а коза ест сыр.
      Quid Dāvus quaerit? Dāvus tunicam quaerit, sed tunicam nōn invenit. => Что ищет Дав? Дав ищет тунику, но не находит её.
      Dominus servum vocat, sed servus dominum nōn audit. => Хозяин зовёт раба, но раб хозяина не слышит.
      Capella herbam nōn amat: capella rosam amat. => Коза не любит траву: коза любит розы.
      Quīntus amīcum videt et salūtat: «Salvē! Quid agis?» => Квинт видит друга и здоровается: «Здравствуй! Как дела?»
      Fēmina aquam portat, et puella baculum portat. => Женщина несёт воду, а девочка палку.
      Vīcīnus vīllam magnam et hortum bonum habet. => У соседа большая усадьба и хороший сад.
      Subitō capella iānuam videt et in culīnā lac invenit. => Вдруг коза видит дверь и находит на кухне молоко.`] },
    au3: { nh: 'Известные латинские фразы: переведите, слова в скобках подсказаны', hint: 'Слова в скобках подсказаны. Порядок слов можно взять обычный.', S: `
      Cavē canem. = Берегись собаки (берегись cavē, собаку canem). Надпись на мозаике у входа в «Дом трагического поэта» в Помпеях
      Gutta cavat lapidem. = Капля долбит камень (капля gutta, долбит cavat, камень lapidem). Овидий, «Письма с Понта» IV, 10, 5
      Arma virumque canō. = Битвы и мужа пою (оружие, битвы arma, мужа virum, и -que, пою canō). Вергилий, «Энеида» I, 1
      Asinus asinum fricat. = Осёл осла чешет (осёл asinus, чешет fricat). Пословица нового времени о тех, кто расхваливает друг друга
      Aquila nōn capit muscās. = Орёл не ловит мух (орёл aquila, ловит capit, мух muscās). Пословица, известна по «Адагиям» Эразма
      Ūna hirundō nōn facit vēr. = Одна ласточка весны не делает (одна ūna, ласточка hirundō, делает facit, весну vēr). Пословица, известна по «Адагиям» Эразма; мысль Аристотеля
      Omnia vincit Amor. = Любовь побеждает всё (всё omnia, побеждает vincit, Любовь Amor). Вергилий, «Буколики» X, 69
      Fortēs fortūna adiuvat. = Храбрым помогает судьба (храбрых fortēs, судьба fortūna, помогает adiuvat). Теренций, «Формион» 203` },
    au3t: { T: ['Впишите пропущенное слово в известной латинской фразе', `
      Asinus … fricat. => asinum = Осёл осла чешет. Пословица
      Ūna hirundō … facit vēr. => nōn = Одна ласточка весны не делает. Пословица
      Aquila … capit muscās. => nōn = Орёл не ловит мух. Пословица`] },

    kk: { nh: 'Короткие фразы: переведите на латынь', hint: 'Кто действует — именительный, на кого направлено действие — винительный. В III склонении винительный на -em. in с винительным — куда, с аблативом — где.', S: `
      Quīntus {patrem|pater|patrum} videt. = Квинт видит отца.
      Fīlia {mātrem|māter|mātram} amat. = Дочь любит маму.
      Dāvus {nūtrīcem|nūtrīx|nūtrīcam} timet. = Дав боится кормилицы.
      Pullia {mercātōrem|mercātor|mercātōrum} salūtat. = Пуллия приветствует торговца.
      Capella {pānem|pānis|pānum} cōnsūmit. = Коза съедает хлеб.
      Vīcīnus {piscem|piscis|piscum} emit. = Сосед покупает рыбу.
      {Pater|Patrem|Patrum} fīlium laudat. = Отец хвалит сына.
      {Māter|Mātrem|Mātram} fīliam lavat. = Мама моет дочку.
      Dāvus {capellam|capella|capellum} custōdit. = Дав сторожит козу.
      Mercātor {puerum miserum|puer miser|puerum miser} videt. = Торговец видит несчастного мальчика.
      Quīntus {capellam bellam|capella bella|capellam bellum} amat. = Квинт любит красивую козу.
      Vīcīnus {tunicam novam|tunica nova|tunicam novum} habet. = У соседа новая туника.
      {Cūr|Quis|Ubi} Quīntus lacrimat? = Почему Квинт плачет?
      Quīntus lacrimat, {quia|sed|et} capellam amat. = Квинт плачет, потому что любит козу.
      Pullia {quoque|numquam|saepe} rīdet. = Пуллия тоже смеётся.
      Dāvus {numquam|semper|saepe} labōrat. = Дав никогда не работает.
      {Quem|Quid|Quis} timet Dāvus? = Кого боится Дав?
      Pater fīlium {in forum|in forō|in forus} dūcit. = Отец ведёт сына на рынок.
      Capella {in hortum|in hortō|in hortus} currit. = Коза бежит в сад.
      Capella {in hortō|in hortum|in hortus} dormit. = Коза спит в саду.
      Nunc Pullia {in culīnā|in culīnam} labōrat. = Сейчас Пуллия работает на кухне.
      Tum Dāvus {in culīnam|in culīnā|in culīna} venit. = Тогда Дав приходит на кухню.` },
    em: { hint: 'III склонение: винительный от основы на -em (pater → patrem). I–II: -am, -um; средний род не меняется.', T: ['Поставьте в винительный падеж: кого? что?', `
      pater => patrem
      māter => mātrem
      nūtrīx => nūtrīcem
      mercātor => mercātōrem
      pānis => pānem
      piscis => piscem
      puer miser => puerum miserum
      fēmina laeta => fēminam laetam
      vīcīnus īrātus => vīcīnum īrātum
      tunica nova => tunicam novam
      oppidum novum => oppidum novum
      capella bella => capellam bellam
      dominus laetus => dominum laetum
      servus miser => servum miserum
      hortus bellus => hortum bellum
      vīnum novum => vīnum novum`] },
    m4: { hint: 'Смотрите на окончания: -em, -am, -um — винительный. in + -um, -am — куда; in + -ō, -ā — где.', R: ['Что это значит?', `
      Patrem Quīntus videt. => Квинт видит отца. | Отец видит Квинта. | Квинт ищет отца. | Квинт видит мать.
      Pater Quīntum videt. => Отец видит Квинта. | Квинт видит отца. | Отец слышит Квинта. | Отец видит Дава.
      Mātrem fīlia lavat. => Дочка моет маму. | Мама моет дочку. | Дочка хвалит маму. | Мама моет сына.
      Nūtrīcem Dāvus timet. => Дав боится кормилицы. | Кормилица боится Дава. | Дав любит кормилицу. | Дав боится хозяина.
      Cūr Quīntus lacrimat? => Почему Квинт плачет? | Где плачет Квинт? | Кто плачет? | Квинт плачет, потому что любит козу.
      Capella in hortum currit. => Коза бежит в сад. | Коза бегает по саду. | Коза бежит на кухню. | Коза спит в саду.
      Capella in hortō currit. => Коза бегает по саду. | Коза бежит в сад. | Коза спит в саду. | Коза бегает по кухне.
      Mercātor piscem nōn vendit. => Торговец не продаёт рыбу. | Торговец не покупает рыбу. | Торговец продаёт рыбу. | Торговец не продаёт хлеб.
      Dāvus numquam labōrat. => Дав никогда не работает. | Дав часто работает. | Дав тоже не работает. | Дав сейчас не работает.
      Pullia quoque capellam nōn amat. => Пуллия тоже не любит козу. | Пуллия никогда не любит козу. | Коза тоже не любит Пуллию. | Пуллия любит и козу.
      Pānem capella cōnsūmit, nōn piscem. => Коза ест хлеб, а не рыбу. | Коза ест рыбу, а не хлеб. | Коза покупает хлеб, а не рыбу. | Коза не ест ни хлеба, ни рыбы.`] },
    w4a: { hint: 'Долготы можно не ставить. Где в карточке «кого? что?», нужен винительный падеж.', T: ['Как это по-латыни?', `
      отца (кого?) => patrem
      мать (кого?) => mātrem
      кормилицу (кого?) => nūtrīcem
      торговца (кого?) => mercātōrem
      хлеб (что?) => pānem
      рыбу (что?) => piscem
      в сад (куда?) => in hortum
      на кухню (куда?) => in culīnam
      на рынок (куда?) => in forum
      сердитый => īrātus
      радостный => laetus
      несчастный => miser
      красивый => bellus
      новый => novus
      почему => cūr
      потому что => quia
      сейчас => nunc
      тогда => tum
      часто => saepe
      никогда => numquam
      тоже => quoque
      плачет => lacrimat
      сторожит => custōdit
      моет => lavat
      ведёт => dūcit
      боится => timet
      хвалит => laudat`] },
    w4b: { hint: 'Пишите по-русски так, как в карточке.', T: ['Что это значит? Напишите по-русски', `
      patrem => отца
      mātrem => мать
      nūtrīcem => кормилицу // няню
      mercātōrem => торговца // купца
      pānem => хлеб
      piscem => рыбу
      īrātus => сердитый // разгневанный // злой // рассерженный
      laetus => радостный // весёлый // довольный
      miser => несчастный // бедный
      bellus => красивый // хорошенький
      novus => новый
      cūr => почему
      quia => потому что // так как
      nunc => сейчас // теперь
      tum => тогда // потом // затем
      saepe => часто
      numquam => никогда
      quoque => тоже // также
      lacrimat => плачет
      custōdit => сторожит // охраняет // стережёт
      lavat => моет
      dūcit => ведёт
      timet => боится
      laudat => хвалит`] },
    w4f: { hint: 'Французские существительные происходят чаще всего от винительного падежа. Можно написать и именительный.', T: ['Какое латинское слово живёт во французском слове? Напишите его', `
      père => patrem // pater
      mère => mātrem // māter
      pain => pānem // pānis
      misère => miser
      beau => bellus
      nouveau => novus
      larme => lacrimat
      laver => lavat
      conduire => dūcit
      timide => timet
      louer «хвалить» => laudat`] },
    p4: { P: ['Соедините слово и перевод', `
      cūr = почему
      quia = потому что
      nunc = сейчас
      tum = тогда
      saepe = часто
      numquam = никогда
      quoque = тоже
      semper = всегда
      hodiē = сегодня
      mox = скоро`] },
    big4: { nh: 'Длинные фразы: переведите на латынь', S: `
      Vīcīnus īrātus Flaccum quaerit, quia capella rosam cōnsūmit. = Сердитый сосед ищет Флакка, потому что коза ест розу.
      Cūr Quīntus lacrimat? Quīntus lacrimat, quia pater capellam vendit. = Почему Квинт плачет? Квинт плачет, потому что отец продаёт козу.
      Dāvus nūtrīcem timet, sed dominum numquam timet. = Дав боится кормилицы, но хозяина не боится никогда.
      Pater fīlium miserum videt et capellam nōn vendit. = Отец видит несчастного сына и не продаёт козу.
      Hodiē Dāvus capellam in forum dūcit, sed mercātor capellam nōn emit. = Сегодня Дав ведёт козу на рынок, но торговец козу не покупает.
      Pullia mercātōrem salūtat et piscem et pānem emit. = Пуллия приветствует торговца и покупает рыбу и хлеб.
      Māter fīliam lavat, et fīlia lacrimat. = Мама моет дочку, а дочка плачет. // Māter fīliam lavat, sed fīlia lacrimat.
      Nunc Dāvus capellam custōdit, sed saepe dormit. = Теперь Дав сторожит козу, но часто спит.
      Quem laudat pater? Pater nūtrīcem laudat, quia cēna bona est. = Кого хвалит отец? Отец хвалит кормилицу, потому что ужин хороший.
      Capella in culīnam currit et pānem invenit. = Коза бежит на кухню и находит хлеб.
      Quīntus quoque in forum venit et mercātōrem spectat. = Квинт тоже приходит на рынок и смотрит на торговца.
      Vīcīnus tunicam novam habet, sed capella tunicam cōnsūmit! = У соседа новая туника, но коза её съедает!` },
    nt4: { T: ['Переведите на русский', `
      Cūr vīcīnus īrātus est? Quia capella hortum bellum cōnsūmit. => Почему сосед сердит? Потому что коза объедает красивый сад.
      Quīntus patrem audit et lacrimat: pater capellam vendit! => Квинт слышит отца и плачет: отец продаёт козу!
      Pullia quoque capellam nōn amat, sed puerum miserum amat. => Пуллия тоже не любит козу, но любит несчастного мальчика.
      Nunc Dāvus capellam custōdit et saepe dormit. => Теперь Дав сторожит козу и часто спит.
      Mercātor piscem et pānem vendit, sed pretium magnum est. => Торговец продаёт рыбу и хлеб, но цена большая.
      Tum pater fīlium laetum videt et rīdet. => Тогда отец видит радостного сына и смеётся.
      Māter in culīnam venit et fīliam lavat. => Мать приходит на кухню и моет дочку.
      Dāvus nūtrīcem timet, quia nūtrīx baculum habet. => Дав боится кормилицы, потому что у кормилицы палка.`] },
    au4: { nh: 'Известные латинские фразы: переведите, слова в скобках подсказаны', hint: 'Слова в скобках подсказаны. Порядок слов можно взять обычный.', S: `
      Manus manum lavat. = Рука руку моет (рука manus, руку manum). Петроний, «Сатирикон» 45
      Pānem et circēnsēs. = Хлеба и зрелищ (зрелища, цирковые игры circēnsēs). Ювенал, «Сатиры» X, 81: всё, чего хочет римская толпа
      Carpe diem. = Лови день (лови, срывай carpe, день diem). Гораций, «Оды» I, 11, 8
      Graecia capta ferum victōrem cēpit. = Покорённая Греция покорила дикого победителя (Греция Graecia, покорённая capta, дикого ferum, победителя victōrem, покорила cēpit). Гораций, «Послания» II, 1, 156
      Lupus pilum mūtat, nōn mentem. = Волк меняет шерсть, но не нрав (волк lupus, шерсть pilum, меняет mūtat, нрав mentem). Пословица нового времени; у Светония, «Веспасиан» 16, похожее сказано о лисе
      Sī vīs pācem, parā bellum. = Хочешь мира, готовься к войне (если sī, хочешь vīs, мир pācem, готовь parā, войну bellum). Пословица по Вегецию, «О военном деле» III
      Quem dī dīligunt, adulēscēns moritur. = Кого любят боги, тот умирает молодым (боги dī, любят dīligunt, молодым adulēscēns, умирает moritur). Плавт, «Вакхиды» 816` },
    au4t: { T: ['Впишите пропущенное слово в известной латинской фразе', `
      Manus manum … . => lavat = Рука руку моет. Петроний
      … et circēnsēs. => Pānem = Хлеба и зрелищ. Ювенал
      … dī dīligunt, adulēscēns moritur. => Quem = Кого любят боги, тот умирает молодым. Плавт
      Lupus pilum mūtat, … mentem. => nōn = Волк меняет шерсть, но не нрав. Пословица`] },
    pk3: { hint: 'Ответ можно дать коротко (Cāseum) или полной фразой (Capella cāseum cōnsūmit).', T: ['Посмотрите на картинку и ответьте по-латыни', `
      Quid capella cōnsūmit? => Capella cāseum cōnsūmit // Cāseum cōnsūmit // Cāseum = Что ест коза?
      Ubi est capella? => Capella in culīnā est // In culīnā est // In culīnā // Capella in mēnsā est // In mēnsā = Где коза?
      Quis baculum portat? => Pullia baculum portat // Pullia baculum habet // Pullia = Кто несёт палку?
      Quem Pullia videt? => Pullia capellam videt // Capellam videt // Capellam = Кого видит Пуллия?
      Quem Pullia terret? => Pullia capellam terret // Capellam terret // Capellam = Кого пугает Пуллия?
      Quis clāmat? => Pullia clāmat // Pullia = Кто кричит?
      Ubi est Dāvus? => Dāvus in hortō est // In hortō est // In hortō // Dāvus in hortō dormit // Sub arbore // Dāvus sub arbore est // Dāvus sub arbore dormit = Где Дав?
      Dāvus labōrat? => Minimē, Dāvus dormit // Minimē, Dāvus nōn labōrat // Dāvus dormit // Minimē = Дав работает?
      Ubi est pānis? => Pānis in mēnsā est // In mēnsā est // In mēnsā = Где хлеб?`] },
    pk3f: { hint: 'Исправьте одно слово или напишите фразу заново.', T: ['Неверно! Исправьте по картинке', `
      Capella ōvum cōnsūmit. => Capella cāseum cōnsūmit // Capella nōn ōvum, sed cāseum cōnsūmit // Capella ōvum nōn cōnsūmit = Коза ест яйцо.
      Dāvus capellam terret. => Pullia capellam terret // Dāvus dormit // Dāvus capellam nōn terret = Дав пугает козу.
      Pullia rīdet. => Pullia clāmat // Pullia nōn rīdet // Pullia nōn rīdet, sed clāmat = Пуллия смеётся.
      Pullia rosam portat. => Pullia baculum portat // Pullia nōn rosam, sed baculum portat = Пуллия несёт розу.
      Dāvus in culīnā labōrat. => Dāvus in hortō dormit // Dāvus nōn labōrat, sed dormit // Dāvus in hortō est = Дав работает на кухне.
      Capella in hortō est. => Capella in culīnā est // Capella in mēnsā est // Capella nōn est in hortō = Коза в саду.
      Pullia capellam nōn videt. => Pullia capellam videt = Пуллия не видит козу.`] },
    pk4: { hint: 'Ответ можно дать коротко (Tunicam) или полной фразой (Vīcīnus tunicam habet).', T: ['Посмотрите на картинку и ответьте по-латыни', `
      Quis īrātus est? => Vīcīnus īrātus est // Vīcīnus // Flaccus īrātus est // Flaccus // Pater = Кто сердит?
      Quid vīcīnus habet? => Vīcīnus tunicam habet // Tunicam habet // Tunicam = Что держит сосед?
      Quid capella cōnsūmit? => Capella herbam cōnsūmit // Herbam cōnsūmit // Herbam = Что ест коза?
      Quem Quīntus custōdit? => Quīntus capellam custōdit // Capellam custōdit // Capellam = Кого охраняет Квинт?
      Quem Dāvus timet? => Dāvus vīcīnum timet // Vīcīnum timet // Vīcīnum = Кого боится Дав?
      Ubi sunt vīcīnus et Flaccus? => Vīcīnus et Flaccus in hortō sunt // In hortō sunt // In hortō = Где сосед и Флакк?
      Quīntus laetus est? => Minimē, Quīntus laetus nōn est // Quīntus laetus nōn est // Minimē, Quīntus miser est // Quīntus miser est // Minimē = Квинт радостный?`] },
    pk4f: { hint: 'Исправьте одно слово или напишите фразу заново.', T: ['Неверно! Исправьте по картинке', `
      Vīcīnus laetus est. => Vīcīnus īrātus est // Vīcīnus nōn laetus est // Vīcīnus nōn laetus, sed īrātus est = Сосед весёлый.
      Capella tunicam cōnsūmit. => Capella herbam cōnsūmit // Capella nōn tunicam, sed herbam cōnsūmit = Коза ест тунику.
      Flaccus rīdet. => Flaccus nōn rīdet // Flaccus īrātus est // Flaccus nōn rīdet: īrātus est = Флакк смеётся.
      Quīntus capellam terret. => Quīntus capellam custōdit // Quīntus capellam amat // Quīntus capellam nōn terret = Квинт пугает козу.
      Dāvus vīcīnum nōn timet. => Dāvus vīcīnum timet = Дав не боится соседа.
      Vīcīnus pānem habet. => Vīcīnus tunicam habet // Vīcīnus nōn pānem, sed tunicam habet = У соседа в руках хлеб.
      Vīcīnus in forō est. => Vīcīnus in hortō est // Vīcīnus nōn est in forō = Сосед на рынке.`] },
  },
  les: [
    { t: 'Кого? Что?', note: 'ac:tr 10, big3:tr 8, au3:tr 4, nt3 8', s: [
      w(`videt = Видит ;  ; фр. voir, vidéo «я вижу»
        amat = Любит ;  ; фр. aimer
        quaerit = Ищет ;  ; фр. quérir (устар.) «искать», requête «просьба»
        vocat = Зовёт ;  ; фр. vocation «призвание», avocat: «призванный» на помощь
        salūtat = Приветствует ;  ; фр. saluer
        parat = Готовит ;  ; фр. préparer
        portat = Несёт ;  ; фр. porter
        habet = Имеет, держит ; Pater vīllam habet. ; «у отца есть усадьба»; фр. avoir
        audit = Слышит ;  ; фр. ouïr (устар.), audition
        spectat = Смотрит (на кого? на что?) ; Quīntus capellam spectat. ; без предлога; фр. spectacle
        cōnsūmit = Съедает, ест ;  ; фр. consumer «истреблять»
        terret = Пугает ;  ; фр. terreur, terrible
        excitat = Будит ;  ; фр. exciter «возбуждать»
        invenit = Находит ;  ; фр. inventer: «изобрести» исходно значило «найти»
        quem = Кого? ; Quem Pullia vocat? ; винительный падеж от quis
        quid = Что? ; Quid capella cōnsūmit? ; фр. quoi`, 'Слова карточками: что делают с кем и с чем'),
      w(`cēna = Ужин, обед ;  ; женский род; главная еда дня, после полудня; фр. la Cène «Тайная вечеря»
        cibus = Еда, пища ;  ; мужской род
        mēnsa = Стол ; in mēnsā ; женский род
        ōvum = Яйцо ;  ; средний род; фр. œuf, ovale
        lac = Молоко ;  ; средний род; винительный тоже lac; фр. lait
        cāseus = Сыр ;  ; мужской род; нем. Käse, англ. cheese
        rosa = Роза ;  ; женский род; фр. rose
        herba = Трава ;  ; женский род; фр. herbe
        tunica = Туника ;  ; женский род; рубаха до колен, домашняя одежда римлянина; фр. tunique
        iānua = Дверь ;  ; женский род; того же корня Iānus, бог дверей и начал, и Iānuārius, фр. janvier
        baculum = Палка ;  ; средний род; уменьшительное bacillum «палочка», отсюда фр. bacille
        dominus = Хозяин, господин ;  ; мужской род; фр. dominer, а dame «дама» из domina «хозяйка»
        amīcus = Друг ;  ; мужской род; фр. ami
        vīcīnus = Сосед ;  ; мужской род; фр. voisin`, 'Слова карточками: на кухне и в саду'),
      rule('Винительный падеж. Прямое дополнение', `
        Винительный падеж (*accūsātīvus*) — падеж прямого дополнения: он называет лицо или предмет, на который непосредственно переходит действие переходного глагола. По значению он совпадает с русским винительным.
        > Pullia cēnam parat. = Пуллия готовит ужин.
        > Quīntus capellam amat. = Квинт любит козу.
        # Окончания I и II склонения
        | Склонение | Окончания | Пример
        | I | -a → -am | *capella* → *capellam*
        | II, мужской род | -us → -um | *hortus* → *hortum*
        | II, на -er | -er → -erum | *puer* → *puerum*
        | II, средний род | -um → -um | *oppidum* → *oppidum*
        В единственном числе у мужского и женского рода показатель винительного падежа во всех склонениях один: *-m*. В I склонении он присоединяется прямо к основе: *capella-m*. Во II древнее *horto-m* дало *hortum*: краткое *o* перед конечным *m* перешло в *u*, а в архаических надписях ещё читается *-om*. Часть слов на *-er* сохраняет *e* во всех падежах (*puer*, *puerum*), часть теряет (*magister*, *magistrum*); это видно по словарной форме, о ней тема 7.
        # Средний род
        В среднем роде именительный и винительный падежи совпадают всегда: в обоих числах и во всех склонениях. По распространённому объяснению, это наследство индоевропейского языка: средний род обозначал неодушевлённое, оно не мыслилось действующим лицом, и отдельной формы подлежащего у него не было. Поэтому *vīnum* одинаково в *Vīnum bonum est* и *Mercātor vīnum vendit*, а *lac* «молоко» остаётся *lac* и в винительном. Роль такого слова определяют смысл и глагол.
        # Согласование
        Прилагательное стоит в том же роде, числе и падеже, что и существительное: *vīllam parvam*, *hortum magnum*, *oppidum parvum*, *cibum bonum*.
        # Порядок слов
        Нейтральный порядок латинской прозы: подлежащее, дополнение, сказуемое. *Pullia cēnam parat.* Поскольку роли выражены окончаниями, перестановка смысла не меняет, а только выделяет слово: *Capellam Quīntus amat* — по-прежнему «Квинт любит козу», с ударением на козе. Русская фраза «Мать любит дочь» вне контекста двусмысленна; латинские *Māter fīliam amat* и *Fīlia mātrem amat* спутать нельзя.
        # Вопрос к дополнению
        Вопрос о лице задаётся словом *quem* «кого», о предмете — *quid* «что». *Quem* — винительный падеж от *quis* «кто», с тем же показателем *-m*; у *quid*, как у всякого среднего рода, обе формы совпадают.
        > Quem Pullia vocat? = Кого зовёт Пуллия? — Dāvum.
        > Quid capella cōnsūmit? = Что ест коза? — Rosam.
        # Винительный и аблатив
        *in culīnā* «на кухне» — аблатив с долгим *ā* и без *m*; *culīnam* — винительный с кратким *a*. В тексте без макронов различает их одно *m*. В речи конечное *m* звучало слабо и лишь назализовало гласный: в помпейских надписях его часто пропускают, а в стихах слог на *-m* перед гласным сливается со следующим словом.
        ! Французский
        ! Во французском существительное прямым дополнением делает только порядок слов: la mère aime la fille. Латинские падежи исчезли, но оставили следы. Слово *rien* — это винительный *rem* «вещь». Местоимения различают падежи до сих пор: *il* из именительного *ille*, но *le* из винительного *illum*; в относительных *qui* (подлежащее) и *que* (дополнение) продолжается латинское *quī* — *quem*.`),
      d('Кого? Что?', 18, 'ac:gap,fix,tr,ord,ear af'),
      sort('Кто или кого', 'Разложите слова по падежам. У среднего рода формы совпадают.', ['кто? что? (именительный)', 'кого? что? (винительный)', 'то и другое (средний род)'], [
        'capella, hortus, cēna, dominus, puer, rosa, servus, amīcus, mēnsa', 'capellam, hortum, cēnam, dominum, puerum, tunicam, amīcum, iānuam, herbam', 'oppidum, baculum, ōvum, lac, vīnum, forum, pretium']),
      tab('Кто что делает', 'Составьте фразу по-латыни. Дополнение ставьте в винительный падеж.', ['Кто', 'Что делает', 'Кого? Что?', 'По-латыни'], [
        ['Пуллия', 'готовит', 'ужин', '?Pullia cēnam parat'], ['коза', 'ест', 'розу', '?Capella rosam cōnsūmit'], ['Дав', 'ищет', 'тунику', '?Dāvus tunicam quaerit'],
        ['отец', 'зовёт', 'раба', '?Pater servum vocat'], ['раб', 'несёт', 'палку', '?Servus baculum portat'], ['девочка', 'находит', 'яйцо', '?Puella ōvum invenit'],
        ['сосед', 'приветствует', 'друга', '?Vīcīnus amīcum salūtat'], ['хозяин', 'будит', 'раба', '?Dominus servum excitat'], ['коза', 'пугает', 'мальчика', '?Capella puerum terret'],
        ['торговец', 'продаёт', 'сыр', '?Mercātor cāseum vendit'], ['женщина', 'несёт', 'молоко', '?Fēmina lac portat'], ['мальчик', 'слышит', 'козу', '?Puer capellam audit']]),
      d('Слова в деле', 22, 'w3a w3b w3f m3 p3'),
      cloze('Утро на кухне', 'Впишите пропущенные слова: подсказка справа от поля.', `
        Pullia in culīnā {cēnam:ужин} parat. In {mēnsā:на столе} sunt cāseus, ōvum et {lac:молоко}. Capella in hortō {rosam:розу} cōnsūmit, nōn {herbam:траву}. Subitō capella {iānuam:дверь} videt et in culīnā {cibum:еду} invenit.
        Pullia {capellam:козу} videt et {Dāvum:Дава} vocat. Sed Dāvus nōn {audit:слышит}: Dāvus dormit. Pullia {baculum:палку} portat et capellam {terret:пугает}. Capella currit et Dāvum {excitat:будит}.
        Dāvus {tunicam:тунику} quaerit, sed tunicam nōn {invenit:находит}. {Quis:кто} tunicam habet? Capella tunicam {habet:имеет}! Quīntus capellam {spectat:смотрит на} et rīdet: Quīntus {capellam:козу} amat. {Quid:что} parat Pullia? Pullia {cēnam:ужин} iterum parat.`),
      dlg('Диалог: где коза? Вы — Квинт, Пуллия ищет козу', `
        Pullia: Salvē, puer! Ubi est capella?
        —: Коза в саду: она ест розу. = Capella in hortō est: rosam cōnsūmit // Capella in hortō est: capella rosam cōnsūmit
        Pullia: Rosam! Et Dāvus? Dāvus capellam spectat?
        —: Нет, Дав не смотрит на козу: Дав спит. = Minimē, Dāvus capellam nōn spectat: Dāvus dormit // Minimē, Dāvus capellam nōn spectat: dormit
        Pullia: Iterum! Et ubi est cāseus? Cāseus in mēnsā nōn est! Quis cāseum habet?
        —: Сыр у козы! Коза ест сыр. = Capella cāseum habet! Capella cāseum cōnsūmit // Capella cāseum habet! Cāseum cōnsūmit
        Pullia: Et lac? Ubi est lac?
        —: Молоко на столе. Но туника у козы! = Lac in mēnsā est. Sed capella tunicam habet
        Pullia: Tunicam! Quis Dāvum excitat?
        —: Коза будит Дава! = Capella Dāvum excitat // Dāvum capella excitat
        Pullia: Bona capella! Ecce baculum…
        —: Дав видит палку и бежит! = Dāvus baculum videt et currit // Baculum Dāvus videt et currit`),
      dlg('Диалог: на рынке. Вы — Квинт, Пуллия послала вас за сыром', `
        Mercātor: Salvē, puer! Quid Pullia hodiē quaerit?
        —: Здравствуй! Пуллия ищет сыр и яйцо. = Salvē! Pullia cāseum et ōvum quaerit // Salvē! Pullia ōvum et cāseum quaerit
        Mercātor: Ecce cāseus bonus! Et ōvum magnum!
        —: Сколько стоит сыр? = Quantī cōnstat cāseus?
        Mercātor: Pretium parvum est. Pullia cāseum bonum amat?
        —: Да, Пуллия любит хороший сыр. А коза съедает сыр! = Ita, Pullia cāseum bonum amat. Et capella cāseum cōnsūmit // Ita, Pullia cāseum bonum amat. Sed capella cāseum cōnsūmit
        Mercātor: Capella! Ubi est capella?
        —: Коза в усадьбе, а Дав смотрит на козу. = Capella in vīllā est; Dāvus capellam spectat // Capella in vīllā est, et Dāvus capellam spectat
        Mercātor: Dāvus? Dāvus semper dormit! Ecce cāseus et ōvum. Valē, puer!
        —: Прощай, торговец! = Valē, mercātor! // Valē!`),
      d('Длинные фразы', 10, 'big3:tr'),
      R2,
      qs('Вопросы к главе', R2, `
        Что готовит Пуллия? => ужин | сыр | молоко
        Что любит коза в саду? => розы | траву | тунику
        Как коза попадает в кухню? => дверь открыта | Квинт её приводит | Дав её зовёт
        Quid capella in culīnā cōnsūmit? Ответьте по-латыни. => cāseum // cāseum cōnsūmit // capella cāseum cōnsūmit // cāseum et lac // capella cāseum cōnsūmit et lac bibit
        Quem Pullia vocat? Ответьте по-латыни. => Dāvum // Dāvum vocat // Pullia Dāvum vocat
        Почему Дав не отзывается? => он спит под деревом | его нет дома | он на рынке
        Quid Dāvus quaerit? Ответьте по-латыни. => tunicam // tunicam quaerit // Dāvus tunicam quaerit
        Почему Пуллии не смешно? => нет ни ужина, ни сыра | Дав работает | коза спит`),
      d('По картинке: коза на кухне', 12, 'pk3 pk3f'),
      d('Известные латинские фразы', 12, 'au3:tr au3t'),
      culture('Дав и Сатурналии', `
        Имя Дав (*Dāvus*, греч. Δᾶος) — одно из самых частых рабских имён новой аттической комедии и её римских подражателей. У Менандра и в «Девушке с Андроса» Теренция Дав — хитрый раб, который морочит голову старому хозяину и устраивает дела молодого. Рабов нередко называли по стране, откуда их привезли, и Даос, по-видимому, было таким племенным именем. Римский зритель, услышав «Дав», сразу ждал плутовства.
        Гораций дал это имя своему рабу в седьмой сатире второй книги. Действие происходит на Сатурналиях, в декабрьский праздник Сатурна, когда рабам позволялось говорить с господами как с равными. Гораций разрешает Даву высказаться:
        > age, lībertāte Decembrī, quandō ita māiōrēs voluērunt, ūtere: nārrā = что ж, пользуйся декабрьской свободой, раз так завели предки: говори (Сатиры II, 7, 4–5)
        И Дав говорит: в Риме хозяин тоскует по деревне, в деревне превозносит Рим, а сам он раб своих страстей не меньше, чем Дав — раб Горация.
        # Рабы в небогатом доме
        Рабы были и в скромных семьях. Гораций, уже известный поэт, пишет, что ужин ему подают трое слуг: *cēna ministrātur puerīs tribus* (Сатиры I, 6, 116). Раба называли *puer* «мальчик» в любом возрасте.
        Сатурналии начинались 17 декабря и при Августе длились несколько дней. Школы и суды закрывались, все надевали войлочный колпак вольноотпущенника, *pilleus*, дарили друг другу свечи и глиняные фигурки, а в некоторых домах господа прислуживали рабам за столом.`),
    ] },
    { t: 'Кто кого', note: 'kk:tr 10, big4:tr 8, au4:tr 4, nt4 8', s: [
      w(`patrem = Отца (кого?) ; Quīntus patrem videt. ; винительный падеж от pater; фр. père происходит от этой формы
        mātrem = Мать (кого?) ; Fīlia mātrem amat. ; винительный падеж от māter
        nūtrīcem = Кормилицу (кого?) ; Dāvus nūtrīcem timet. ; винительный падеж от nūtrīx: основа nūtrīc-
        mercātōrem = Торговца (кого?) ; Pullia mercātōrem salūtat. ; винительный падеж от mercātor
        pānem = Хлеб (что?) ; Capella pānem cōnsūmit. ; винительный падеж от pānis
        piscem = Рыбу (что?) ; Vīcīnus piscem emit. ; винительный падеж от piscis
        in hortum = В сад (куда?) ; Capella in hortum currit. ; in с винительным: куда; с аблативом (in hortō): где
        in culīnam = На кухню (куда?) ; Dāvus in culīnam venit. ; in с винительным: куда
        lacrimat = Плачет ;  ; фр. larme «слеза»
        custōdit = Сторожит, охраняет ;  ; англ. custody «опека»
        lavat = Моет ;  ; фр. laver, lavabo «умывальник»
        dūcit = Ведёт ;  ; фр. conduire, produire
        timet = Боится (кого? чего?) ; Dāvus nūtrīcem timet. ; с винительным падежом, не с родительным; фр. timide
        laudat = Хвалит ;  ; фр. louer`, 'Слова карточками: кого, куда и что делают'),
      w(`īrātus = Сердитый ;  ; от īra «гнев», фр. ire (книжн.)
        laetus = Радостный, весёлый
        miser = Несчастный ; puerum miserum ; e сохраняется, как в puer, puerum; фр. misère, misérable
        bellus = Красивый, хорошенький ;  ; средний род bellum совпадает с bellum «война»; фр. beau, belle
        novus = Новый ;  ; фр. neuf, nouveau
        cūr = Почему?
        quia = Потому что
        nunc = Сейчас, теперь
        tum = Тогда, потом
        saepe = Часто
        numquam = Никогда
        quoque = Тоже ; Pullia quoque ; ставится после слова, к которому относится`, 'Слова карточками: какой, когда, почему'),
      rule('Винительный III склонения', `
        # Третье склонение: -em
        У существительных III склонения (тема 9) именительный падеж часто расходится с основой, а винительный образуется от основы окончанием *-em*:
        | Именительный | Основа | Винительный
        | pater | patr- | patrem
        | māter | mātr- | mātrem
        | nūtrīx | nūtrīc- | nūtrīcem
        | mercātor | mercātōr- | mercātōrem
        | pānis | pān- | pānem
        | piscis | pisc- | piscem
        Это правило относится к мужскому и женскому роду. У среднего рода и здесь винительный равен именительному: *lac*, *nōmen* «имя». У нескольких слов с основой на *-i* вместо *-em* стоит *-im*: *sitis*, *sitim* «жажда»; о них тема 10.
        Поэтому слова III склонения запоминаются парой форм: *pater, patrem*. *x* в *nūtrīx* — запись сочетания *cs*, то есть основы *nūtrīc-* с окончанием *-s*. В *mercātor* долгое *ō* сократилось перед конечным *-r*, а в *mercātōrem*, где за ним стоит гласный, сохранилось.
        # Кто кого
        Теперь в одном предложении могут стоять два лица, и их роли различаются только окончанием. Место слова роли не определяет: в *Patrem Quīntus videt* первым стоит дополнение.
        > Pater Quīntum videt. = Отец видит Квинта.
        > Patrem Quīntus videt. = Квинт видит отца.
        Управление глаголов в латыни и русском часто не совпадает. Русское «бояться» требует родительного, «смотреть» — предлога, а латинские *timet* и *spectat* — переходные глаголы с прямым дополнением: *Dāvus nūtrīcem timet* «Дав боится кормилицы», *Puella hortum spectat* «Девочка смотрит на сад». Управление запоминается вместе с глаголом.
        ! Французский
        ! Французские существительные произошли в большинстве своём не от именительного, а от винительного падежа. На словах III склонения, где основы расходятся, это видно сразу: *patrem* → père, *pōns, pontem* → pont, *mōns, montem* → mont, *flōs, flōrem* → fleur, *nox, noctem* → nuit. Одно слово дошло в обеих формах: из *homō* вышло местоимение on, из *hominem* — homme. Именительный сохранился обычно там, где словом часто называли или окликали человека: *fīlius* → fils, с тем самым *s*, которое сегодня произносится.`),
      d('Кто кого', 18, 'kk:gap,fix,tr,ord,ear em'),
      sort('Где или куда', 'Разложите сочетания: место (где?) или направление (куда?).', ['где? in + аблатив', 'куда? in + винительный'], [
        'in hortō, in culīnā, in vīllā, in forō, in tabernā, in oppidō, in mēnsā', 'in hortum, in culīnam, in vīllam, in forum, in tabernam, in oppidum']),
      tab('Составьте фразу: кто кого', 'Составьте фразу по-латыни.', ['Кто', 'Что делает', 'Кого? Что? Куда?', 'По-латыни'], [
        ['Квинт', 'видит', 'отца', '?Quīntus patrem videt'], ['дочь', 'любит', 'мать', '?Fīlia mātrem amat'], ['Дав', 'боится', 'кормилицы', '?Dāvus nūtrīcem timet'],
        ['Пуллия', 'приветствует', 'торговца', '?Pullia mercātōrem salūtat'], ['коза', 'съедает', 'хлеб', '?Capella pānem cōnsūmit'], ['сосед', 'покупает', 'рыбу', '?Vīcīnus piscem emit'],
        ['отец', 'хвалит', 'кормилицу', '?Pater nūtrīcem laudat'], ['мать', 'моет', 'дочь', '?Māter fīliam lavat'], ['Дав', 'ведёт', 'козу на рынок', '?Dāvus capellam in forum dūcit'],
        ['торговец', 'видит', 'несчастного мальчика', '?Mercātor puerum miserum videt'], ['коза', 'бежит', 'на кухню', '?Capella in culīnam currit'], ['сосед', 'приходит', 'в усадьбу', '?Vīcīnus in vīllam venit']]),
      cloze('Сосед и коза', 'Впишите пропущенные слова: подсказка справа от поля.', `
        Vīcīnus {īrātus:сердитый} in vīllam venit et {dominum:хозяина} quaerit. Dāvus vīcīnum {timet:боится}. {Cūr:почему} vīcīnus īrātus est? {Quia:потому что} capella hortum {bellum:красивый} cōnsūmit.
        Flaccus {vīcīnum:соседа} audit. {Tum:тогда} Dāvus capellam {in forum:на рынок} dūcit. Quīntus {patrem:отца} audit et {lacrimat:плачет}: Quīntus capellam amat. Pullia {quoque:тоже} capellam nōn amat, sed puerum {miserum:несчастного} amat.
        In forō mercātor {piscem:рыбу} et {pānem:хлеб} vendit. Capella {in tabernam:в лавку} currit et pānem cōnsūmit! Nunc {mercātor:торговец} quoque īrātus est. Flaccus fīlium {laetum:радостного} videt et rīdet. {Nunc:теперь} Dāvus capellam {custōdit:сторожит}, sed {saepe:часто} dormit. Capella {numquam:никогда} dormit.`),
      d('Слова в деле', 22, 'w4a w4b w4f m4 p4'),
      dlg('Диалог: сосед жалуется. Вы — Флакк', `
        Vīcīnus: Salvē! Ecce capella! Capella hortum bellum cōnsūmit!
        —: Коза? Коза в саду, Дав сторожит козу. = Capella? Capella in hortō est; Dāvus capellam custōdit // Capella? Capella in hortō est, et Dāvus capellam custōdit
        Vīcīnus: Minimē! Dāvus in hortō dormit! Et capella rosam cōnsūmit, herbam cōnsūmit, tunicam novam cōnsūmit!
        —: Тунику? Почему коза ест тунику? = Tunicam? Cūr capella tunicam cōnsūmit?
        Vīcīnus: Quia capella numquam dormit et cibum semper quaerit!
        —: Хорошо. Сегодня Дав ведёт козу на рынок. = Bene. Hodiē Dāvus capellam in forum dūcit
        Vīcīnus: Bene! Mercātor capellam emit, et vīcīnus laetus est.
        —: Но Квинт плачет: Квинт любит козу. = Sed Quīntus lacrimat: Quīntus capellam amat // Sed Quīntus lacrimat, quia capellam amat
        Vīcīnus: Puer miser… Valē!
        —: Прощай! = Valē!`),
      d('По картинке: сосед жалуется', 12, 'pk4 pk4f'),
      d('Длинные фразы', 10, 'big4:tr'),
      R2b,
      qs('Вопросы к главе', R2b, `
        Кого ищет сосед? => Флакка | Дава | Квинта
        Что, по словам соседа, ест коза? => розы, траву и тунику его жены | хлеб и сыр | только траву
        Quis capellam in forum dūcit? Ответьте по-латыни. => Dāvus // Dāvus dūcit // Dāvus capellam in forum dūcit
        Cūr Quīntus lacrimat? Ответьте по-латыни. => quia capellam amat // quia Quīntus capellam amat // Quīntus lacrimat, quia capellam amat // quia capellam amat, et capella Quīntum amat
        Почему торговец не покупает козу? => коза съедает его хлеб | цена слишком большая | козы нет на рынке
        Кого видит Флакк, когда наконец смеётся? Ответьте по-латыни. => fīlium laetum // fīlium // Flaccus fīlium laetum videt // Flaccus fīlium videt
        Что теперь должен делать Дав? => всегда сторожить козу | продать козу | работать на рынке
        Чем кончается история? => Дав часто спит, а коза не спит никогда | коза спит под деревом | сосед покупает козу`),
      dlg('Диалог: вечером Пуллия расспрашивает. Вы — Квинт', `
        Pullia: Salvē, puer! Ubi est capella?
        —: Коза в усадьбе: торговец не покупает козу! = Capella in vīllā est: mercātor capellam nōn emit // Capella in vīllā est: mercātor nōn emit capellam
        Pullia: Cūr mercātor capellam nōn emit?
        —: Потому что коза в лавке ест хлеб! = Quia capella in tabernā pānem cōnsūmit // Quia capella pānem in tabernā cōnsūmit
        Pullia: Pānem! Et mercātor? Mercātor rīdet?
        —: Нет, торговец сердитый, и Дав боится торговца. = Minimē, mercātor īrātus est, et Dāvus mercātōrem timet // Minimē, mercātor īrātus est, sed Dāvus mercātōrem timet
        Pullia: Et pater? Pater īrātus est?
        —: Нет, отец видит радостного сына и смеётся. = Minimē, pater fīlium laetum videt et rīdet // Minimē, pater laetum fīlium videt et rīdet
        Pullia: Bene! Et quis capellam nunc custōdit?
        —: Теперь козу сторожит Дав. Но Дав часто спит! = Nunc Dāvus capellam custōdit. Sed Dāvus saepe dormit // Nunc Dāvus capellam custōdit. Sed saepe dormit
        Pullia: Dāvus semper dormit… Quis Dāvum excitat?
        —: Коза будит Дава! Коза никогда не спит. = Capella Dāvum excitat! Capella numquam dormit // Dāvum capella excitat! Capella numquam dormit`),
      d('Известные латинские фразы', 12, 'au4:tr au4t'),
      { ...free('Опишите картинку', 'Посмотрите на картинку и опишите по-латыни, кто что делает: кто спит, кто что ест, кто смеётся, кто сердит. Пять-шесть коротких фраз, дополнение в винительном падеже.', 'Dāvus in hortō sedet et dormit. Dāvus capellam nōn custōdit! Capella nōn dormit: capella pānem et cāseum cōnsūmit. Quīntus Dāvum spectat et rīdet; pater quoque rīdet. Sed Pullia nōn rīdet: Pullia in culīnā est et īrāta est.'), fk: 'freePic' },
      free('Утро в моём доме', 'Опишите по-латыни утро в своём доме: кто кого будит, кто что ищет, готовит, несёт, любит. Пять-шесть фраз, дополнение в винительном падеже.', 'Hodiē māter fīlium excitat. Fīlius patrem salūtat. Pater cibum bonum parat. Fīlia aquam portat, et puer lac quaerit. Capella nōn est in vīllā, sed amīcus capellam habet. Nunc pater mātrem laudat, quia cēna bona est.'),
      culture('Что ели в Венузии', `
        Основой стола была *puls*, густая каша из полбы, и хлеб; к ним шли овощи, бобы, нут, оливки, сыр. Мясо простые люди ели по праздникам, после жертвоприношений. Ели три раза в день: лёгкий завтрак *ientāculum*, перекус в полдень *prandium* и *cēna* — главная еда после полудня, когда кончалась работа.
        Гораций, уже живя в Риме, хвалится простотой своего стола:
        > inde domum mē ad porrī et ciceris referō laganīque catīnum = потом возвращаюсь домой к миске порея, нута и лепёшек (Сатиры I, 6, 114–115)
        *cicer* — нут, бараний горох. По Плутарху, от него получил прозвище предок Цицерона, у которого на кончике носа была ямка, похожая на горошину.
        # Коза в хозяйстве
        Коз держали ради молока и сыра: козий и овечий сыр ела вся Италия. Но в саду коза — бедствие. Варрон пишет, что в договор аренды поместья обычно вносили условие: арендатор не пасёт на участке коз, потому что они губят молодые деревья и лозы (О сельском хозяйстве I, 2, 17). Сосед Флакка подписался бы под каждым словом.`),
    ] },
  ],
  test: 'ac:fix,tr af w3a w3f m3 au3t kk:fix,tr em w4a w4f m4 au4t big3:tr big4:tr',
});

/* картинки: сцена над шагом (по названию шага в своём занятии) */
{ const P = [{ 'Винительный падеж. Прямое дополнение': 'c02-excitat', 'Caput II. Capella': 'c02-cheese', 'По картинке: коза на кухне': 'c02-cheese',
      'Диалог: где коза? Вы — Квинт, Пуллия ищет козу': 'c02-tunic', 'Диалог: на рынке. Вы — Квинт, Пуллия послала вас за сыром': 'c02-market', 'Дав и Сатурналии': 'c02-saturnalia' },
    { 'Слова карточками: кого, куда и что делают': 'c02-characters', 'Где и куда. Почему': 'c02-in', 'Диалог: сосед жалуется. Вы — Флакк': 'c02-neighbour',
      'По картинке: сосед жалуется': 'c02-neighbour', 'Caput II. Capella (pars altera)': 'c02-bread', 'Диалог: вечером Пуллия расспрашивает. Вы — Квинт': 'c02-bread',
      'Опишите картинку': 'c02-guard', 'Что ели в Венузии': 'c02-cena' }];
  K.themes.c02.les.forEach((L, i) => L.s.forEach(st => { if ((P[i] || {})[st.t]) st.img = 'assets/la/' + P[i][st.t] + '.webp'; })); }
/* ---------- 30.12.2026: отработка правил по три шага, новые слова, второе чтение; занятия разделены ---------- */
{ const E = K._.E, S = (l, i) => K.themes.c02.les[l].s[i], B = K._.BANK.c02;
  const RC = read('Cēna', `
    Hodiē amīcus venit. Pullia cēnam bonam parat: piscis magnus, cāseus, ōvum in mēnsā sunt. Nihil in culīnā malum est.
    Dāvus cibum videt et clāmat: «Cēna mea!» Pullia respondet: «Minimē! Cēna tua ibi est.» Ecce cēna: pānis et aqua.
    Dāvus nec cēnat nec rīdet. Quem Dāvus spectat? Capellam. Quid capella spectat? Cāseum!
    Mox amīcus intrat et Quīntum salūtat. Pullia baculum capit, nam iam capella intrat. Sed capella in viā nōn manet: currit et cāseum capit. «Capella mala!» clāmat Pullia.
    Amīcus rīdet et vīnum bibit. Quīntus etiam lac portat: «Ecce, Dāve, cēna bona: lac meum et ōvum meum.» Dāvus iam rīdet.
    ---
    Сегодня приходит друг. Пуллия готовит хороший ужин: большая рыба, сыр, яйцо на столе. На кухне нет ничего плохого.
    Дав видит еду и кричит: «Мой ужин!» Пуллия отвечает: «Вовсе нет! Твой ужин вон там». Вот ужин: хлеб и вода.
    Дав не ужинает и не смеётся. На кого смотрит Дав? На козу. На что смотрит коза? На сыр!
    Скоро входит друг и здоровается с Квинтом. Пуллия берёт палку, ведь уже входит коза. Но коза на дороге не остаётся: бежит и хватает сыр. «Плохая коза!» — кричит Пуллия.
    Друг смеётся и пьёт вино. Квинт несёт ещё и молоко: «Вот, Дав, хороший ужин: моё молоко и моё яйцо». Дав уже смеётся.`);
  E.bank('c02', '', {
    x1a: { hint: 'I склонение: -a → -am. II склонение: -us → -um, puer → puerum. У среднего рода форма та же.', T: ['Поставьте в винительный падеж: кого? что?', `
      puella => puellam
      servus => servum
      fīlia => fīliam
      fīlius => fīlium
      fēmina => fēminam
      aqua => aquam
      vīnum => vīnum
      forum => forum
      pretium => pretium
      via => viam
      taberna => tabernam
      vir => virum
      rosa => rosam
      herba => herbam
      cibus => cibum
      mēnsa => mēnsam
      pōmum => pōmum
      familia => familiam`] },
    x1c: { hint: 'Кого? что? стоит в винительном падеже; у среднего рода форма не меняется.', T: ['Скажите по-латыни', `
      «Кто готовит ужин?» — Ответьте: Пуллия. => Pullia // Pullia cēnam parat // Pullia parat
      Ужин на столе. Скажите, что Пуллия зовёт Дава. => Pullia Dāvum vocat
      Дав что-то ищет. Скажите: тунику. => Tunicam quaerit // Dāvus tunicam quaerit // Tunicam
      Коза у стола. Скажите, что она видит еду. => Capella cibum videt // Cibum videt
      Скажите, что коза не любит траву. => Capella herbam nōn amat
      Скажите, что сосед приветствует хозяина. => Vīcīnus dominum salūtat
      Дав спит. Скажите, что коза его будит, и назовите его по имени. => Capella Dāvum excitat
      Скажите, что Пуллия несёт воду. => Pullia aquam portat
      Скажите, что у соседа есть роза. => Vīcīnus rosam habet
      «Квинт слышит отца?» — Ответьте: нет, он слышит козу. => Minimē, capellam audit // Minimē, Quīntus capellam audit // Minimē: capellam audit
      Скажите, что Пуллия пугает козу. => Pullia capellam terret
      Скажите, что девочка находит яблоко и съедает его. => Puella pōmum invenit et cōnsūmit // Puella pōmum invenit et pōmum cōnsūmit
      Скажите, что женщина ищет сына. => Fēmina fīlium quaerit
      Скажите, что друг смотрит на сад. => Amīcus hortum spectat
      Скажите, что торговец продаёт сыр и вино. => Mercātor cāseum et vīnum vendit // Mercātor vīnum et cāseum vendit`] },
    x2a: { hint: 'Ответ одушевлённый: quem. Предмет или еда: quid. Действующее лицо: quis.', T: ['Впишите вопросительное слово: quis, quem или quid', `
      … Pullia parat? Cēnam. => Quid = Что готовит Пуллия? Ужин.
      … Pullia vocat? Dāvum. => Quem = Кого зовёт Пуллия? Дава.
      … cēnam parat? Pullia. => Quis = Кто готовит ужин? Пуллия.
      … capella videt? Rosam. => Quid = Что видит коза? Розу.
      … capella terret? Puerum. => Quem = Кого пугает коза? Мальчика.
      … Dāvum excitat? Capella. => Quis = Кто будит Дава? Коза.
      … Dāvus quaerit? Tunicam. => Quid = Что ищет Дав? Тунику.
      … vīcīnus salūtat? Dominum. => Quem = Кого приветствует сосед? Хозяина.
      … amīcus bibit? Vīnum. => Quid = Что пьёт друг? Вино.
      … puella amat? Amīcum. => Quem = Кого любит девочка? Друга.
      … lac bibit? Quīntus. => Quis = Кто пьёт молоко? Квинт.
      … Pullia capit? Baculum. => Quid = Что берёт Пуллия? Палку.
      … mercātor vendit? Cāseum. => Quid = Что продаёт торговец? Сыр.
      … pater audit? Fīlium. => Quem = Кого слышит отец? Сына.
      … in vīllā manet? Servus. => Quis = Кто остаётся в усадьбе? Раб.`] },
    x2b: { nh: 'Какой, чей, ничего: переведите на латынь', hint: 'Прилагательное и meus, tuus стоят в том же падеже и роде, что существительное. При nihil второе «не» не нужно.', S: `
      Capella {mea|meam|meus} rosam amat. = Моя коза любит розы.
      Pullia {capellam tuam|capella tua|capellam meam} videt. = Пуллия видит твою козу.
      Vīcīnus {tunicam meam|tunica mea|tunicam tuam} habet. = Моя туника у соседа.
      Ubi est baculum {tuum|tuus|tua}? = Где твоя палка?
      Dāvus {nihil|nōn|quid} audit. = Дав ничего не слышит.
      Capella nec dormit nec manet. = Коза не спит и не остаётся на месте.
      Pullia cāseum aut ōvum quaerit. = Пуллия ищет сыр или яйцо.
      Capella etiam tunicam cōnsūmit! = Коза ест даже тунику!
      Servus {malus|malum|mala} nōn labōrat. = Плохой раб не работает.
      Quīntus {aquam bonam|aqua bona|aquam bonum} bibit. = Квинт пьёт хорошую воду.
      Pullia {baculum magnum|baculum magnus|baculum magna} capit. = Пуллия берёт большую палку.
      Fēmina deum vocat. = Женщина взывает к богу.
      Hodiē amīcus tuus in vīllā manet. = Сегодня твой друг остаётся в усадьбе.
      Mercātor {vīnum malum|vīnum malus|vīnum mala} vendit. = Торговец продаёт плохое вино.
      Puer {pōmum magnum|pōmum magnus|pōmum magna} invenit. = Мальчик находит большое яблоко.
      Capella {amīcum meum|amīcus meus|amīcum tuum} terret. = Коза пугает моего друга.
      Dāvus nihil habet, sed rīdet. = У Дава ничего нет, но он смеётся.
      Vir {servum fessum|servus fessus|servum fessam} vocat. = Мужчина зовёт усталого раба.` },
    x2c: { hint: 'meus «мой», tuus «твой» изменяются как bonus.', T: ['Скажите по-латыни', `
      моя усадьба => vīlla mea // mea vīlla
      твой сад => hortus tuus // tuus hortus
      Видите что? Мою козу. => capellam meam // meam capellam
      Ищете что? Твою палку. => baculum tuum // tuum baculum
      плохая рыба => piscis malus // malus piscis
      Коза съела сыр. Скажите ей: «Плохая коза!» => Capella mala // Mala capella
      Спросите, кого зовёт Пуллия. => Quem Pullia vocat? // Quem vocat Pullia?
      Спросите, что пьёт коза. => Quid capella bibit? // Quid bibit capella?
      Спросите, где ваша туника. => Ubi est tunica mea? // Ubi tunica mea est?
      Скажите, что Дав ничего не готовит. => Dāvus nihil parat
      Скажите, что Дав не работает и не поёт. => Dāvus nec labōrat nec cantat
      Скажите, что коза ест даже розы (по-латыни «розу»). => Capella etiam rosam cōnsūmit
      Скажите, что Квинт любит твою козу. => Quīntus capellam tuam amat // Quīntus tuam capellam amat
      Скажите, что друг пьёт молоко или воду. => Amīcus lac aut aquam bibit // Amīcus aquam aut lac bibit
      Скажите, что Пуллия берёт яйцо. => Pullia ōvum capit`] },
    x2w: { hint: 'Долготы можно не ставить.', T: ['Как это по-латыни?', `
      берёт, хватает => capit
      пьёт => bibit
      остаётся => manet
      бог => deus
      плохой => malus
      или => aut
      ничего => nihil
      даже, также => etiam
      мой => meus
      твой => tuus
      и не, ни => nec // neque`] },
    x3a: { hint: 'III склонение: основа и -em: nūtrīx → nūtrīcem. Прилагательное идёт по своему склонению: patrem bonum.', T: ['Поставьте в винительный падеж: кого? что?', `
      pater bonus => patrem bonum
      māter fessa => mātrem fessam
      nūtrīx bona => nūtrīcem bonam
      mercātor Rōmānus => mercātōrem Rōmānum
      pānis bonus => pānem bonum
      piscis magnus => piscem magnum
      pater meus => patrem meum
      māter tua => mātrem tuam
      piscis cārus => piscem cārum
      mercātor malus => mercātōrem malum`] },
    x3b: { nh: 'Кто кого: переведите на латынь', hint: 'Кто действует, стоит в именительном; кого, что стоит в винительном: -am, -um, -em.', S: `
      Māter {patrem|pater} audit. = Мать слышит отца.
      Pater {mātrem|māter} salūtat. = Отец приветствует мать.
      Capella {mercātōrem|mercātor} terret. = Коза пугает торговца.
      Mercātor {nūtrīcem|nūtrīx} videt. = Торговец видит кормилицу.
      Fīlia {patrem|pater} excitat. = Дочь будит отца.
      Vīcīnus {mercātōrem|mercātor} quaerit. = Сосед ищет торговца.
      Puella {pānem|pānis} portat. = Девочка несёт хлеб.
      Dāvus {piscem|piscis} custōdit. = Дав сторожит рыбу.
      {Māter|Mātrem} pānem parat. = Мать готовит хлеб.
      Pullia {piscem magnum|piscis magnus|piscem magnam} habet. = У Пуллии большая рыба.
      Quīntus {mātrem fessam|māter fessa|mātrem fessum} videt. = Квинт видит усталую мать.
      Servus {pānem bonum|pānis bonus|pānem bonam} invenit. = Раб находит хороший хлеб.
      Pater nūtrīcem bonam laudat. = Отец хвалит хорошую кормилицу.
      Nūtrīx puerum lavat. = Кормилица моет мальчика.
      Quīntus piscem cārum nōn emit. = Квинт не покупает дорогую рыбу.
      Pater mātrem meam timet! = Отец боится моей матери!` },
    x3c: { hint: 'Окончание -am, -um, -em показывает, на кого направлено действие. Ответьте одним русским словом.', T: ['Прочитайте и ответьте по-русски одним словом', `
      Servum dominus vocat. Кто зовёт? => хозяин // господин
      Mātrem nūtrīx audit. Кого слышат? => мать // маму // матери
      Fīlium vīcīnus laudat. Кто хвалит? => сосед
      Nūtrīx mercātōrem nōn amat. Кого не любят? => торговца // купца
      Patrem fīlia excitat. Кто будит? => дочь // дочка
      Mercātōrem capella spectat. Кто смотрит? => коза
      Puellam māter lavat. Кого моют? => девочку
      Nūtrīcem Dāvus timet. Кто боится? => Дав
      Dominum vīcīnus quaerit. Кого ищут? => хозяина // господина
      Pānem capella invenit. Что находят? => хлеб
      Piscem mercātor vendit. Кто продаёт? => торговец // купец
      Virum fēmina salūtat. Кто здоровается? => женщина
      Mātrem puer nōn videt. Кого не видят? => мать // маму // матери
      Servum capella excitat. Кого будят? => раба
      Amīcum puella laudat. Кто хвалит? => девочка`] },
    x3d: { hint: 'pater → patrem, māter → mātrem, nūtrīx → nūtrīcem, mercātor → mercātōrem.', T: ['Скажите по-латыни', `
      Скажите, что Дав боится кормилицы. => Dāvus nūtrīcem timet
      «Кого видит Квинт?» — Ответьте: отца. => Patrem // Patrem videt // Quīntus patrem videt
      «Кого любит дочь?» — Ответьте: мать. => Mātrem // Mātrem amat // Fīlia mātrem amat
      Спросите, кого боится торговец. => Quem mercātor timet? // Quem timet mercātor?
      Скажите, что торговец боится козы. => Mercātor capellam timet
      Скажите, что коза съедает хлеб. => Capella pānem cōnsūmit
      Скажите, что отец хвалит кормилицу. => Pater nūtrīcem laudat
      Скажите, что мать моет сына. => Māter fīlium lavat
      Скажите, что Пуллия ищет торговца. => Pullia mercātōrem quaerit
      Скажите, что отец ведёт козу. => Pater capellam dūcit
      Скажите, что Квинт плачет: он зовёт отца. => Quīntus lacrimat: patrem vocat // Quīntus lacrimat: Quīntus patrem vocat
      Скажите, что сосед покупает рыбу и хлеб. => Vīcīnus piscem et pānem emit // Vīcīnus pānem et piscem emit
      Скажите, что Дав сторожит усадьбу. => Dāvus vīllam custōdit
      Скажите, что мать хвалит торговца. => Māter mercātōrem laudat
      Скажите, что кормилица слышит мать. => Nūtrīx mātrem audit`] },
    x4a: { hint: 'Где? аблатив: in hortō, in culīnā. Куда? винительный: in hortum, in culīnam. ad и per всегда с винительным.', T: ['Скажите по-латыни', `
      в саду (где?) => in hortō
      в сад (куда?) => in hortum
      на кухне (где?) => in culīnā
      на кухню (куда?) => in culīnam
      на рынке (где?) => in forō
      на рынок (куда?) => in forum
      в усадьбе (где?) => in vīllā
      в усадьбу (куда?) => in vīllam
      в лавке (где?) => in tabernā
      в лавку (куда?) => in tabernam
      в городке (где?) => in oppidō
      в городок (куда?) => in oppidum
      на дороге (где?) => in viā
      на дорогу (куда?) => in viam
      к двери => ad iānuam
      через сад => per hortum
      дома => domī
      домой => domum`] },
    x4b: { nh: 'Где или куда: переведите на латынь', hint: 'Движение к цели: in, ad, per с винительным. Место: in с аблативом. domī «дома», domum «домой» без предлога.', S: `
      Servus aquam {in culīnam|in culīnā} portat. = Раб несёт воду на кухню. // Servus in culīnam aquam portat.
      Nūtrīx tunicam {in culīnā|in culīnam} lavat. = Кормилица моет тунику на кухне. // Nūtrīx in culīnā tunicam lavat.
      Puer {in tabernam|in tabernā} currit. = Мальчик бежит в лавку.
      Mercātor pānem {in tabernā|in tabernam} vendit. = Торговец продаёт хлеб в лавке. // Mercātor in tabernā pānem vendit.
      Pater fīlium {in oppidum|in oppidō} dūcit. = Отец ведёт сына в городок. // Pater in oppidum fīlium dūcit.
      Pater {in oppidō|in oppidum} ambulat. = Отец гуляет по городку.
      Vīcīnus ad iānuam venit. = Сосед приходит к двери.
      Capella per hortum currit. = Коза бежит через сад.
      Hodiē pater domī est. = Сегодня отец дома.
      Nunc Quīntus domum currit. = Сейчас Квинт бежит домой.
      Vir {in vīllam|in vīllā} intrat. = Мужчина входит в усадьбу.
      Pullia {in forō|in forum} mercātōrem quaerit. = Пуллия ищет торговца на рынке. // Pullia mercātōrem in forō quaerit.
      Dāvus capellam domum dūcit. = Дав ведёт козу домой.
      Quīntus per viam ambulat et cantat. = Квинт гуляет по дороге и поёт. // Quīntus in viā ambulat et cantat.
      Māter domī manet, sed pater in forum venit. = Мать остаётся дома, а отец приходит на рынок. // Māter domī manet, et pater in forum venit.` },
    x4c: { hint: 'Cūr…? Quia… Где? куда? решает падеж.', T: ['Скажите по-латыни', `
      Козы нет в саду. Скажите, что она бежит на кухню. => Capella in culīnam currit // In culīnam currit
      «Где отец?» — Ответьте: дома. => Domī // Pater domī est // Domī est
      «Куда бежит Квинт?» — Ответьте: домой. => Domum // Quīntus domum currit // Domum currit
      «Куда Дав ведёт козу?» — Ответьте: на рынок. => In forum // Dāvus capellam in forum dūcit // In forum dūcit
      Кто-то пришёл. Скажите, что сосед у двери: он приходит к двери. => Vīcīnus ad iānuam venit
      Квинт плачет. Спросите, почему. => Cūr Quīntus lacrimat? // Cūr lacrimat Quīntus?
      Почему Квинт плачет? Потому что любит козу. => Quia capellam amat // Quīntus lacrimat, quia capellam amat
      Дав спит днём. Спросите, почему он не работает. => Cūr Dāvus nōn labōrat? // Cūr nōn labōrat?
      Почему Дав спит? Потому что он усталый. => Quia fessus est // Dāvus dormit, quia fessus est
      Почему Пуллия кричит? Потому что коза на кухне. => Quia capella in culīnā est // Pullia clāmat, quia capella in culīnā est
      Скажите, что Пуллия тоже дома. => Pullia quoque domī est
      Скажите, что коза никогда не спит. => Capella numquam dormit
      Скажите, что торговец часто гуляет по рынку. => Mercātor saepe in forō ambulat
      Скажите, что коза бежит через сад. => Capella per hortum currit
      Скажите, что сейчас мать приходит в лавку. => Nunc māter in tabernam venit`] },
    x5a: { hint: 'Долготы можно не ставить.', T: ['Как это по-латыни?', `
      к, до => ad
      через, по => per
      дома (где?) => domī
      домой (куда?) => domum
      поэтому, и вот => itaque
      наконец => tandem
      говорит (внутри чужих слов) => inquit
      красивый => pulcher // bellus`] },
    x5b: { nh: 'Слова обеих тем: переведите на латынь', hint: 'inquit стоит внутри чужих слов; itaque «поэтому» начинает предложение.', S: `
      Quīntus capellam amat, itaque lacrimat. = Квинт любит козу, поэтому плачет.
      Tandem pater rīdet. = Наконец отец смеётся.
      «Capella parva est», inquit mercātor. = «Коза маленькая», — говорит торговец.
      Fīlia {pulchra|pulcher|pulchrum} est. = Дочь красивая. // Fīlia bella est.
      Pater {hortum pulchrum|hortus pulcher|hortum pulchram} habet. = У отца красивый сад. // Pater hortum bellum habet.
      Mox familia cēnat: Pullia cēnam parat. = Скоро домочадцы ужинают: Пуллия готовит ужин.
      Pater in oppidō ambulat et vīcīnum salūtat. = Отец гуляет по городку и приветствует соседа.
      Flaccus lībertīnus est, sed servum habet. = Флакк вольноотпущенник, но у него есть раб.
      Subitō vīcīnus iānuam novam videt. = Вдруг сосед видит новую дверь.
      Pullia Quīntum audit, sed nōn videt. = Пуллия слышит Квинта, но не видит. // Pullia Quīntum audit, sed Quīntum nōn videt.
      Capella in mēnsā sedet! = Коза сидит на столе!
      Tum puella cantat, et Pullia laeta est. = Тогда девочка поёт, и Пуллия рада.
      Quīntus in viā amīcum videt. = Квинт видит на дороге друга. // Quīntus amīcum in viā videt.
      Fēmina Rōmāna fīlium quaerit. = Римская женщина ищет сына.
      Vīta in vīllā bona est. = Жизнь в усадьбе хорошая.` },
  });
  const only = (n, src, f) => { B[n] = { ...B[src], l: B[src].l.filter(f) }; };
  only('ac0', 'ac', x => !/^(Quem|Quid|Quis) /.test(x.full));
  only('kk0', 'kk', x => !/\bin |Cūr|quia|quoque|[Nn]umquam|Nunc|Tum/.test(x.full));
  /* карточки порциями до 14 */
  const cut = (st, ws) => { const T = st.list.filter(x => ws.includes(x[0])); st.list = st.list.filter(x => !ws.includes(x[0])); return T; };
  const qq = cut(S(0, 0), ['quem', 'quid']), wh = cut(S(1, 0), ['in hortum', 'in culīnam']), W1 = S(1, 1), adv = cut(W1, ['cūr', 'quia', 'nunc', 'tum', 'saepe', 'numquam', 'quoque']);
  S(1, 0).t = 'Слова карточками: кого и что делают'; W1.t = 'Слова карточками: какой';
  const wA = w(`capit = Берёт, хватает ; Pullia baculum capit. ; capiō, capere, cēpī, captum, 3-е спр. на -iō; фр. captif «пленный»
    bibit = Пьёт ; Capella aquam bibit. ; bibō, bibere, bibī, 3-е спр.; фр. boire
    manet = Остаётся ; Capella in vīllā manet. ; maneō, manēre, mānsī, mānsum, 2-е спр.; фр. permanent
    meus = Мой ; Capella mea semper currit. ; meus, mea, meum; фр. mon, ma
    tuus = Твой ; Ubi est tunica tua? ; tuus, tua, tuum; фр. ton, ta
    malus = Плохой, злой ; Servus malus nōn labōrat. ; malus, mala, malum; фр. mal
    deus = Бог ; Fēmina deum vocat. ; deus, deī, муж. род, II склонение; фр. dieu
    nihil = Ничего ; Dāvus nihil audit. ; не склоняется; второе отрицание при нём не нужно; рус. нигилизм
    aut = Или ; Pullia ōvum aut cāseum quaerit. ; фр. ou
    nec / neque = И не; ни ; Dāvus nec labōrat nec cantat. ; nec … nec «ни … ни»; фр. ni
    etiam = Даже; также ; Capella etiam tunicam cōnsūmit! ; стоит перед словом`, 'Слова карточками: кого, что, мой и твой');
  wA.list = [...qq, ...wA.list]; wA.key = '0.wA';
  const wB = { k: 'words', t: 'Слова карточками: где, куда, почему', key: '1.wB', list: [...wh, ...E.words(`ad = К, до ; Vīcīnus ad iānuam venit. ; с винительным; фр. à
    per = Через, по ; Capella per hortum currit. ; с винительным; фр. par
    domī = Дома (где?) ; Hodiē pater domī est. ; застывшая форма от domus, жен. род; фр. domicile
    domum = Домой (куда?) ; Quīntus domum currit. ; винительный от domus, без предлога`), ...adv] };
  const wC = { ...w(`itaque = Поэтому, и вот ; Quīntus capellam amat, itaque lacrimat. ; союз, начинает предложение
    tandem = Наконец ; Tandem pater rīdet. ; наречие
    inquit = Говорит, сказал ; «Capella parva est», inquit mercātor. ; стоит внутри чужих слов
    pulcher = Красивый ; Fīlia pulchra est. ; pulcher, pulchra, pulchrum: e выпадает`, 'Слова карточками: к главе'), key: '1.wC' };
  const rIn = { ...rule('Где и куда. Почему', `
        Предлог *in* управляет двумя падежами. С аблативом он обозначает место (где?), с винительным — направление (куда?).
        > Capella in hortō currit. = Коза бегает по саду.
        > Capella in hortum currit. = Коза бежит в сад.
        Так же различает место и направление русский («в саду» — «в сад») и немецкий (*in dem Garten* — *in den Garten*). Остальные предлоги — в теме 5.
        Предлоги *ad* «к» и *per* «через, по» всегда требуют винительного: *ad iānuam*, *per hortum*.
        Слово *domus* «дом» обходится без предлога: *domī* «дома», *domum* «домой». Его склонение в теме 16.
        > Pater domī est. = Отец дома.
        > Quīntus domum currit. = Квинт бежит домой.
        # Почему и потому что
        На вопрос *cūr* «почему» отвечают придаточным с союзом *quia* «потому что»: *Cūr Quīntus lacrimat? Quia capellam amat.* Наречие *quoque* «тоже» ставится после того слова, к которому относится: *Pullia quoque* «и Пуллия тоже».`), key: '1.2b', img: 'assets/la/c02-in.webp' };
  const rMy = { ...rule('Мой и твой. Ничего', `
    Притяжательные *meus* «мой» и *tuus* «твой» изменяются как *bonus* и согласуются с тем, чем владеют, а не с владельцем: *capella mea*, *hortus meus*, *baculum meum*. В винительном: *capellam meam*, *hortum tuum*.
    > Pullia capellam tuam videt. = Пуллия видит твою козу.
    # Отрицание
    В русском отрицания складываются: «ничего не слышит». В латыни достаточно одного: *nihil* уже содержит «не», и *Dāvus nihil audit* значит «Дав ничего не слышит». Два отрицания в латыни уничтожают друг друга.
    *Nec* соединяет две отрицательные мысли: *Dāvus nec labōrat nec cantat* «Дав не работает и не поёт».
    ! Французский
    ! Латинское *nec* живёт в ni … ni. Французское отрицание ne … pas двойное только с виду: ne продолжает латинское *nōn*, а pas «шаг» из *passum* сперва лишь усиливало его.`), key: '0.rMy' };
  const dr = (key, t, n, gens, more) => ({ ...d(t, n, gens), key, ...more }), rl = { rl: 1 };
  Object.assign(S(0, 3), { t: 'Фразы: кого и что', gens: E.gens('c02', 'ac:tr,fix,ord') });
  Object.assign(S(1, 3), { t: 'Фразы: кто, кого, куда' });
  S(0, 10).n = 8; S(1, 10).n = 8;
  Object.assign(S(0, 6), { gens: E.gens('c02', 'w3a w3f'), split: 14 }); Object.assign(S(1, 7), { gens: E.gens('c02', 'w4a w4f'), split: 14 });
  { const T = K.themes.c02.les, t = T[T.length - 1].s[0]; t.gens = [...t.gens, ...E.gens('c02', 'x2b:tr x3b:tr x3c x4a x4b:tr x5b:tr')]; }
  K.plan('c02', [
    ['Кого? Что?', ['0.0', '0.2', '0.1', dr('0.x1a', 'Отработка: формы', 15, 'x1a af', rl), '0.4', dr('0.x1b', 'Отработка: в предложении', 15, 'ac0:tr,fix,ord', rl), '0.5', dr('0.x1c', 'Отработка: скажите сами', 15, 'x1c', rl)]],
    ['На кухне', [wA, rMy, dr('0.x2a', 'Кто, кого или что', 12, 'x2a'), dr('0.x2b', 'Отработка: в предложении', 15, 'x2b:tr,fix', rl), dr('0.x2c', 'Отработка: скажите сами', 15, 'x2c', rl), dr('0.x2w', 'Новые слова', 11, 'x2w'), '0.6', '0.3', dr('0.m3', 'Читаем: что это значит?', 8, 'm3'), '0.7', { ...RC, key: '0.rc' },
      { ...qs('Вопросы к тексту', RC, `
        Quid Pullia parat? Ответьте по-латыни. => cēnam // cēnam bonam // cēnam parat // cēnam bonam parat // Pullia cēnam parat // Pullia cēnam bonam parat
        Что на ужин у Дава? => хлеб и вода | рыба и сыр | ничего
        Quem Dāvus spectat? Ответьте по-латыни. => capellam // capellam spectat // Dāvus capellam spectat
        Quid capella capit? Ответьте по-латыни. => cāseum // cāseum capit // capella cāseum capit
        Почему Дав в конце смеётся? => Квинт отдал ему свою еду | Пуллия прогнала козу | друг угостил его вином`), key: '0.rcq' }]],
    ['Capella', ['0.11', '0.12', '0.13', '0.8', '0.9', '0.10', '0.14', '0.16 opt', '0.15 opt']],
    ['Кто кого', ['1.0', '1.2', '1.1', dr('1.x3a', 'Отработка: формы', 15, 'em x3a', rl), dr('1.x3b', 'Отработка: в предложении', 15, 'x3b:tr,ord kk0:tr,fix', rl), dr('1.x3c', 'Читаем: кто кого', 15, 'x3c'), dr('1.x3d', 'Отработка: скажите сами', 15, 'x3d', rl)]],
    ['Где и куда', [wB, rIn, '1.4', dr('1.x4a', 'Отработка: формы', 15, 'x4a', rl), dr('1.x4b', 'Отработка: в предложении', 15, 'x4b:tr,fix,ord', rl), dr('1.x4c', 'Отработка: скажите сами', 15, 'x4c', rl), '1.3', '1.5', '1.7', dr('1.m4', 'Читаем: что это значит?', 8, 'm4'), '1.6']],
    ['Коза на рынке', [wC, dr('1.x5a', 'Новые слова', 8, 'x5a'), '1.11', '1.12', '1.9', '1.8', '1.13', dr('1.x5b', 'Слова обеих тем во фразах', 12, 'x5b:tr'), '1.10', '1.14', '1.15', '1.16 opt', '1.18 opt', '1.17 opt']],
  ]);
  [[0, 0], [1, '0b', 0], [3, 1], [4, '1b', 1], [5, '1c', 1]].forEach(([l, sid, was = sid]) => Object.assign(K.themes.c02.les[l], { sid, was, v: 2 }));
  ['capit', 'bibit', 'manet', 'meus', 'tuus', 'malus', 'deus', 'nihil', 'aut', 'nec', 'etiam', 'ad', 'per', 'domī', 'domum', 'itaque', 'tandem', 'inquit', 'pulcher', 'in hortum', 'in culīnam'].forEach(x => K.added.add(x));
}
K.cards('c02');
/* неверные варианты: только существующие формы. Выдуманное (capellum, ōvus) меняем на аблатив того же слова */
{
  const forms = x => { let m; if ((m = x.match(/^(.*?), (.*?), (муж|жен|сред)\. род, (I+) скл/))) { const [, a, g, r, d] = m; const st = d === 'I' ? a.slice(0, -1) : d === 'II' ? g.slice(0, -1) : g.slice(0, -2);
      return d === 'I' ? [a, st + 'am', st + 'ā'] : d === 'II' ? [a, st + 'um', st + 'ō'] : r === 'сред' ? [a] : [a, st + 'em', st + 'e']; }
    if ((m = x.match(/^(\S+), (\S+a), (\S+um)\b/))) { const st = m[2].slice(0, -1); return [m[1], st + 'a', st + 'um', st + 'am', st + 'ā', st + 'ō']; } return []; };
  const by = new Map(); Object.values(K.themes).forEach(T => T.words.forEach(w => { const F = forms((w[4] || '').split(';')[0].split(':')[0]); F.forEach(f => by.set(f.toLowerCase(), F)); }));
  const real = o => o.split(' ').every((w, i, l) => by.has(w.toLowerCase()) || !/(us|um|am|em|a|ā|ō)$/.test(w));
  Object.values(K._.BANK).forEach(T => Object.values(T).forEach(b => b.k === 'S' && b.l.forEach(x => (x.g || []).forEach(g => { if (!g.o) return;
    const [good, ...bad] = g.o; let L = bad.filter(real);
    if (!L.length && !good.includes(' ')) { const F = by.get(good.toLowerCase()) || []; L = F.filter(f => K.clean(f) !== K.clean(good)).slice(-1).map(f => /^[A-ZĀĒĪŌŪ]/.test(good) ? f[0].toUpperCase() + f.slice(1) : f); }
    if (L.length) g.o = [good, ...L]; })))); }
K.pool = Object.values(K.themes).flatMap(T => T.words.map(x => x[0]));
})();
