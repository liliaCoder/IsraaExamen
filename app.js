let currentSubj = '';
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

const numWords = [
  { n: 25, w: 'خَمْسَةٌ وَعِشْرُونَ' }, { n: 35, w: 'خَمْسَةٌ وَثَلَاثُونَ' },
  { n: 43, w: 'ثَلَاثَةٌ وَأَرْبَعُونَ' }, { n: 53, w: 'ثَلَاثَةٌ وَخَمْسُونَ' },
  { n: 60, w: 'سِتُّونَ' }, { n: 74, w: 'أَرْبَعَةٌ وَسَبْعُونَ' },
  { n: 80, w: 'ثَمَانُونَ' }, { n: 89, w: 'تِسْعَةٌ وَثَمَانُونَ' },
  { n: 92, w: 'اِثْنَانِ وَتِسْعُونَ' }, { n: 12, w: 'اِثْنَا عَشَرَ' }
];

const examTemplates = {
  // ================= 1. الرياضيات =================
   math: () => {
    const t1 = rand(3, 8), u1 = rand(1, 9);
    const t2 = rand(2, 7), u2 = rand(1, 9);
    const nw = shuffle(numWords).slice(0, 2);
    const s10 = rand(11, 49);

    const a1 = rand(20, 95), b1 = rand(20, 95);
    const sgn1 = a1 > b1 ? '>' : (a1 < b1 ? '<' : '=');
    const tComp = rand(3, 8), uComp = rand(1, 9);

    const add1A = rand(2, 5) * 10 + rand(1, 4), add1B = rand(1, 4) * 10 + rand(1, 5);
    const add2A = rand(3, 7) * 10 + rand(1, 4), add2B = rand(2, 5);
    const subA = rand(5, 9) * 10 + rand(5, 9), subB = rand(1, 4) * 10 + rand(1, 4);

    const clock = pick([
      { desc: 'العقرب الصغير على 8 والكبير على 12 (صباحاً)', ans: '08:00', opts: ['08:00', '12:00', '08:30'] },
      { desc: 'العقرب الصغير على 5 والكبير على 6 (صباحاً)', ans: '05:30', opts: ['05:30', '05:00', '06:05'] },
      { desc: 'العقرب الصغير على 5 والكبير على 12 (مساءً)', ans: '17:00', opts: ['17:00', '05:00', '12:00'] }
    ]);

    const p1 = rand(3, 5) * 10 + rand(1, 4);
    const p2 = rand(1, 3) * 10 + rand(1, 4);
    const total = p1 + p2;
    const money = total + rand(1, 3) * 10 + rand(1, 5);

    return {
      title: 'اختبار الفصل الأول في مادة الرياضيات',
      html: `
        <div class="exercise">
          <div class="ex-badge">التمرين الأول (2 ن):</div>
          <div class="row-item">1) أكتب العدد المناسب: • ${t1} عشرات و ${u1} وحدات = <input type="number" data-ans="${t1*10+u1}" style="width:95px"> &nbsp;|&nbsp; • ${u2} وحدات و ${t2} عشرات = <input type="number" data-ans="${t2*10+u2}" style="width:95px"></div>
          <div class="row-item">2) اختر الكتابة بالحروف الصحيحة:
            <br>• العدد <strong>${nw[0].n}</strong> : <select data-ans="${nw[0].w}"><option value="">-- اختر --</option>${shuffle(numWords).slice(0,3).concat(nw[0]).filter((v,i,a)=>a.findIndex(t=>t.n===v.n)===i).map(x=>`<option value="${x.w}">${x.w}</option>`).join('')}</select>
            <br>• العدد <strong>${nw[1].n}</strong> : <select data-ans="${nw[1].w}"><option value="">-- اختر --</option>${shuffle(numWords).slice(0,3).concat(nw[1]).filter((v,i,a)=>a.findIndex(t=>t.n===v.n)===i).map(x=>`<option value="${x.w}">${x.w}</option>`).join('')}</select>
          </div>
        </div>

        <div class="exercise">
          <div class="ex-badge">التمرين الثاني (2 ن):</div>
          <div class="row-item">1) أكمل العد عشرة عشرة: &nbsp; ${s10} ⬅️ ${s10+10} ⬅️ <input type="number" data-ans="${s10+20}" style="width:95px"> ⬅️ <input type="number" data-ans="${s10+30}" style="width:95px"> ⬅️ ${s10+40}</div>
          <div class="row-item">2) قارن باستعمال الرمز المناسب (&lt; ، &gt; ، =):
            <div style="direction:ltr; text-align:center; margin-top:8px;">
              • <strong>${a1}</strong> <select data-ans="${sgn1}"><option value="">؟</option><option value=">">&gt;</option><option value="<">&lt;</option><option value="=">=</option></select> <strong>${b1}</strong>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              • <strong>${tComp*10} + ${uComp}</strong> <select data-ans="="><option value="">؟</option><option value=">">&gt;</option><option value="<">&lt;</option><option value="=">=</option></select> <strong>${tComp*10+uComp}</strong>
            </div>
          </div>
        </div>

        <div class="exercise">
          <div class="ex-badge">التمرين الثالث (1.5 ن): أحسب عمودياً</div>
          <div class="vertical-wrap">
            <div class="vertical-math"><div>&nbsp;&nbsp;${add1A}</div><div>+ ${add1B}</div><hr><input type="number" data-ans="${add1A+add1B}" style="width:95px"></div>
            <div class="vertical-math"><div>&nbsp;&nbsp;${add2A}</div><div>+ &nbsp;${add2B}</div><hr><input type="number" data-ans="${add2A+add2B}" style="width:95px"></div>
            <div class="vertical-math"><div>&nbsp;&nbsp;${subA}</div><div>- ${subB}</div><hr><input type="number" data-ans="${subA-subB}" style="width:95px"></div>
          </div>
        </div>

        <div class="exercise">
          <div class="ex-badge">التمرين الرابع (1.5 ن): المقادير والقياس</div>
          <div class="row-item">• تشير الساعة إلى (${clock.desc})، التوقيت الرقمي هو: 
            <select data-ans="${clock.ans}"><option value="">-- اختر --</option>${shuffle(clock.opts).map(o=>`<option value="${o}">${o}</option>`).join('')}</select>
          </div>
        </div>

        <div class="exercise">
          <div class="ex-badge">الوضعية الإدماجية (3 ن):</div>
          <p class="row-item">ثَمَنُ الكُرَّاسِ <strong>${p1}</strong> ديناراً، وَثَمَنُ القَلَمِ <strong>${p2}</strong> ديناراً. كَانَ مَعَ أَحْمَدَ <strong>${money}</strong> ديناراً، فَاشْتَرَى الكُرَّاسَ وَالقَلَمَ.</p>
          <div class="row-item">1) كَمْ ديناراً دَفَعَ أَحْمَدُ؟ &nbsp; ${p1} + ${p2} = <input type="number" data-ans="${total}" style="width:95px"> ديناراً.</div>
          <div class="row-item">2) كَمْ ديناراً بَقِيَ مَعَ أَحْمَدَ؟ &nbsp; ${money} - ${total} = <input type="number" data-ans="${money-total}" style="width:95px"> ديناراً.</div>
        </div>
      `
    };
  },

  // ================= 2. اللغة العربية =================
   // ================= 2. اللغة العربية (6 نصوص متجددة دون تكرار) =================
  arabic: (() => {
    let lastIdx = -1;
    return () => {
      const texts = [
        {
          title: 'تقويم تشخيصي في اللغة العربية',
          t: 'رَنَّ الجَرَسُ، فَتَدَافَعَ التَّلَامِيذُ فَرِحِينَ نَحْوَ السَّاحَةِ، يَدْخُلُونَ أَفْوَاجاً كَأَنَّهُمْ زُهُورٌ تَتَفَتَّحُ فِي صَبَاحٍ رَبِيعِيٍّ مُشْرِقٍ. قَالَ رَبِيعٌ بِحَمَاسٍ: "فِي مَدْرَسَتِي أَتَعَلَّمُ وَأَقْرَأُ وَأَكْتُبُ، وَأَلْعَبُ مَعَ أَصْدِقَائِي."',
          q1: 'مَاذَا فَعَلَ التَّلَامِيذُ عِنْدَ سَمَاعِ الجَرَسِ؟',
          o1: ['أ- جَلَسُوا فِي القِسْمِ.', 'ب- تَدَافَعُوا فَرِحِينَ نَحْوَ السَّاحَةِ.', 'ج- بَقُوا قُرْبَ البَابِ.'],
          a1: 'ب- تَدَافَعُوا فَرِحِينَ نَحْوَ السَّاحَةِ.',
          q2: 'بِمَ شَبَّهَ الكَاتِبُ دُخُولَ التَّلَامِيذِ إِلَى السَّاحَةِ؟',
          o2: ['أ- كَالنُّجُومِ فِي السَّمَاءِ.', 'ب- كَالزُّهُورِ الَّتِي تَتَفَتَّحُ فِي صَبَاحٍ رَبِيعِيٍّ.', 'ج- كَالطُّيُورِ فِي الفَضَاءِ.'],
          a2: 'ب- كَالزُّهُورِ الَّتِي تَتَفَتَّحُ فِي صَبَاحٍ رَبِيعِيٍّ.'
        },
        {
          title: 'فرض الفصل الأول في اللغة العربية',
          t: 'شَعَرَ مُحَمَّدٌ بِأَلَمٍ شَدِيدٍ فِي أَسْنَانِهِ، فَذَهَبَ إِلَى طَبِيبِ الأَسْنَانِ. قَالَ الطَّبِيبُ لِمُحَمَّدٍ: "عَلَيْكَ أَنْ لَا تُكْثِرَ مِنْ أَكْلِ الحَلْوَى وَيَجِبُ عَلَيْكَ أَنْ تُنَظِّفَ أَسْنَانَكَ يَوْمِيًّا فِي الصَّبَاحِ وَالمَسَاءِ." اِسْتَمَعَ مُحَمَّدٌ إِلَى كَلَامِ الطَّبِيبِ وَعَاهَدَهُ.',
          q1: 'مَا هُوَ العُنْوَانُ المُـنَاسِبُ لِلنَّصِّ؟',
          o1: ['أ- آلَامُ البَطْنِ', 'ب- تَسَوُّسُ الأَسْنَانِ', 'ج- النُّزْهَةُ فِي الغَابَةِ'],
          a1: 'ب- تَسَوُّسُ الأَسْنَانِ',
          q2: 'مَا هُوَ مُرَادِفُ كَلِمَةِ (عَاهَدَهُ)؟',
          o2: ['أ- سَمِعَهُ', 'ب- كَلَّمَهُ', 'ج- وَعَدَهُ'],
          a2: 'ج- وَعَدَهُ'
        },
        {
          title: 'اختبار الفصل الأول في اللغة العربية',
          t: 'فِي يَوْمِ العُطْلَةِ، اِجْتَمَعَ أَفْرَادُ العَائِلَةِ فِي حَدِيقَةِ المَنْزِلِ. قَامَ الأَبُ بِتَقْلِيمِ الأَشْجَارِ، وَسَقَتِ الأُمُّ الأَزْهَارَ المُلَوَّنَةَ، بَيْنَمَا جَمَعَ سَامِي وَأُخْتُهُ إِسْرَاءُ الأَوْرَاقَ اليَابِسَةَ فِي كِيسٍ كَبِيرٍ لِتَبْقَى الحَدِيقَةُ نَظِيفَةً.',
          q1: 'أَيْنَ اِجْتَمَعَ أَفْرَادُ العَائِلَةِ؟',
          o1: ['أ- فِي الغَابَةِ.', 'ب- فِي حَدِيقَةِ المَنْزِلِ.', 'ج- فِي المَدْرَسَةِ.'],
          a1: 'ب- فِي حَدِيقَةِ المَنْزِلِ.',
          q2: 'مَاذَا فَعَلَتِ الأُمُّ؟',
          o2: ['أ- قَلَّمَتِ الأَشْجَارَ.', 'ب- جَمَعَتِ الأَوْرَاقَ.', 'ج- سَقَتِ الأَزْهَارَ المُلَوَّنَةَ.'],
          a2: 'ج- سَقَتِ الأَزْهَارَ المُلَوَّنَةَ.'
        },
        {
          title: 'فرض الفصل الأول في اللغة العربية',
          t: 'اِسْتَيْقَظَتْ سَلْمَى بَاكِراً، رَتَّبَتْ سَرِيرَهَا وَغَسَلَتْ وَجْهَهَا بِالمَاءِ وَالصَّابُونِ، ثُمَّ تَنَاوَلَتْ فَطُورَ الصَّبَاحِ اللَّذِيذَ. حَمَلَتْ مِحْفَظَتَهَا وَوَدَّعَتْ أُمَّهَا قَائِلَةً: "إِلَى اللِّقَاءِ يَا أُمِّي الحَبِيبَةَ."',
          q1: 'بِمَاذَا غَسَلَتْ سَلْمَى وَجْهَهَا؟',
          o1: ['أ- بِالمَاءِ فَقَطْ.', 'ب- بِالمَاءِ وَالصَّابُونِ.', 'ج- بِالعَصِيرِ.'],
          a1: 'ب- بِالمَاءِ وَالصَّابُونِ.',
          q2: 'مَا هُوَ ضِدُّ كَلِمَةِ (بَاكِراً)؟',
          o2: ['أ- مُتَأَخِّراً', 'ب- نَشِيطاً', 'ج- سَرِيعاً'],
          a2: 'أ- مُتَأَخِّراً'
        },
        {
          title: 'اختبار الفصل الأول في اللغة العربية',
          t: 'قَرَّرَ سُكَّانُ الحَيِّ تَنْظِيفَ شَارِعِهِمْ يَوْمَ الجُمُعَةِ. خَرَجَ الكِبَارُ وَالصِّغَارُ بِحَمَاسٍ، فَكَنَسُوا الأَرْصِفَةَ، وَغَرَسُوا شُجَيْرَاتٍ صَغِيرَةً، وَوَضَعُوا حَاوِيَاتٍ لِلْقُمَامَةِ. صَارَ الحَيُّ جَمِيلاً وَنَظِيفاً يَسُرُّ النَّاظِرِينَ.',
          q1: 'مَتَى نَظَّفَ السُّكَّانُ حَيَّهُمْ؟',
          o1: ['أ- يَوْمَ الأَحَدِ.', 'ب- يَوْمَ الجُمُعَةِ.', 'ج- يَوْمَ الخَمِيسِ.'],
          a1: 'ب- يَوْمَ الجُمُعَةِ.',
          q2: 'مَاذَا غَرَسَ السُّكَّانُ فِي الحَيِّ؟',
          o2: ['أ- شُجَيْرَاتٍ صَغِيرَةً.', 'ب- أَعْمِدَةً.', 'ج- أَلْعَاباً.'],
          a2: 'أ- شُجَيْرَاتٍ صَغِيرَةً.'
        }
      ];

      let idx;
      do { idx = rand(0, texts.length - 1); } while (idx === lastIdx);
      lastIdx = idx;
      const tx = texts[idx];

      const pronouns = shuffle([
        { s: 'أَلْعَبُ كُرَةَ القَدَمِ.', a: 'أَنَا' },
        { s: 'نَلْعَبُ كُرَةَ القَدَمِ.', a: 'نَحْنُ' },
        { s: 'تَلْعَبُونَ كُرَةَ القَدَمِ.', a: 'أَنْتُمْ' },
        { s: 'تَلْعَبِينَ فِي الحَدِيقَةِ.', a: 'أَنْتِ' }
      ]).slice(0, 2);

      const rel = shuffle([
        { s: 'إِيَادٌ هُوَ ........... تَحَصَّلَ عَلَى الجَائِزَةِ.', a: 'الَّذِي' },
        { s: 'التَّلَامِيذُ هُمْ ........... غَابُوا اليَوْمَ.', a: 'الَّذِينَ' },
        { s: 'الأُمَّهَاتُ هُنَّ ........... حَضَّرْنَ الطَّعَامَ.', a: 'اللَّوَاتِي' }
      ]).slice(0, 2);

      const scr = pick([
        { words: 'التَّلَامِيذُ - إِلَى - سَاحَةِ - المَدْرَسَةِ - خَرَجَ', ans: 'خَرَجَ التَّلَامِيذُ إِلَى سَاحَةِ المَدْرَسَةِ' },
        { words: 'تَقْطُفُ - زُهُوراً - التِّلْمِيذَةُ - فِي - الحَدِيقَةِ - جَمِيلَةً', ans: 'تَقْطُفُ التِّلْمِيذَةُ زُهُوراً جَمِيلَةً فِي الحَدِيقَةِ' },
        { words: 'أَسْنَانِي - أُنَظِّفُ - وَالمَسَاءِ - فِي - الصَّبَاحِ', ans: 'أُنَظِّفُ أَسْنَانِي فِي الصَّبَاحِ وَالمَسَاءِ' },
        { words: 'عَلَى - نُحَافِظُ - نَحْنُ - نَظَافَةِ - قِسْمِنَا', ans: 'نَحْنُ نُحَافِظُ عَلَى نَظَافَةِ قِسْمِنَا' }
      ]);

      return {
        title: tx.title,
        html: `
          <div class="exercise" style="background:#fff1f2;">
            <div class="ex-badge">📖 النَّصُّ :</div>
            <p style="font-size:1.35rem; line-height:2.2; font-weight:800; margin:4px 0;">${tx.t}</p>
          </div>

          <div class="exercise">
            <div class="ex-badge">التمرين الأول (3 ن): أَسْئِلَةُ الفَهْمِ</div>
            <div class="row-item">1) ${tx.q1}<br>
              <select data-ans="${tx.a1}" style="width:100%; max-width:480px; text-align:right;"><option value="">-- اختر الإجابة --</option>${tx.o1.map(o=>`<option value="${o}">${o}</option>`).join('')}</select>
            </div>
            <div class="row-item">2) ${tx.q2}<br>
              <select data-ans="${tx.a2}" style="width:100%; max-width:480px; text-align:right;"><option value="">-- اختر الإجابة --</option>${tx.o2.map(o=>`<option value="${o}">${o}</option>`).join('')}</select>
            </div>
          </div>

          <div class="exercise">
            <div class="ex-badge">التمرين الثاني (2 ن): أَكْمِلْ بِالضَّمِيرِ المُـنَاسِبِ (أَنَا ، أَنْتِ ، نَحْنُ ، أَنْتُمْ)</div>
            ${pronouns.map(p=>`<div class="row-item">• <select data-ans="${p.a}"><option value="">...</option><option value="أَنَا">أَنَا</option><option value="أَنْتِ">أَنْتِ</option><option value="نَحْنُ">نَحْنُ</option><option value="أَنْتُمْ">أَنْتُمْ</option></select> ${p.s}</div>`).join('')}
          </div>

          <div class="exercise">
            <div class="ex-badge">التمرين الثالث (2 ن): أَكْمِلْ بِالصِّيغَةِ المُـنَاسِبَةِ (الَّذِي ، الَّذِينَ ، اللَّوَاتِي)</div>
            ${rel.map(r=>`<div class="row-item">• ${r.s.replace('...........', `<select data-ans="${r.a}"><option value="">...</option><option value="الَّذِي">الَّذِي</option><option value="الَّذِينَ">الَّذِينَ</option><option value="اللَّوَاتِي">اللَّوَاتِي</option></select>`)}</div>`).join('')}
          </div>

          <div class="exercise">
            <div class="ex-badge">الوضعية الإدماجية (3 ن): رَتِّبِ الكَلِمَاتِ لِتُكَوِّنَ جُمْلَةً مُفِيدَةً</div>
            <div class="row-item" style="color:#6d28d9;">[ ${scr.words} ]</div>
            <div class="row-item"><input type="text" data-ans="${scr.ans}" placeholder="اكتب الجملة مرتبة هنا..." style="width:100%; max-width:540px; text-align:right;"></div>
          </div>
        `
      };
    };
  })(),

  // ================= 3. الإنجليزية =================
    // ================= 3. الإنجليزية (4 نماذج متجددة دون تكرار) =================
  english: (() => {
    let lastEnIdx = -1;
    return () => {
      const models = [
        {
          title: 'First Term Exam - English (2AP)',
          d1: { q: 'How old are you?', a: "I'm 7 years old.", opts: ["I'm 7 years old.", "It's a pencil.", "She is my mom."] },
          d2: { q: 'Who is she?', a: 'She is my sister.', opts: ['She is my sister.', "I'm fine, thank you.", 'Good morning.'] },
          rooms: [
            { desc: 'Where we take a shower (الحمام)', ans: 'Bathroom' },
            { desc: 'Where we watch TV (غرفة الجلوس)', ans: 'Livingroom' }
          ],
          art: [
            { word: 'book 📖', ans: 'a' },
            { word: 'orange 🍊', ans: 'an' }
          ],
          pron: [
            { item: '👧 (A girl)', ans: 'she' },
            { item: '🍌 (A banana)', ans: 'it' }
          ],
          para: {
            words: 'teacher - school - friend - 7',
            html: `Hello, I'm Amine. I'm <input type="number" data-ans="7" style="width:75px"> years old. 
            This is my <select data-ans="friend"><option value="">...</option><option value="friend">friend</option><option value="school">school</option></select> Meriem, 
            and this is my <select data-ans="teacher"><option value="">...</option><option value="teacher">teacher</option><option value="friend">friend</option></select> Mrs Zohra. 
            I love my <select data-ans="school"><option value="">...</option><option value="school">school</option><option value="teacher">teacher</option></select>.`
          }
        },
        {
          title: 'First Term Test - English (2AP)',
          d1: { q: 'What is your name?', a: 'My name is Israa.', opts: ['My name is Israa.', 'I am 6.', 'Yes, I can.'] },
          d2: { q: 'How are you today?', a: "I'm fine, thank you.", opts: ["I'm fine, thank you.", "It's a blue bag.", 'He is my dad.'] },
          rooms: [
            { desc: 'Where mom cooks food (المطبخ)', ans: 'Kitchen' },
            { desc: 'Where we sleep (غرفة النوم)', ans: 'Bedroom' }
          ],
          art: [
            { word: 'umbrella ☂️', ans: 'an' },
            { word: 'pencil ✏️', ans: 'a' }
          ],
          pron: [
            { item: '👦 (A boy)', ans: 'he' },
            { item: '🐱 (A cat)', ans: 'it' }
          ],
          para: {
            words: 'father - mother - family - sister',
            html: `Hi! Look at my <select data-ans="family"><option value="">...</option><option value="family">family</option><option value="father">father</option></select>. 
            He is my <select data-ans="father"><option value="">...</option><option value="father">father</option><option value="sister">sister</option></select> Ahmed, 
            she is my <select data-ans="mother"><option value="">...</option><option value="mother">mother</option><option value="father">father</option></select> Salima, 
            and she is my little <select data-ans="sister"><option value="">...</option><option value="sister">sister</option><option value="family">family</option></select> Lina.`
          }
        },
        {
          title: 'Evaluation - School & Toys (2AP)',
          d1: { q: 'What is this? 🎒', a: "It's a school bag.", opts: ["It's a school bag.", 'She is my teacher.', 'Goodbye.'] },
          d2: { q: 'Can you ride a bike? 🚲', a: 'Yes, I can.', opts: ['Yes, I can.', 'No, it is red.', 'My name is Sami.'] },
          rooms: [
            { desc: 'Where we wash our hands (الحمام)', ans: 'Bathroom' },
            { desc: 'Where we eat dinner (المطبخ)', ans: 'Kitchen' }
          ],
          art: [
            { word: 'apple 🍎', ans: 'an' },
            { word: 'ruler 📏', ans: 'a' }
          ],
          pron: [
            { item: '👩 (Grandma)', ans: 'she' },
            { item: '👴 (Grandpa)', ans: 'he' }
          ],
          para: {
            words: 'blue - ball - bike - red',
            html: `I have many toys. I have a <select data-ans="red"><option value="">...</option><option value="red">red</option><option value="ball">ball</option></select> 
            <select data-ans="bike"><option value="">...</option><option value="bike">bike</option><option value="blue">blue</option></select> 
            and a <select data-ans="blue"><option value="">...</option><option value="blue">blue</option><option value="bike">bike</option></select> 
            <select data-ans="ball"><option value="">...</option><option value="ball">ball</option><option value="red">red</option></select>.`
          }
        },
        {
          title: 'First Term Exam - Animals & Prepositions (2AP)',
          d1: { q: 'Where is the monkey? 🐒🪨 (فوق الصخرة)', a: 'It is on the rock.', opts: ['It is on the rock.', 'It is under the bed.', 'I am 8 years old.'] },
          d2: { q: 'What colour is the banana? 🍌', a: 'It is yellow.', opts: ['It is yellow.', 'It is a book.', 'He is my brother.'] },
          rooms: [
            { desc: 'Where the bed is (غرفة النوم)', ans: 'Bedroom' },
            { desc: 'Where the sofa is (غرفة الجلوس)', ans: 'Livingroom' }
          ],
          art: [
            { word: 'elephant 🐘', ans: 'an' },
            { word: 'dog 🐶', ans: 'a' }
          ],
          pron: [
            { item: '🦁 (A lion)', ans: 'it' },
            { item: '👧 (My sister)', ans: 'she' }
          ],
          para: {
            words: 'cat - under - chair - table',
            html: `In my house, there is a small <select data-ans="cat"><option value="">...</option><option value="cat">cat</option><option value="under">under</option></select>. 
            It is <select data-ans="under"><option value="">...</option><option value="under">under</option><option value="table">table</option></select> 
            the <select data-ans="table"><option value="">...</option><option value="table">table</option><option value="cat">cat</option></select>, 
            next to the <select data-ans="chair"><option value="">...</option><option value="chair">chair</option><option value="under">under</option></select>.`
          }
        }
      ];

      let idx;
      do { idx = rand(0, models.length - 1); } while (idx === lastEnIdx);
      lastEnIdx = idx;
      const m = models[idx];

      return {
        title: m.title,
        ltr: true,
        html: `
          <div class="exercise">
            <div class="ex-badge">Activity 1: Read then choose the correct answer</div>
            <div class="row-item">• A: ${m.d1.q} ➔ B: 
              <select data-ans="${m.d1.a}"><option value="">...</option>${shuffle(m.d1.opts).map(o => `<option value="${o}">${o}</option>`).join('')}</select>
            </div>
            <div class="row-item">• A: ${m.d2.q} ➔ B: 
              <select data-ans="${m.d2.a}"><option value="">...</option>${shuffle(m.d2.opts).map(o => `<option value="${o}">${o}</option>`).join('')}</select>
            </div>
          </div>

          <div class="exercise">
            <div class="ex-badge">Activity 2: Choose the correct room</div>
            ${m.rooms.map(r => `<div class="row-item">• ${r.desc}: <select data-ans="${r.ans}"><option value="">...</option><option value="Bathroom">Bathroom</option><option value="Livingroom">Livingroom</option><option value="Kitchen">Kitchen</option><option value="Bedroom">Bedroom</option></select></div>`).join('')}
          </div>

          <div class="exercise">
            <div class="ex-badge">Activity 3: Fill in the blank with "a" or "an"</div>
            ${m.art.map(a => `<div class="row-item">• <select data-ans="${a.ans}"><option value="">...</option><option value="a">a</option><option value="an">an</option></select> ${a.word}</div>`).join('')}
          </div>

          <div class="exercise">
            <div class="ex-badge">Activity 4: Choose the correct pronoun (she / he / it)</div>
            ${m.pron.map(p => `<div class="row-item">• ${p.item} ➔ <select data-ans="${p.ans}"><option value="">...</option><option value="she">she</option><option value="he">he</option><option value="it">it</option></select></div>`).join('')}
          </div>

          <div class="exercise">
            <div class="ex-badge">Activity 5: Complete the paragraph (${m.para.words})</div>
            <div class="row-item" style="line-height:2.2;">${m.para.html}</div>
          </div>
        `
      };
    };
  })(),

  // ================= 4. الفرنسية =================
  // ================= 4. الفرنسية (نماذج متعددة متجددة دون تكرار) =================
  french: (() => {
    let lastFrIdx = -1;
    return () => {
      const models = [
        {
          title: 'Composition du 1er Trimestre - Français (2AP)',
          d1: { q: 'Bonjour, comment ça va ?', a: 'Ça va bien, merci.', opts: ['Ça va bien, merci.', "C'est un cahier.", 'Au revoir.'] },
          d2: { q: 'Qui est-ce ?', a: "C'est ma sœur.", opts: ["C'est ma sœur.", 'J’ai 7 ans.', 'Bonjour.'] },
          art: [
            { word: 'pomme 🍎 (مؤنث)', ans: 'une' },
            { word: 'livre 📖 (مذكر)', ans: 'un' }
          ],
          pron: [
            { item: '👧 (Mina)', ans: 'elle' },
            { item: '👦 (Amine)', ans: 'il' }
          ],
          para: {
            words: 'école - amie - maîtresse - 7',
            html: `Bonjour, je m'appelle Amine. J'ai <input type="number" data-ans="7" style="width:75px"> ans. 
            Voici mon <select data-ans="amie"><option value="">...</option><option value="amie">amie</option><option value="école">école</option></select> Meriem, 
            et voici ma <select data-ans="maîtresse"><option value="">...</option><option value="maîtresse">maîtresse</option><option value="amie">amie</option></select> Mme Zohra. 
            J'aime mon <select data-ans="école"><option value="">...</option><option value="école">école</option><option value="maîtresse">maîtresse</option></select>.`
          }
        },
        {
          title: 'Devoir du 1er Trimestre - Français (2AP)',
          d1: { q: 'Comment tu t’appelles ?', a: 'Je m’appelle Israa.', opts: ['Je m’appelle Israa.', 'Ça va bien.', 'Bonne nuit.'] },
          d2: { q: 'Quelle couleur aimes-tu ?', a: 'J’aime le rose.', opts: ['J’aime le rose.', 'C’est papa.', 'Merci beaucoup.'] },
          art: [
            { word: 'banane 🍌 (مؤنث)', ans: 'une' },
            { word: 'stylo 🖊️ (مذكر)', ans: 'un' }
          ],
          pron: [
            { item: '👨 (Papa)', ans: 'il' },
            { item: '👩 (Maman)', ans: 'elle' }
          ],
          para: {
            words: 'cartable - rouge - crayon - 6',
            html: `Salut ! Moi c'est Lina, j'ai <input type="number" data-ans="6" style="width:75px"> ans. 
            Dans mon <select data-ans="cartable"><option value="">...</option><option value="cartable">cartable</option><option value="rouge">rouge</option></select>, 
            j'ai un <select data-ans="crayon"><option value="">...</option><option value="crayon">crayon</option><option value="cartable">cartable</option></select> 
            et une trousse <select data-ans="rouge"><option value="">...</option><option value="rouge">rouge</option><option value="crayon">crayon</option></select>.`
          }
        },
        {
          title: 'Evaluation de Français - 2ème Année (2AP)',
          d1: { q: 'Où vas-tu le matin ?', a: 'Je vais à l’école.', opts: ['Je vais à l’école.', 'C’est une orange.', 'Il est grand.'] },
          d2: { q: 'Quel âge as-tu ?', a: 'J’ai 8 ans.', opts: ['J’ai 8 ans.', 'Bonjour maman.', 'C’est un ballon.'] },
          art: [
            { word: 'gomme 🧼 (مؤنث)', ans: 'une' },
            { word: 'cahier 📒 (مذكر)', ans: 'un' }
          ],
          pron: [
            { item: '👧 (Salma)', ans: 'elle' },
            { item: '👦 (Sami)', ans: 'il' }
          ],
          para: {
            words: 'maison - frère - jardin - grand',
            html: `J'habite dans une belle <select data-ans="maison"><option value="">...</option><option value="maison">maison</option><option value="frère">frère</option></select> 
            avec mon petit <select data-ans="frère"><option value="">...</option><option value="frère">frère</option><option value="jardin">jardin</option></select> 
            et devant la porte il y a un <select data-ans="grand"><option value="">...</option><option value="grand">grand</option><option value="maison">maison</option></select> 
            <select data-ans="jardin"><option value="">...</option><option value="jardin">jardin</option><option value="frère">frère</option></select>.`
          }
        },
        {
          title: 'Composition de Français - Ma Famille (2AP)',
          d1: { q: 'Le soir, avant de dormir, je dis :', a: 'Bonne nuit.', opts: ['Bonne nuit.', 'Bonjour.', 'À demain matin.'] },
          d2: { q: 'Combien de doigts as-tu dans une main ?', a: 'Cinq (5).', opts: ['Cinq (5).', 'Deux (2).', 'Dix (10).'] },
          art: [
            { word: 'table 🪑 (مؤنث)', ans: 'une' },
            { word: 'ballon ⚽ (مذكر)', ans: 'un' }
          ],
          pron: [
            { item: '👵 (Grand-mère)', ans: 'elle' },
            { item: '👴 (Grand-père)', ans: 'il' }
          ],
          para: {
            words: 'famille - maman - papa - aime',
            html: `Voici ma <select data-ans="famille"><option value="">...</option><option value="famille">famille</option><option value="aime">aime</option></select> : 
            mon <select data-ans="papa"><option value="">...</option><option value="papa">papa</option><option value="maman">maman</option></select> Karim 
            et ma <select data-ans="maman"><option value="">...</option><option value="maman">maman</option><option value="papa">papa</option></select> Nadia. 
            J'<select data-ans="aime"><option value="">...</option><option value="aime">aime</option><option value="famille">famille</option></select> beaucoup mes parents.`
          }
        }
      ];

      let idx;
      do { idx = rand(0, models.length - 1); } while (idx === lastFrIdx);
      lastFrIdx = idx;
      const m = models[idx];

      return {
        title: m.title,
        ltr: true,
        html: `
          <div class="exercise">
            <div class="ex-badge">Activité 1 : Choisis la bonne réponse (Dialogue)</div>
            <div class="row-item">• A: ${m.d1.q} ➔ B: 
              <select data-ans="${m.d1.a}"><option value="">...</option>${shuffle(m.d1.opts).map(o => `<option value="${o}">${o}</option>`).join('')}</select>
            </div>
            <div class="row-item">• A: ${m.d2.q} ➔ B: 
              <select data-ans="${m.d2.a}"><option value="">...</option>${shuffle(m.d2.opts).map(o => `<option value="${o}">${o}</option>`).join('')}</select>
            </div>
          </div>

          <div class="exercise">
            <div class="ex-badge">Activité 2 : Complète avec "un" ou "une"</div>
            ${m.art.map(a => `<div class="row-item">• <select data-ans="${a.ans}"><option value="">...</option><option value="un">un</option><option value="une">une</option></select> ${a.word}</div>`).join('')}
          </div>

          <div class="exercise">
            <div class="ex-badge">Activité 3 : Choisis le bon pronom (il / elle)</div>
            ${m.pron.map(p => `<div class="row-item">• ${p.item} ➔ <select data-ans="${p.ans}"><option value="">...</option><option value="il">il</option><option value="elle">elle</option></select></div>`).join('')}
          </div>

          <div class="exercise">
            <div class="ex-badge">Activité 4 : Complète le paragraphe (${m.para.words})</div>
            <div class="row-item" style="line-height:2.2;">${m.para.html}</div>
          </div>
        `
      };
    };
  })(),

  // ================= 5. التربية العلمية =================
  // ================= 5. التربية العلمية والتكنولوجية (4 نماذج متجددة × 6 أسئلة) =================
  science: (() => {
    let lastSciIdx = -1;
    return () => {
      const models = [
        {
          title: 'اختبار الفصل الأول في التربية العلمية والتكنولوجية (نموذج 1)',
          ex1: [
            { q: '1) عِنْدَ التَّنَفُّسِ يَرْتَفِعُ الصَّدْرُ وَيَنْخَفِضُ.', a: 'صحيح' },
            { q: '2) الغِذَاءُ الصِّحِّيُّ هُوَ تَنَاوُلُ الحَلْوَيَاتِ فَقَطْ.', a: 'خطأ' },
            { q: '3) يَنْمُو جِسْمُ الإِنْسَانِ كُلَّمَا تَقَدَّمَ فِي السِّنِّ.', a: 'صحيح' }
          ],
          ex2: [
            { f: '4) المَشْرُوبَاتُ الغَازِيَّةُ:', a: 'غير صحي' },
            { f: '5) الخُضَرُ وَالفَوَاكِهُ الطَّازَجَةُ:', a: 'صحي' }
          ],
          ex3: '6) أَثْنَاءَ الشَّهِيقِ يَدْخُلُ الهَوَاءُ إِلَى جِسْمِي فَـ <select data-ans="يَرْتَفِعُ"><option value="">...</option><option value="يَرْتَفِعُ">يَرْتَفِعُ</option><option value="يَنْخَفِضُ">يَنْخَفِضُ</option></select> صَدْرِي.'
        },
        {
          title: 'اختبار الفصل الأول في التربية العلمية والتكنولوجية (نموذج 2)',
          ex1: [
            { q: '1) النَّبَاتُ الأَخْضَرُ كَائِنٌ حَيٌّ يَحْتَاجُ إِلَى المَاءِ لِيَنْمُوَ.', a: 'صحيح' },
            { q: '2) أَسْهَرُ إِلَى سَاعَةٍ مُتَأَخِّرَةٍ مِنَ اللَّيْلِ لِأُحَافِظَ عَلَى صِحَّتِي.', a: 'خطأ' },
            { q: '3) تَتَسَارَعُ دَقَّاتُ قَلْبِي عِنْدَمَا أَجْرِي أَوْ أَلْعَبُ.', a: 'صحيح' }
          ],
          ex2: [
            { f: '4) رَقَائِقُ البَطَاطَا وَالشِّيبْس:', a: 'غير صحي' },
            { f: '5) اللَّحْمُ وَالحَلِيبُ وَالمَاءُ:', a: 'صحي' }
          ],
          ex3: '6) عِنْدَمَا أَنْمُو يَزْدَادُ طُولِي وَ <select data-ans="وَزْنِي"><option value="">...</option><option value="وَزْنِي">وَزْنِي</option><option value="لِسَانِي">لِسَانِي</option></select>.'
        },
        {
          title: 'اختبار الفصل الأول في التربية العلمية والتكنولوجية (نموذج 3)',
          ex1: [
            { q: '1) إِذَا لَمْ نَسْقِ النَّبَاتَ الأَخْضَرَ فَإِنَّهُ يَذْبُلُ وَيَمُوتُ.', a: 'صحيح' },
            { q: '2) الهَوَاءُ النَّقِيُّ مُفِيدٌ لِصِحَّةِ الإِنْسَانِ.', a: 'صحيح' },
            { q: '3) أَتَنَاوَلُ الطَّعَامَ دُونَ أَنْ أَغْسِلَ يَدَيَّ.', a: 'خطأ' }
          ],
          ex2: [
            { f: '4) السُّكَّرِيَّاتُ وَالمُثَلَّجَاتُ بِكَثْرَةٍ:', a: 'غير صحي' },
            { f: '5) السَّمَكُ وَالبَيْضُ وَالعَسَلُ:', a: 'صحي' }
          ],
          ex3: '6) عِنْدَ الزَّفِيرِ يَخْرُجُ الهَوَاءُ مِنْ جِسْمِي فَـ <select data-ans="يَنْخَفِضُ"><option value="">...</option><option value="يَرْتَفِعُ">يَرْتَفِعُ</option><option value="يَنْخَفِضُ">يَنْخَفِضُ</option></select> صَدْرِي.'
        },
        {
          title: 'اختبار الفصل الأول في التربية العلمية والتكنولوجية (نموذج 4)',
          ex1: [
            { q: '1) يَمْتَصُّ النَّبَاتُ الأَخْضَرُ المَاءَ بِوَاسِطَةِ جُذُورِهِ.', a: 'صحيح' },
            { q: '2) المَاءُ الصَّالِحُ لِلشُّرْبِ لَهُ لَوْنٌ وَرَائِحَةٌ كَرِيهَةٌ.', a: 'خطأ' },
            { q: '3) مُمَارَسَةُ الرِّيَاضَةِ تُقَوِّي الجِسْمَ وَتُنَشِّطُهُ.', a: 'صحيح' }
          ],
          ex2: [
            { f: '4) الفَوَاكِهُ المَوْسِمِيَّةُ:', a: 'صحي' },
            { f: '5) المَأْكُولَاتُ المَكْشُوفَةُ فِي الشَّارِعِ:', a: 'غير صحي' }
          ],
          ex3: '6) تَتَعَاقَبُ أَيَّامُ الأُسْبُوعِ بِانْتِظَامٍ، وَعَدَدُهَا هُوَ: <select data-ans="سَبْعَةُ أَيَّامٍ"><option value="">...</option><option value="سَبْعَةُ أَيَّامٍ">سَبْعَةُ أَيَّامٍ</option><option value="خَمْسَةُ أَيَّامٍ">خَمْسَةُ أَيَّامٍ</option></select>.'
        }
      ];

      let idx;
      do { idx = rand(0, models.length - 1); } while (idx === lastSciIdx);
      lastSciIdx = idx;
      const m = models[idx];

      return {
        title: m.title,
        html: `
          <div class="exercise">
            <div class="ex-badge">التمرين الأول (4 ن): أَضَعُ (صحيح) أَوْ (خطأ) أَمَامَ كُلِّ عِبَارَةٍ</div>
            ${m.ex1.map(x => `<div class="row-item">• ${x.q} (<select data-ans="${x.a}"><option value="">...</option><option value="صحيح">صحيح</option><option value="خطأ">خطأ</option></select>)</div>`).join('')}
          </div>

          <div class="exercise">
            <div class="ex-badge">التمرين الثاني (4 ن): أُصَنِّفُ كُلَّ غِذَاءٍ (غِذَاءٌ صِحِّيٌّ / غِذَاءٌ غَيْرُ صِحِّيٍّ)</div>
            ${m.ex2.map(x => `<div class="row-item">• ${x.f} ➔ <select data-ans="${x.a}"><option value="">-- صَنِّفْ --</option><option value="صحي">غِذَاءٌ صِحِّيٌّ</option><option value="غير صحي">غِذَاءٌ غَيْرُ صِحِّيٍّ</option></select></div>`).join('')}
          </div>

          <div class="exercise">
            <div class="ex-badge">التمرين الثالث (2 ن): أُكْمِلُ الفَرَاغَ بِمَا يُنَاسِبُ</div>
            <div class="row-item">• ${m.ex3}</div>
          </div>
        `
      };
    };
  })(),

  // ================= 6. التربية المدنية =================
  civic: () => {
    const tf = shuffle([
      { q: 'أَتْرُكُ الحَنَفِيَّةَ مَفْتُوحَةً.', a: 'خطأ' },
      { q: 'عِنْدَمَا أُتْقِنُ عَمَلِي أَكُونُ تِلْمِيذاً مُجْتَهِداً.', a: 'صحيح' },
      { q: 'الشَّخْصُ النَّظِيفُ لَا يُحِبُّهُ النَّاسُ.', a: 'خطأ' },
      { q: 'لَا أَصِلُ إِلَى المَدْرَسَةِ مُتَأَخِّراً.', a: 'صحيح' }
    ]).slice(0, 3);

    const acts = shuffle([
      { q: 'التَّحِيَّةُ وَالتَّعَاوُنُ', a: 'يحبها الجار' },
      { q: 'الصُّرَاخُ وَالكَذِبُ', a: 'تؤذي الجار' },
      { q: 'رَمْيُ الأَوْسَاخِ وَالسَّبُّ', a: 'تؤذي الجار' },
      { q: 'المَحَبَّةُ وَالطَّاعَةُ', a: 'يحبها الجار' }
    ]).slice(0, 3);

    return {
      title: 'التقويم الفصلي الأول في التربية المدنية',
      html: `
        <div class="exercise">
          <div class="ex-badge">التمرين الأول (3 ن): أضع (صحيح) أو (خطأ) أمام كل عبارة</div>
          ${tf.map(x=>`<div class="row-item">• ${x.q} (<select data-ans="${x.a}"><option value="">...</option><option value="صحيح">صحيح</option><option value="خطأ">خطأ</option></select>)</div>`).join('')}
        </div>

        <div class="exercise">
          <div class="ex-badge">التمرين الثاني (4 ن): أملأ الفراغ بما يناسبه (أُتْقِنُ - الحَيَوَانِ - النَّبَاتِ - وِقَايَةٌ)</div>
          <div class="row-item">• المَاءُ ضَرُورِيٌّ لِلْإِنْسَانِ وَ <select data-ans="الحَيَوَانِ"><option value="">...</option><option value="الحَيَوَانِ">الحَيَوَانِ</option><option value="الحَجَرِ">الحَجَرِ</option></select> وَ <select data-ans="النَّبَاتِ"><option value="">...</option><option value="النَّبَاتِ">النَّبَاتِ</option><option value="الحَدِيدِ">الحَدِيدِ</option></select>.</div>
          <div class="row-item">• أَنَا تِلْمِيذٌ مُنْضَبِطٌ <select data-ans="أُتْقِنُ"><option value="">...</option><option value="أُتْقِنُ">أُتْقِنُ</option><option value="أُهْمِلُ">أُهْمِلُ</option></select> عَمَلِي وَأُحِبُّهُ.</div>
          <div class="row-item">• النَّظَافَةُ <select data-ans="وِقَايَةٌ"><option value="">...</option><option value="وِقَايَةٌ">وِقَايَةٌ</option><option value="مَرَضٌ">مَرَضٌ</option></select> مِنَ الأَمْرَاضِ.</div>
        </div>

        <div class="exercise">
          <div class="ex-badge">التمرين الثالث (3 ن): أصنف التصرفات التالية</div>
          ${acts.map(x=>`<div class="row-item">• ${x.q} ➔ <select data-ans="${x.a}"><option value="">-- صنّف --</option><option value="يحبها الجار">تصرفات يحبها الجار</option><option value="تؤذي الجار">تصرفات تؤذي الجار</option></select></div>`).join('')}
        </div>
      `
    };
  },

  // ================= 7. التربية الإسلامية =================
   // ================= 7. التربية الإسلامية (4 نماذج متجددة × 6 أسئلة) =================
  islamic: (() => {
    let lastIslIdx = -1;
    return () => {
      const models = [
        {
          title: 'اختبار الفصل الأول في التربية الإسلامية (نموذج 1)',
          ex1: [
            { q: '1) أَرْمِي الأَوْسَاخَ دَاخِلَ الحَاوِيَةِ المُخَصَّصَةِ لَهَا.', a: 'صحيح' },
            { q: '2) أَزُورُ أَقَارِبِي وَأُشَارِكُهُمْ أَفْرَاحَهُمْ.', a: 'صحيح' },
            { q: '3) أَرْفَعُ صَوْتِي عِنْدَ التَّحَدُّثِ مَعَ وَالِدَيَّ.', a: 'خطأ' }
          ],
          ex2: {
            title: 'التمرين الثاني: أَكْمِلِ الآيَاتِ الكَرِيمَةَ مِنْ سُورَةِ النَّاسِ',
            q4: '4) "قُلْ أَعُوذُ بِرَبِّ <select data-ans="النَّاسِ"><option value="">...</option><option value="النَّاسِ">النَّاسِ</option><option value="الفَلَقِ">الفَلَقِ</option></select> ، مَلِكِ <select data-ans="النَّاسِ"><option value="">...</option><option value="النَّاسِ">النَّاسِ</option><option value="العَالَمِينَ">العَالَمِينَ</option></select>"'
          },
          ex3: {
            title: 'التمرين الثالث: أَخْتَارُ الإِجَابَةَ الصَّحِيحَةَ',
            q5: '5) أَوَّلُ صَلَاةٍ يُصَلِّيهَا المُسْلِمُ فِي اليَوْمِ هِيَ صَلَاةُ: <select data-ans="الصُّبْحِ"><option value="">...</option><option value="الصُّبْحِ">الصُّبْحِ</option><option value="العَصْرِ">العَصْرِ</option><option value="المَغْرِبِ">المَغْرِبِ</option></select>'
          }
        },
        {
          title: 'اختبار الفصل الأول في التربية الإسلامية (نموذج 2)',
          ex1: [
            { q: '1) زِيَارَةُ الأَقَارِبِ تَنْشُرُ المَحَبَّةَ وَالتَّرَاحُمَ.', a: 'صحيح' },
            { q: '2) أَتَوَضَّأُ بِمَاءٍ نَجِسٍ قَبْلَ الصَّلَاةِ.', a: 'خطأ' },
            { q: '3) المُسْلِمُ الصَّادِقُ يُحِبُّهُ اللهُ وَالنَّاسُ.', a: 'صحيح' }
          ],
          ex2: {
            title: 'التمرين الثاني: أَكْمِلِ الآيَاتِ الكَرِيمَةَ مِنْ سُورَةِ الفَلَقِ',
            q4: '4) "قُلْ أَعُوذُ بِرَبِّ <select data-ans="الفَلَقِ"><option value="">...</option><option value="الفَلَقِ">الفَلَقِ</option><option value="النَّاسِ">النَّاسِ</option></select> ، مِنْ شَرِّ مَا <select data-ans="خَلَقَ"><option value="">...</option><option value="خَلَقَ">خَلَقَ</option><option value="وَقَبَ">وَقَبَ</option></select>"'
          },
          ex3: {
            title: 'التمرين الثالث: أَخْتَارُ الإِجَابَةَ الصَّحِيحَةَ',
            q5: '5) عَدَدُ الصَّلَوَاتِ المَفْرُوضَةِ فِي اليَوْمِ وَاللَّيْلَةِ هُوَ: <select data-ans="خَمْسُ صَلَوَاتٍ"><option value="">...</option><option value="خَمْسُ صَلَوَاتٍ">خَمْسُ صَلَوَاتٍ</option><option value="ثَلَاثُ صَلَوَاتٍ">ثَلَاثُ صَلَوَاتٍ</option><option value="سَبْعُ صَلَوَاتٍ">سَبْعُ صَلَوَاتٍ</option></select>'
          }
        },
        {
          title: 'اختبار الفصل الأول في التربية الإسلامية (نموذج 3)',
          ex1: [
            { q: '1) أَقُولُ (بِسْمِ اللهِ) عِنْدَمَا أَبْدَأُ الأَكْلَ.', a: 'صحيح' },
            { q: '2) أُؤْذِي جِيرَانِي بِالصُّرَاخِ وَاللَّعِبِ أَمَامَ بَابِهِمْ.', a: 'خطأ' },
            { q: '3) طَلَبُ العِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ وَمُسْلِمَةٍ.', a: 'صحيح' }
          ],
          ex2: {
            title: 'التمرين الثاني: أَكْمِلْ سُورَةَ المَسَدِ',
            q4: '4) "تَبَّتْ يَدَا أَبِي <select data-ans="لَهَبٍ"><option value="">...</option><option value="لَهَبٍ">لَهَبٍ</option><option value="جَهْلٍ">جَهْلٍ</option></select> وَتَبَّ ، مَا أَغْنَى عَنْهُ <select data-ans="مَالُهُ"><option value="">...</option><option value="مَالُهُ">مَالُهُ</option><option value="بَيْتُهُ">بَيْتُهُ</option></select> وَمَا كَسَبَ"'
          },
          ex3: {
            title: 'التمرين الثالث: أَخْتَارُ الإِجَابَةَ الصَّحِيحَةَ',
            q5: '5) سُورَةُ المَسَدِ هِيَ سُورَةٌ: <select data-ans="مَكِّيَّةٌ"><option value="">...</option><option value="مَكِّيَّةٌ">مَكِّيَّةٌ</option><option value="مَدَنِيَّةٌ">مَدَنِيَّةٌ</option></select>'
          }
        },
        {
          title: 'اختبار الفصل الأول في التربية الإسلامية (نموذج 4)',
          ex1: [
            { q: '1) أُحَافِظُ عَلَى نَظَافَةِ جِسْمِي وَثِيَابِي وَمَدْرَسَتِي.', a: 'صحيح' },
            { q: '2) صَلَاةُ المَغْرِبِ تَكُونُ فِي وَقْتِ الظَّهِيرَةِ.', a: 'خطأ' },
            { q: '3) أَشْكُرُ اللهَ عَلَى نِعَمِهِ الكَثِيرَةِ.', a: 'صحيح' }
          ],
          ex2: {
            title: 'التمرين الثاني: أَكْمِلِ الحَدِيثَ الشَّرِيفَ',
            q4: '4) قَالَ رَسُولُ اللهِ ﷺ: "النَّظَافَةُ مِنَ <select data-ans="الإِيمَانِ"><option value="">...</option><option value="الإِيمَانِ">الإِيمَانِ</option><option value="الإِحْسَانِ">الإِحْسَانِ</option></select> ، وَالوَسَخُ مِنَ <select data-ans="الشَّيْطَانِ"><option value="">...</option><option value="الشَّيْطَانِ">الشَّيْطَانِ</option><option value="الإِنْسَانِ">الإِنْسَانِ</option></select>"'
          },
          ex3: {
            title: 'التمرين الثالث: أَخْتَارُ الإِجَابَةَ الصَّحِيحَةَ',
            q5: '5) آخِرُ صَلَاةٍ يُصَلِّيهَا المُسْلِمُ فِي اللَّيْلِ هِيَ صَلَاةُ: <select data-ans="العِشَاءِ"><option value="">...</option><option value="العِشَاءِ">العِشَاءِ</option><option value="الفَجْرِ">الفَجْرِ</option><option value="الظُّهْرِ">الظُّهْرِ</option></select>'
          }
        }
      ];

      let idx;
      do { idx = rand(0, models.length - 1); } while (idx === lastIslIdx);
      lastIslIdx = idx;
      const m = models[idx];

      return {
        title: m.title,
        html: `
          <div class="exercise">
            <div class="ex-badge">التمرين الأول (4 ن): أَضَعُ (صحيح) أَوْ (خطأ) أَمَامَ كُلِّ عِبَارَةٍ</div>
            ${m.ex1.map(item => `
              <div class="row-item">• ${item.q} (<select data-ans="${item.a}"><option value="">...</option><option value="صحيح">صحيح</option><option value="خطأ">خطأ</option></select>)</div>
            `).join('')}
          </div>

          <div class="exercise">
            <div class="ex-badge">${m.ex2.title} (4 ن)</div>
            <div class="row-item">• ${m.ex2.q4}</div>
          </div>

          <div class="exercise">
            <div class="ex-badge">${m.ex3.title} (2 ن)</div>
            <div class="row-item">• ${m.ex3.q5}</div>
          </div>
        `
      };
    };
  })()
}; // <-- إغلاق قائمة المواد examTemplates

function generateExam(subj) {
  currentSubj = subj;
  const exam = examTemplates[subj]();
  const paper = document.getElementById('exam-screen');
  const header = document.getElementById('paper-header');

  document.getElementById('home-screen').style.display = 'none';
  document.getElementById('games-screen').style.display = 'none';
  paper.style.display = 'block';

  if (exam.ltr) {
    paper.classList.add('ltr-paper');
    header.innerHTML = `
      <div class="official-top"><span>Level: 2nd Year Primary (2AP)</span><span>School Year: 2026 / 2027</span></div>
      <div class="official-title">${exam.title}</div>
      <div class="official-meta"><span>Full Name: Israa</span><span>Mark: <strong id="grade-display">..... / 10</strong></span></div>
    `;
  } else {
    paper.classList.remove('ltr-paper');
    header.innerHTML = `
      <div class="official-top"><span>المستوى: السنة الثانية ابتدائي (2AP)</span><span>السنة الدراسية: 2026 / 2027</span></div>
      <div class="official-title">${exam.title}</div>
      <div class="official-meta"><span>الاسم واللقب: إسراء</span><span>العلامة: <strong id="grade-display">..... / 10</strong></span></div>
    `;
  }

  document.getElementById('exam-body').innerHTML = exam.html;
  document.getElementById('result-banner').style.display = 'none';
}

// دالة لتنظيف النص العربي من التشكيل وتوحيد الحروف المتشابهة عند الأطفال
function normalizeArabic(str) {
  return str
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ذ/g, 'د')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function gradeExam() {
  const fields = document.querySelectorAll('#exam-body input, #exam-body select');
  let correctCount = 0;

  fields.forEach(field => {
    const userVal = normalizeArabic(field.value);
    const rightVal = normalizeArabic(field.getAttribute('data-ans'));
    const displayRight = field.getAttribute('data-ans').trim();

    field.classList.remove('correct-input', 'wrong-input');

    if (field.nextSibling && field.nextSibling.className === 'correction-hint') {
      field.nextSibling.remove();
    }

    if (userVal === rightVal && userVal !== '') {
      field.classList.add('correct-input');
      correctCount++;
    } else {
      field.classList.add('wrong-input');
      const hint = document.createElement('span');
      hint.className = 'correction-hint';
      hint.innerText = `(${displayRight})`;
      field.parentNode.insertBefore(hint, field.nextSibling);
    }
  });

  const grade = Math.round((correctCount / fields.length) * 10 * 10) / 10;
  document.getElementById('grade-display').innerText = `${grade} / 10`;

  const banner = document.getElementById('result-banner');
  banner.style.display = 'block';
  if (grade >= 8) {
    banner.style.background = '#dcfce7'; banner.style.color = '#14532d';
    banner.innerText = `🌟 ممتاز يا إسراء! علامتكِ: ${grade} / 10`;
  } else if (grade >= 5) {
    banner.style.background = '#fef3c7'; banner.style.color = '#78350f';
    banner.innerText = `👍 جيد! علامتكِ: ${grade} / 10 (راجعي التصحيح بالأخضر)`;
  } else {
    banner.style.background = '#fee2e2'; banner.style.color = '#7f1d1d';
    banner.innerText = `💪 حاولي مجدداً! علامتكِ: ${grade} / 10`;
  }
}

function goHome() {
  document.getElementById('exam-screen').style.display = 'none';
  document.getElementById('games-screen').style.display = 'none';
  document.getElementById('home-screen').style.display = 'block';
}


// ================= ركن الاستراحة والألعاب =================
let activeGame = 'senses';

function openGames() {
  document.getElementById('home-screen').style.display = 'none';
  document.getElementById('exam-screen').style.display = 'none';
  document.getElementById('games-screen').style.display = 'block';
  loadGame('senses', document.querySelector('.tab-btn'));
}

function reloadCurrentGame() {
  const activeBtn = document.querySelector('.tab-btn.active');
  loadGame(activeGame, activeBtn);
}

function toggleSenseCell(cell) {
  if (cell.innerText === '') cell.innerText = '✅';
  else if (cell.innerText === '✅') cell.innerText = '❌';
  else cell.innerText = '';
}

function loadGame(type, btn) {
  activeGame = type;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const area = document.getElementById('game-area');
  const fb = document.getElementById('game-feedback');
  fb.style.display = 'none';
  // 1. لعبة جدول الحواس الخمس
  if (type === 'senses') {
    const items = [
      { icon: '🔔 جرس', ans: ['✅', '❌', '✅', '❌', '✅'] },
      { icon: '🍉 بطيخ', ans: ['✅', '✅', '❌', '✅', '✅'] },
      { icon: '🍦 مثلجات', ans: ['✅', '✅', '❌', '✅', '✅'] },
      { icon: '📣 صافرة', ans: ['✅', '❌', '✅', '❌', '✅'] },
      { icon: '🍓 فراولة', ans: ['✅', '✅', '❌', '✅', '✅'] },
      { icon: '🎸 غيتار', ans: ['✅', '❌', '✅', '❌', '✅'] }
    ];
    area.innerHTML = `
      <p style="font-weight:bold; text-align:center;">اضغطي على المربع لوضع (✅) أو (❌) حسب الحاسة المناسبة:</p>
      <table class="senses-table">
        <tr><th>العنصر</th><th>👁️</th><th>👅</th><th>👂</th><th>👃</th><th>✋</th></tr>
        <tr style="background:#f0fdf4;"><td>🍫 شوكولاتة (مثال)</td><td>✅</td><td>✅</td><td>❌</td><td>✅</td><td>✅</td></tr>
        ${items.map(it => `
          <tr>
            <td style="font-size:1.1rem; font-weight:bold;">${it.icon}</td>
            ${it.ans.map(a => `<td class="sense-cell" data-ans="${a}" onclick="toggleSenseCell(this)"></td>`).join('')}
          </tr>
        `).join('')}
      </table>
    `;
  }

   // 7. لعبة المتاهة (إيصال التلميذة إلى المدرسة)
  else if (type === 'maze') {
    window.mazeRows = [
      "0010000",
      "1010110",
      "0000100",
      "0111101",
      "0000001",
      "1110111",
      "0000002"
    ];
    window.playerPos = { r: 0, c: 0 };
    renderMaze();
  }

  // 9. لعبة الأبواب السحرية برسومات كرتونية للحيوانات
  else if (type === 'doors') {
    const cartoonAnimals = [
      {
        label: 'قطة لطيفة',
        svg: `<svg width="95" height="95" viewBox="0 0 100 100">
                <polygon points="22,42 18,12 45,28" fill="#fb923c" stroke="#1e293b" stroke-width="3"/>
                <polygon points="78,42 82,12 55,28" fill="#fb923c" stroke="#1e293b" stroke-width="3"/>
                <circle cx="50" cy="56" r="32" fill="#fdba74" stroke="#1e293b" stroke-width="3"/>
                <circle cx="38" cy="50" r="5" fill="#1e293b"/><circle cx="62" cy="50" r="5" fill="#1e293b"/>
                <circle cx="39" cy="48" r="2" fill="white"/><circle cx="63" cy="48" r="2" fill="white"/>
                <polygon points="45,60 55,60 50,66" fill="#ec4899"/>
                <path d="M40 68 Q50 76 60 68" fill="none" stroke="#1e293b" stroke-width="2.5"/>
                <line x1="15" y1="58" x2="32" y2="60" stroke="#1e293b" stroke-width="2"/>
                <line x1="68" y1="60" x2="85" y2="58" stroke="#1e293b" stroke-width="2"/>
              </svg>`
      },
      {
        label: 'خروف أبيض',
        svg: `<svg width="95" height="95" viewBox="0 0 100 100">
                <circle cx="32" cy="34" r="14" fill="#f8fafc" stroke="#1e293b" stroke-width="2.5"/>
                <circle cx="50" cy="28" r="16" fill="#f8fafc" stroke="#1e293b" stroke-width="2.5"/>
                <circle cx="68" cy="34" r="14" fill="#f8fafc" stroke="#1e293b" stroke-width="2.5"/>
                <ellipse cx="22" cy="52" rx="10" ry="6" fill="#fed7aa" stroke="#1e293b" stroke-width="2.5"/>
                <ellipse cx="78" cy="52" rx="10" ry="6" fill="#fed7aa" stroke="#1e293b" stroke-width="2.5"/>
                <ellipse cx="50" cy="58" rx="24" ry="26" fill="#fed7aa" stroke="#1e293b" stroke-width="3"/>
                <circle cx="41" cy="52" r="4.5" fill="#1e293b"/><circle cx="59" cy="52" r="4.5" fill="#1e293b"/>
                <path d="M43 68 Q50 75 57 68" fill="none" stroke="#1e293b" stroke-width="2.5"/>
              </svg>`
      },
      {
        label: 'كلب وفيّ',
        svg: `<svg width="95" height="95" viewBox="0 0 100 100">
                <ellipse cx="22" cy="58" rx="11" ry="22" fill="#92400e" stroke="#1e293b" stroke-width="3"/>
                <ellipse cx="78" cy="58" rx="11" ry="22" fill="#92400e" stroke="#1e293b" stroke-width="3"/>
                <circle cx="50" cy="54" r="30" fill="#fde68a" stroke="#1e293b" stroke-width="3"/>
                <circle cx="39" cy="48" r="5" fill="#1e293b"/><circle cx="61" cy="48" r="5" fill="#1e293b"/>
                <ellipse cx="50" cy="60" rx="7" ry="5" fill="#1e293b"/>
                <path d="M45 68 Q50 82 55 68" fill="#f43f5e" stroke="#1e293b" stroke-width="2"/>
              </svg>`
      },
      {
        label: 'بقرة حلوب',
        svg: `<svg width="95" height="95" viewBox="0 0 100 100">
                <path d="M30 28 Q24 14 36 22" fill="#facc15" stroke="#1e293b" stroke-width="2.5"/>
                <path d="M70 28 Q76 14 64 22" fill="#facc15" stroke="#1e293b" stroke-width="2.5"/>
                <rect x="24" y="26" width="52" height="56" rx="22" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>
                <circle cx="36" cy="38" r="9" fill="#1e293b"/>
                <circle cx="39" cy="48" r="4.5" fill="#1e293b"/><circle cx="61" cy="48" r="4.5" fill="#1e293b"/>
                <ellipse cx="50" cy="68" rx="20" ry="13" fill="#fbcfe8" stroke="#1e293b" stroke-width="2.5"/>
                <circle cx="43" cy="68" r="2.5" fill="#831843"/><circle cx="57" cy="68" r="2.5" fill="#831843"/>
              </svg>`
      },
      {
        label: 'دجاجة نشيطة',
        svg: `<svg width="95" height="95" viewBox="0 0 100 100">
                <path d="M38 26 Q42 10 50 22 Q58 10 62 26" fill="#ef4444" stroke="#1e293b" stroke-width="2.5"/>
                <circle cx="50" cy="56" r="30" fill="#fef08a" stroke="#1e293b" stroke-width="3"/>
                <circle cx="39" cy="50" r="4.5" fill="#1e293b"/><circle cx="61" cy="50" r="4.5" fill="#1e293b"/>
                <polygon points="43,58 57,58 50,70" fill="#f97316" stroke="#1e293b" stroke-width="2.5"/>
                <ellipse cx="50" cy="76" rx="6" ry="7" fill="#ef4444" stroke="#1e293b" stroke-width="2"/>
              </svg>`
      },
      {
        label: 'بطة صفراء',
        svg: `<svg width="95" height="95" viewBox="0 0 100 100">
                <circle cx="50" cy="54" r="30" fill="#facc15" stroke="#1e293b" stroke-width="3"/>
                <circle cx="39" cy="46" r="4.5" fill="#1e293b"/><circle cx="61" cy="46" r="4.5" fill="#1e293b"/>
                <ellipse cx="50" cy="62" rx="18" ry="9" fill="#f97316" stroke="#1e293b" stroke-width="2.5"/>
                <path d="M38 62 Q50 67 62 62" fill="none" stroke="#1e293b" stroke-width="2"/>
              </svg>`
      }
    ];

    const redDoorSVG = `
      <svg width="100%" height="100%" viewBox="0 0 140 200" preserveAspectRatio="none">
        <rect width="140" height="200" fill="#dc2626" stroke="#7f1d1d" stroke-width="6"/>
        <path d="M35 65 A35 35 0 0 1 105 65 Z" fill="#7dd3fc" stroke="#991b1b" stroke-width="4"/>
        <line x1="70" y1="30" x2="70" y2="65" stroke="#991b1b" stroke-width="4"/>
        <polygon points="70,82 75,95 89,95 78,103 82,116 70,108 58,116 62,103 51,95 65,95" fill="#facc15" stroke="#991b1b" stroke-width="2"/>
        <circle cx="24" cy="105" r="8" fill="#facc15" stroke="#854d0e" stroke-width="2"/>
        <rect x="30" y="130" width="80" height="50" rx="8" fill="none" stroke="#991b1b" stroke-width="4"/>
      </svg>`;

    const woodDoorSVG = `
      <svg width="100%" height="100%" viewBox="0 0 140 200" preserveAspectRatio="none">
        <rect width="140" height="200" fill="#38bdf8"/>
        <path d="M15 200 L15 70 A55 55 0 0 1 125 70 L125 200 Z" fill="#b45309" stroke="#0f172a" stroke-width="5"/>
        <line x1="52" y1="22" x2="52" y2="200" stroke="#78350f" stroke-width="3"/>
        <line x1="88" y1="22" x2="88" y2="200" stroke="#78350f" stroke-width="3"/>
        <rect x="15" y="75" width="110" height="14" fill="#92400e" stroke="#0f172a" stroke-width="3"/>
        <rect x="15" y="145" width="110" height="14" fill="#92400e" stroke="#0f172a" stroke-width="3"/>
        <rect x="28" y="102" width="8" height="32" rx="3" fill="#facc15" stroke="#0f172a" stroke-width="2"/>
      </svg>`;

    area.innerHTML = `
      <p style="font-weight:bold; text-align:center; font-size:1.35rem;">🚪 انقري على الباب لتسمعي نغمة الفهد الوردي وزينة ونحول:</p>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(155px, 1fr)); gap:18px; margin-top:15px;">
        ${cartoonAnimals.map((an, i) => `
          <div onclick="openAnimalDoor(this, ${i})" style="position:relative; height:210px; border-radius:22px; background:#fef9c3; border:4px solid #831843; overflow:hidden; cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center; box-shadow:0 8px 16px rgba(0,0,0,0.18);">
            <div class="door-cover" style="position:absolute; inset:0; transition:transform 0.6s ease-in-out; transform-origin:left center; z-index:2;">
              ${i % 2 === 0 ? redDoorSVG : woodDoorSVG}
            </div>
            <div style="text-align:center; padding:8px;">
              ${an.svg}
              <div style="font-size:1.35rem; font-weight:900; color:#831843; margin-top:4px;">${an.label}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // 8. لعبة الحيوانات الستة (حيوانات أليفة / حيوانات الغابة بالتبادل بدون كتابة زائدة)
  else if (type === 'guess') {
    window.animalGroup = (window.animalGroup === 1) ? 2 : 1;

    const group1 = [
      { img: '🐱', name: 'قِطَّةٌ', opts: ['قِطَّةٌ', 'دَجَاجَةٌ', 'بَقَرَةٌ'] },
      { img: '🐔', name: 'دَجَاجَةٌ', opts: ['دَجَاجَةٌ', 'خَرُوفٌ', 'كَلْبٌ'] },
      { img: '🐄', name: 'بَقَرَةٌ', opts: ['بَقَرَةٌ', 'حِصَانٌ', 'قِطَّةٌ'] },
      { img: '🐑', name: 'خَرُوفٌ', opts: ['خَرُوفٌ', 'كَلْبٌ', 'دَجَاجَةٌ'] },
      { img: '🐶', name: 'كَلْبٌ', opts: ['كَلْبٌ', 'بَقَرَةٌ', 'حِصَانٌ'] },
      { img: '🐴', name: 'حِصَانٌ', opts: ['حِصَانٌ', 'خَرُوفٌ', 'قِطَّةٌ'] }
    ];

    const group2 = [
      { img: '🦒', name: 'زَرَافَةٌ', opts: ['زَرَافَةٌ', 'قِرْدٌ', 'فِيلٌ'] },
      { img: '🦁', name: 'أَسَدٌ', opts: ['أَسَدٌ', 'نَمِرٌ', 'قِرْدٌ'] },
      { img: '🐒', name: 'قِرْدٌ', opts: ['قِرْدٌ', 'فِيلٌ', 'زَرَافَةٌ'] },
      { img: '🐘', name: 'فِيلٌ', opts: ['فِيلٌ', 'أَسَدٌ', 'نَمِرٌ'] },
      { img: '🐯', name: 'نَمِرٌ', opts: ['نَمِرٌ', 'زَرَافَةٌ', 'قِرْدٌ'] },
      { img: '🐆', name: 'فَهْدٌ', opts: ['فَهْدٌ', 'فِيلٌ', 'أَسَدٌ'] }
    ];

    const list = window.animalGroup === 1 ? group1 : group2;

    area.innerHTML = `
      <p style="font-weight:bold; text-align:center; font-size:1.35rem;">🐾 اِخْتَارِي اسْمَ كُلِّ حَيَوَانٍ:</p>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(175px, 1fr)); gap:15px; margin-top:12px;">
        ${list.map(a => `
          <div class="animal-card">
            <div style="font-size:4.5rem; line-height:1.2;">${a.img}</div>
            <select data-ans="${a.name}" style="width:100%; margin-top:8px;">
              <option value="">-- ما اسمه؟ --</option>
              ${shuffle(a.opts).map(o => `<option value="${o}">${o}</option>`).join('')}
            </select>
          </div>
        `).join('')}
      </div>
    `;
  }

  // 9. لعبة الأبواب السحرية المرسومة بأصوات الحيوانات وكلمتين فقط
  else if (type === 'doors') {
    const animals = shuffle([
      { emoji: '🦆', label: 'بطة صفراء', sound: 'quack' },
      { emoji: '🐱', label: 'قطة لطيفة', sound: 'meow' },
      { emoji: '🐑', label: 'خروف أبيض', sound: 'baa' },
      { emoji: '🐶', label: 'كلب وفيّ', sound: 'woof' },
      { emoji: '🐄', label: 'بقرة حلوب', sound: 'moo' },
      { emoji: '🐔', label: 'دجاجة نشيطة', sound: 'cluck' }
    ]);

    const redDoorSVG = `
      <svg width="100%" height="100%" viewBox="0 0 140 200" preserveAspectRatio="none">
        <rect width="140" height="200" fill="#dc2626" stroke="#7f1d1d" stroke-width="6"/>
        <path d="M35 65 A35 35 0 0 1 105 65 Z" fill="#7dd3fc" stroke="#991b1b" stroke-width="4"/>
        <line x1="70" y1="30" x2="70" y2="65" stroke="#991b1b" stroke-width="4"/>
        <polygon points="70,82 75,95 89,95 78,103 82,116 70,108 58,116 62,103 51,95 65,95" fill="#f87171" stroke="#991b1b" stroke-width="2"/>
        <circle cx="24" cy="105" r="7" fill="#facc15" stroke="#854d0e" stroke-width="2"/>
        <rect x="30" y="130" width="80" height="50" rx="8" fill="none" stroke="#991b1b" stroke-width="4"/>
      </svg>`;

    const woodDoorSVG = `
      <svg width="100%" height="100%" viewBox="0 0 140 200" preserveAspectRatio="none">
        <rect width="140" height="200" fill="#38bdf8"/>
        <path d="M15 200 L15 70 A55 55 0 0 1 125 70 L125 200 Z" fill="#b45309" stroke="#0f172a" stroke-width="5"/>
        <line x1="52" y1="22" x2="52" y2="200" stroke="#78350f" stroke-width="3"/>
        <line x1="88" y1="22" x2="88" y2="200" stroke="#78350f" stroke-width="3"/>
        <rect x="15" y="75" width="110" height="14" fill="#92400e" stroke="#0f172a" stroke-width="3"/>
        <rect x="15" y="145" width="110" height="14" fill="#92400e" stroke="#0f172a" stroke-width="3"/>
        <rect x="28" y="102" width="8" height="32" rx="3" fill="#475569"/>
      </svg>`;

    area.innerHTML = `
      <p style="font-weight:bold; text-align:center; font-size:1.35rem;">🚪 انقري على الباب لتسمعي الصوت وتري المفاجأة:</p>
      <div class="doors-grid">
        ${animals.map((an, i) => `
         <div class="door-box" onclick="openAnimalDoor(this, ${i})">

            <div class="door-cover">${i % 2 === 0 ? redDoorSVG : woodDoorSVG}</div>
            <div class="door-surprise">
              <div style="font-size:4.2rem;">${an.emoji}</div>
              <div style="font-size:1.35rem; font-weight:900; color:#831843;">${an.label}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }


  // 8. لعبة تخمين الكلمة والصورة ومعناها
  else if (type === 'guess') {
    const riddles = shuffle([
      { img: '🍎', hint: 'فاكهة حمراء لذيذة (بالفرنسية: Pomme)', ans: 'تفاحة', opts: ['تفاحة', 'موزة', 'برتقالة'] },
      { img: '🎒', hint: 'نضع فيها الكتب والكراريس (Cartable)', ans: 'محفظة', opts: ['محفظة', 'مقلمة', 'سبورة'] },
      { img: '🐘', hint: 'حيوان ضخم له خرطوم طويل (Elephant)', ans: 'فيل', opts: ['فيل', 'أسد', 'أرنب'] },
      { img: '⏰', hint: 'تخبرنا بالوقت والساعة (Clock)', ans: 'ساعة', opts: ['ساعة', 'مسطرة', 'ممحاة'] },
      { img: '🐝', hint: 'حشرة نشيطة تصنع العسل المفيد', ans: 'نحلة', opts: ['نحلة', 'فراشة', 'نملة'] }
    ]).slice(0, 3);

    area.innerHTML = `
      <p style="font-weight:bold; text-align:center;">🖼️ انظري إلى الصورة واقرئي المعنى ثم اختاري الكلمة الصحيحة:</p>
      ${riddles.map(r => `
        <div class="row-item" style="background:#fff; padding:12px; border-radius:14px; border:2px solid #db2777; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
          <span style="font-size:3rem;">${r.img}</span>
          <span>${r.hint}</span>
          <select data-ans="${r.ans}">
            <option value="">-- اختر الكلمة --</option>
            ${shuffle(r.opts).map(o => `<option value="${o}">${o}</option>`).join('')}
          </select>
        </div>
      `).join('')}
    `;
  }

  // 9. لعبة النقر على الأبواب السحرية للمفاجآت
  else if (type === 'doors') {
    const surprises = shuffle([
      '🏆 وسام التلميذة النجيبة! أنتِ ذكية جداً يا إسراء 🌟',
      '🦋 معلومة عجيبة: الفراشة تتذوق الطعام بأقدامها!',
      '🍭 مفاجأة حلوة! لقد ربحتِ 100 نجمة ذهبية ⭐⭐⭐⭐',
      '🌍 هل تعلمين؟ العسل هو الطعام الوحيد الذي لا يفسد أبداً!',
      '🎨 لغز سريع: شيء له أسنان ولا يعض، ما هو؟ (المشط!)',
      '🚀 رائع! استمري في الاجتهاد وستصبحين عالمة المستقبل 👩‍🔬'
    ]);

    area.innerHTML = `
      <p style="font-weight:bold; text-align:center;">🚪 انقري على أي باب سحري لتكتشفي المفاجأة المخبأة خلفه:</p>
      <div class="doors-grid">
        ${surprises.map((msg, i) => `
          <div class="magic-door" onclick="openDoor(this, '${msg}')">
            🚪<br>الباب ${i + 1}<br><span style="font-size:0.9rem;">(انقري هنا)</span>
          </div>
        `).join('')}
      </div>
    `;
  }


  // 2. لعبة قطار الأشكال الهندسية
  else if (type === 'train') {
    area.innerHTML = `
      <p style="font-weight:bold; text-align:center;">انظري إلى القطار الجميل واحسبي عدد كل شكل هندسي:</p>
      <div style="text-align:center; margin:10px 0;">
        <svg width="310" height="170" viewBox="0 0 320 180" style="background:#f8fafc; border-radius:14px; border:2px solid #cbd5e1;">
          <rect x="190" y="45" width="95" height="85" fill="#fde047" stroke="#1e293b" stroke-width="2"/>
          <rect x="180" y="25" width="115" height="20" fill="#fb923c" stroke="#1e293b" stroke-width="2"/>
          <rect x="215" y="60" width="45" height="45" fill="#7dd3fc" stroke="#1e293b" stroke-width="2"/>
          <rect x="90" y="65" width="100" height="65" fill="#3b82f6" stroke="#1e293b" stroke-width="2"/>
          <rect x="105" y="35" width="25" height="30" fill="#22c55e" stroke="#1e293b" stroke-width="2"/>
          <polygon points="105,35 130,35 117.5,12" fill="#ef4444" stroke="#1e293b" stroke-width="2"/>
          <rect x="30" y="80" width="50" height="40" fill="#ef4444" stroke="#1e293b" stroke-width="2"/>
          <polygon points="30,80 80,80 55,48" fill="#fde047" stroke="#1e293b" stroke-width="2"/>
          <rect x="22" y="120" width="68" height="12" fill="#22c55e" stroke="#1e293b" stroke-width="2"/>
          <circle cx="105" cy="142" r="18" fill="#a855f7" stroke="#1e293b" stroke-width="2"/>
          <circle cx="160" cy="142" r="22" fill="#f97316" stroke="#1e293b" stroke-width="2"/>
          <circle cx="240" cy="142" r="22" fill="#22c55e" stroke="#1e293b" stroke-width="2"/>
        </svg>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; max-width:480px; margin:auto; font-weight:bold;">
        <div>🔴 عدد الدوائر: <input type="number" data-ans="3" style="width:65px"></div>
        <div>🔺 عدد المثلثات: <input type="number" data-ans="2" style="width:65px"></div>
        <div>🟦 عدد المربعات: <input type="number" data-ans="1" style="width:65px"></div>
        <div>▭ عدد المستطيلات: <input type="number" data-ans="5" style="width:65px"></div>
      </div>
    `;
  }

  // 3. مسار القرصان والكنز (سلسلة طويلة)
  else if (type === 'pirate') {
    const s = rand(5, 9);
    const a1 = rand(2, 4), v1 = s + a1;
    const a2 = rand(1, 3), v2 = v1 - a2;
    const a3 = rand(2, 5), v3 = v2 + a3;
    const a4 = rand(2, 4), v4 = v3 - a4;
    const a5 = rand(3, 6), v5 = v4 + a5;
    const a6 = rand(1, 3), v6 = v5 - a6;

    area.innerHTML = `
      <p style="font-weight:bold; text-align:center;">🏴‍☠️ ساعدي القرصان للوصول إلى صندوق الكنز:</p>
      <div class="path-container" style="background:#fef9c3; border-color:#eab308;">
        <span style="font-size:2rem;">🏴‍☠️</span>
        <div class="bubble-num">${s}</div>
        <span class="bubble-op">+${a1}</span><input type="number" class="bubble-input" data-ans="${v1}">
        <span class="bubble-op">-${a2}</span><input type="number" class="bubble-input" data-ans="${v2}">
        <span class="bubble-op">+${a3}</span><input type="number" class="bubble-input" data-ans="${v3}">
        <span class="bubble-op">-${a4}</span><input type="number" class="bubble-input" data-ans="${v4}">
        <span class="bubble-op">+${a5}</span><input type="number" class="bubble-input" data-ans="${v5}">
        <span class="bubble-op">-${a6}</span><input type="number" class="bubble-input" data-ans="${v6}">
        <span style="font-size:2.2rem;">🧰💎</span>
      </div>
    `;
  }

  // 4. لعبة فقاعات البحر (القرش والسمكة)
  else if (type === 'fish') {
    const s = rand(4, 8);
    const v1 = s + 1;
    const v2 = v1 - 2;
    const v3 = v2 + 5;
    const v4 = v3 - 3;
    const v5 = v4 + 2;

    area.innerHTML = `
      <p style="font-weight:bold; text-align:center;">🦈 احسبي الأرقام داخل فقاعات البحر حتى نصل للسمكة البرتقالية:</p>
      <div class="path-container" style="background:#e0f2fe; border-color:#0284c7;">
        <span style="font-size:2rem;">🦈</span>
        <div class="bubble-num" style="background:#38bdf8; border-color:#0284c7;">${s}</div>
        <span class="bubble-op">+1</span><input type="number" class="bubble-input" data-ans="${v1}">
        <span class="bubble-op">-2</span><input type="number" class="bubble-input" data-ans="${v2}">
        <span class="bubble-op">+5</span><input type="number" class="bubble-input" data-ans="${v3}">
        <span class="bubble-op">-3</span><input type="number" class="bubble-input" data-ans="${v4}">
        <span class="bubble-op">+2</span><input type="number" class="bubble-input" data-ans="${v5}">
        <span style="font-size:2.2rem;">🐠</span>
      </div>
    `;
  }

  // 5. الشبكة الحسابية المتقاطعة (Crossmath - مثل الصورتين 3 و 6)
  else if (type === 'crossmath') {
    const a = rand(2, 5), b = rand(1, 4), c = rand(1, 4), d = rand(1, 4);
    // صف 1: a + b = a+b
    // عمود 1: a + c = a+c
    // عمود 3: b + d = b+d
    // صف 3: c + d = c+d
    area.innerHTML = `
      <p style="font-weight:bold; text-align:center;">🧩 املئي المربعات الفارغة أفقياً وعمودياً بالأرقام الصحيحة:</p>
      <div class="cross-grid">
        <div class="cross-cell cross-num">${a}</div>
        <div class="cross-cell cross-op">+</div>
        <input type="number" class="cross-input" data-ans="${b}">
        <div class="cross-cell cross-op">=</div>
        <div class="cross-cell cross-num">${a + b}</div>

        <div class="cross-cell cross-op">+</div>
        <div class="cross-cell cross-empty"></div>
        <div class="cross-cell cross-op">+</div>
        <div class="cross-cell cross-empty"></div>
        <div class="cross-cell cross-empty"></div>

        <input type="number" class="cross-input" data-ans="${c}">
        <div class="cross-cell cross-op">+</div>
        <div class="cross-cell cross-num">${d}</div>
        <div class="cross-cell cross-op">=</div>
        <input type="number" class="cross-input" data-ans="${c + d}">

        <div class="cross-cell cross-op">=</div>
        <div class="cross-cell cross-empty"></div>
        <div class="cross-cell cross-op">=</div>
        <div class="cross-cell cross-empty"></div>
        <div class="cross-cell cross-empty"></div>

        <div class="cross-cell cross-num">${a + c}</div>
        <div class="cross-cell cross-empty"></div>
        <input type="number" class="cross-input" data-ans="${b + d}">
        <div class="cross-cell cross-empty"></div>
        <div class="cross-cell cross-empty"></div>
      </div>
    `;
  }

  // 6. لعبة الساعة التفاعلية
  else if (type === 'clocks') {
    const scenarios = shuffle([
      { text: '10:20', hAng: 310, mAng: 120 },
      { text: '08:15', hAng: 247, mAng: 90 },
      { text: '04:10', hAng: 125, mAng: 60 },
      { text: '06:00', hAng: 180, mAng: 0 },
      { text: '03:15', hAng: 97, mAng: 90 }
    ]).slice(0, 3);

    area.innerHTML = `
      <p style="font-weight:bold; text-align:center;">⏰ اقرئي عقارب كل ساعة واختاري التوقيت الصحيح:</p>
      <div style="display:flex; justify-content:space-around; flex-wrap:wrap; gap:15px;">
        ${scenarios.map(c => `
          <div style="text-align:center; background:#fdf2f8; padding:14px; border-radius:16px; border:2.5px solid #ec4899;">
            <svg width="120" height="120" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="white" stroke="#8b5cf6" stroke-width="4"/>
              <text x="45" y="18" font-size="10" font-weight="bold">12</text>
              <text x="84" y="53" font-size="10" font-weight="bold">3</text>
              <text x="47" y="90" font-size="10" font-weight="bold">6</text>
              <text x="10" y="53" font-size="10" font-weight="bold">9</text>
              <line x1="50" y1="50" x2="50" y2="26" stroke="#1e293b" stroke-width="4" stroke-linecap="round" transform="rotate(${c.hAng} 50 50)"/>
              <line x1="50" y1="50" x2="50" y2="16" stroke="#ec4899" stroke-width="2.5" stroke-linecap="round" transform="rotate(${c.mAng} 50 50)"/>
              <circle cx="50" cy="50" r="3" fill="#1e293b"/>
            </svg><br>
            <select data-ans="${c.text}">
              <option value="">؟ : ؟</option>
              <option value="03:15">03:15</option><option value="04:10">04:10</option>
              <option value="06:00">06:00</option><option value="08:15">08:15</option>
              <option value="10:20">10:20</option>
            </select>
          </div>
        `).join('')}
      </div>
    `;
  }
}

function checkGame() {
  let total = 0, correct = 0;

  if (activeGame === 'senses') {
    document.querySelectorAll('.sense-cell').forEach(cell => {
      total++;
      const ans = cell.getAttribute('data-ans');
      if (cell.innerText === ans) {
        cell.style.background = '#dcfce7';
        correct++;
      } else {
        cell.style.background = '#fee2e2';
      }
    });
  } else {
    document.querySelectorAll('#game-area input, #game-area select').forEach(el => {
      total++;
      el.classList.remove('correct-input', 'wrong-input');
      if (el.value.trim() === el.getAttribute('data-ans')) {
        el.classList.add('correct-input');
        correct++;
      } else {
        el.classList.add('wrong-input');
      }
    });
  }

  const fb = document.getElementById('game-feedback');
  fb.style.display = 'block';
  if (correct === total) {
    fb.style.background = '#dcfce7'; fb.style.color = '#14532d';
    fb.innerText = '🎉 برافو يا إسراء! جميع الإجابات صحيحة 100% 🏆';
  } else {
    fb.style.background = '#fef3c7'; fb.style.color = '#78350f';
    fb.innerText = `🌟 أحسنتِ! أصبتِ في ${correct} من ${total} — صحّحي الخانات الحمراء!`;
  }
}

// تحديث دالة العودة للرئيسية لإغلاق شاشة الألعاب أيضاً
function goHome() {
  document.getElementById('exam-screen').style.display = 'none';
  document.getElementById('games-screen').style.display = 'none';
  document.getElementById('home-screen').style.display = 'grid';
}
// ================= مؤثرات النجاح: تصفيق + ورود تتطاير للأعلى =================
function celebrateSuccess() {
  // 1. إطلاق 25 وردة وقلب تتطاير للأعلى
  const flowers = ['🌸', '🌺', '🌻', '🌹', '🌷', '💐', '💖', '⭐'];
  for (let i = 0; i < 25; i++) {
    const el = document.createElement('div');
    el.className = 'flying-flower';
    el.innerText = pick(flowers);
    el.style.left = rand(5, 92) + 'vw';
    el.style.animationDelay = (Math.random() * 0.8) + 's';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3800);
  }

  // 2. توليد صوت تصفيق أطفال مبهج مدمج (يعمل بدون إنترنت)
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    for (let c = 0; c < 18; c++) {
      const startTime = ctx.currentTime + c * 0.09 + Math.random() * 0.04;
      const bufferSize = ctx.sampleRate * 0.08;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.02));
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1100 + Math.random() * 600;
      noise.connect(filter);
      filter.connect(ctx.destination);
      noise.start(startTime);
    }
  } catch (e) {}
}


function openDoor(doorEl, surpriseText) {
  if (doorEl.classList.contains('opened')) return;
  doorEl.classList.add('opened');
  doorEl.innerHTML = surpriseText;
  celebrateSuccess();
}
// ================= نغمات كرتونية مرحة (الفهد الوردي + زينة ونحول) =================
function playCartoonMelody(melodyIndex) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!window.sharedAudioCtx) window.sharedAudioCtx = new AudioCtx();
    const ctx = window.sharedAudioCtx;
    if (ctx.state === 'suspended') ctx.resume();
    const now = ctx.currentTime;

    const melodies = [
      // 0: لحن الفهد الوردي (Pink Panther)
      [
        { f: 311.13, d: 0.14, t: 0.00 }, { f: 329.63, d: 0.25, t: 0.16 },
        { f: 369.99, d: 0.14, t: 0.48 }, { f: 392.00, d: 0.28, t: 0.64 },
        { f: 493.88, d: 0.18, t: 1.00 }, { f: 466.16, d: 0.45, t: 1.20 }
      ],
      // 1: لحن طيران النحلة (زينة ونحول)
      [
        { f: 523.25, d: 0.10, t: 0.00 }, { f: 587.33, d: 0.10, t: 0.11 },
        { f: 659.25, d: 0.10, t: 0.22 }, { f: 698.46, d: 0.10, t: 0.33 },
        { f: 783.99, d: 0.14, t: 0.44 }, { f: 659.25, d: 0.14, t: 0.60 },
        { f: 1046.50, d: 0.35, t: 0.76 }
      ],
      // 2: لحن قفزة كرتونية
      [
        { f: 392.00, d: 0.12, t: 0.00 }, { f: 493.88, d: 0.12, t: 0.13 },
        { f: 587.33, d: 0.12, t: 0.26 }, { f: 783.99, d: 0.35, t: 0.39 }
      ],
      // 3: لحن الفرح والنجاح
      [
        { f: 523.25, d: 0.14, t: 0.00 }, { f: 659.25, d: 0.14, t: 0.16 },
        { f: 783.99, d: 0.14, t: 0.32 }, { f: 1046.50, d: 0.22, t: 0.48 },
        { f: 783.99, d: 0.14, t: 0.72 }, { f: 1046.50, d: 0.40, t: 0.88 }
      ],
      // 4: لحن السير المضحك
      [
        { f: 261.63, d: 0.15, t: 0.00 }, { f: 329.63, d: 0.15, t: 0.18 },
        { f: 392.00, d: 0.15, t: 0.36 }, { f: 329.63, d: 0.15, t: 0.54 },
        { f: 523.25, d: 0.35, t: 0.72 }
      ],
      // 5: نغمة الصندوق السحري
      [
        { f: 659.25, d: 0.12, t: 0.00 }, { f: 783.99, d: 0.12, t: 0.13 },
        { f: 987.77, d: 0.12, t: 0.26 }, { f: 1174.66, d: 0.12, t: 0.39 },
        { f: 1318.51, d: 0.40, t: 0.52 }
      ]
    ];

    const notes = melodies[melodyIndex % melodies.length];

    notes.forEach(note => {
      // طبقة الفلوت + طبقة الماريمبا لصوت كرتوني غني
      ['triangle', 'sine'].forEach((wave, wIdx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(wIdx === 0 ? note.f : note.f * 2, now + note.t);

        gain.gain.setValueAtTime(0.001, now + note.t);
        gain.gain.linearRampToValueAtTime(wIdx === 0 ? 0.28 : 0.10, now + note.t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + note.t + note.d);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + note.t);
        osc.stop(now + note.t + note.d + 0.03);
      });
    });
  } catch (e) {}
}

function openAnimalDoor(box, idx) {
  const cover = box.querySelector('.door-cover');
  const isOpened = box.classList.toggle('opened');
  if (cover) {
    cover.style.transform = isOpened ? 'perspective(600px) rotateY(-105deg)' : 'none';
  }
  if (isOpened) {
    playCartoonMelody(idx);
    celebrateSuccess();
  }
}
function renderMaze() {
  const area = document.getElementById('game-area');
  let html = `<p style="font-weight:bold; text-align:center;">🧭 ساعدي إسراء 👧 للوصول إلى المدرسة 🏫 باستعمال الأسهم:</p>
  <div style="display:grid; grid-template-columns:repeat(7, 46px); gap:4px; justify-content:center; margin:12px auto; direction:ltr;">`;
  
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      const cell = window.mazeRows[r][c];
      if (r === window.playerPos.r && c === window.playerPos.c) {
        html += `<div style="width:46px; height:46px; background:#fef08a; border:2.5px solid #db2777; border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:1.6rem;">👧</div>`;
      } else if (cell === '2') {
        html += `<div style="width:46px; height:46px; background:#dcfce7; border:2.5px solid #059669; border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:1.6rem;">🏫</div>`;
      } else if (cell === '1') {
        html += `<div style="width:46px; height:46px; background:#831843; border-radius:8px;"></div>`;
      } else {
        html += `<div style="width:46px; height:46px; background:#ffffff; border:1.5px solid #f472b6; border-radius:8px;"></div>`;
      }
    }
  }

  html += `</div>
    <div style="display:flex; flex-direction:column; align-items:center; gap:6px; margin-top:12px;">
      <button onclick="moveMaze(-1, 0)" style="background:#6d28d9; color:white; border:none; border-radius:12px; width:60px; height:48px; font-size:1.5rem; cursor:pointer;">⬆️</button>
      <div>
        <button onclick="moveMaze(0, -1)" style="background:#6d28d9; color:white; border:none; border-radius:12px; width:60px; height:48px; font-size:1.5rem; cursor:pointer;">⬅️</button>
        <button onclick="moveMaze(1, 0)" style="background:#6d28d9; color:white; border:none; border-radius:12px; width:60px; height:48px; font-size:1.5rem; cursor:pointer;">⬇️</button>
        <button onclick="moveMaze(0, 1)" style="background:#6d28d9; color:white; border:none; border-radius:12px; width:60px; height:48px; font-size:1.5rem; cursor:pointer;">➡️</button>
      </div>
    </div>`;
  area.innerHTML = html;
}

function moveMaze(dr, dc) {
  const nr = window.playerPos.r + dr;
  const nc = window.playerPos.c + dc;
  if (nr >= 0 && nr < 7 && nc >= 0 && nc < 7 && window.mazeRows[nr][nc] !== '1') {
    window.playerPos = { r: nr, c: nc };
    renderMaze();
    if (window.mazeRows[nr][nc] === '2') {
      const fb = document.getElementById('game-feedback');
      fb.style.display = 'block';
      fb.style.background = '#dcfce7'; fb.style.color = '#14532d';
      fb.innerText = '🎉 وصلتِ إلى المدرسة بنجاح يا بطلة! 🏫🌟';
      celebrateSuccess();
    }
  }
}
