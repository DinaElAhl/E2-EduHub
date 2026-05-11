// Full content for fully-built Juz Amma surahs (78, 103, 112, 113, 114).
// Each surah has structured sections that the SurahScreen renders into tabs,
// adapting depth based on the selected age level.
//
// Shape:
// CONTENT[surahNumber] = {
//   nameReveal: { icon, en, ar },
//   stats: [{ label, value }],
//   keyVerse: { ar, latin, en, ref },
//   centralIdea: string,                      // simple summary for elementary
//   themes: { elementary, middle, high, adult } (arrays of strings),
//   features: { elementary, middle, high, adult },  // notable features bullets
//   verses: [{ n, ar, latin, en }],
//   vocab: [{ ar, en, latin, root, rootRoman, meanings }],
//   didYouKnow: [{ label, ar, latin, en, source, note }],
//   lifeApp: [{ label, ar, latin, en, source, points }],
//   actions: [{ tag, title, steps }],
//   reflection: [{ label, ar, latin, en, source, prompt }],
//   connections: { munasabah: [...], themes: [...], extraVerse?: {...} },
//   quiz: [{ q, a, opts }],
// }

export const CONTENT = {
  78: {
    nameReveal: {
      icon: '✨',
      en: 'An-Naba means "The Great News."',
      ar: 'النبأ',
      detail: 'The Quran uses this name for the resurrection — "An-Naba al-Adheem" — the tremendous, weighty news that the disbelievers disputed about.',
    },
    stats: [
      { label: 'Surah No.', value: '78' },
      { label: 'Verses', value: '40' },
      { label: 'Revelation', value: 'Meccan' },
      { label: 'Position', value: 'Juz 30' },
    ],
    keyVerse: {
      ar: 'إِنَّ يَوْمَ ٱلْفَصْلِ كَانَ مِيقَٰتًا',
      latin: 'Inna yawma l-faṣli kāna mīqātā',
      en: 'Indeed, the Day of Judgement is an appointed time.',
      ref: 'An-Naba 78:17',
    },
    centralIdea: 'The Day of Judgment is real and will surely come. Allah shows us many signs all around us that prove He can bring us back to life.',
    themes: {
      elementary: [
        'The Day of Judgment is real — Allah will bring everyone back.',
        'Allah made the earth a place to rest and mountains like pegs.',
        'Sleep is a small rest — a daily gift from Allah.',
      ],
      middle: [
        'The Day of Resurrection is certain — not a matter of debate.',
        'Eight signs of Allah’s power in creation prove He can resurrect.',
        'A serious warning for those who deny — paradise for those with Taqwa.',
        'Every person sees what their hands sent ahead on that Day.',
      ],
      high: [
        'The certainty of the Day of Resurrection — not open to debate.',
        'Eight signs of Allah’s power in creation as proof of resurrection.',
        'The severe consequence awaiting those who rejected this truth.',
        'The paradise prepared for those who had Taqwa.',
        'Every person will see exactly what their hands sent ahead.',
      ],
      adult: [
        'Resurrection as “the great news” — disputed but inevitable.',
        'Eight cosmic signs of divine creative power as proof of resurrection.',
        'Stark contrast between the Day for the deniers and for the muttaqun.',
        'Final verse: each person confronts what their hands have sent forth.',
        'Structurally builds from question → answer → evidence → outcome.',
      ],
    },
    features: {
      elementary: [
        'Starts with a question to grab your attention.',
        'Lists 8 signs of Allah around us.',
      ],
      middle: [
        'Opens with a rhetorical question to draw the reader in.',
        'Lists 8 signs of creative power in verses 6–16.',
        'Repeats "Kallā sayaʿlamūn" twice for emphasis.',
      ],
      high: [
        'Opens with rhetorical question "About what are they asking?"',
        'Lists 8 signs of creative power in rapid succession (6–16).',
        'Double warning "Kallā sayaʿlamūn" — escalating repetition.',
        'Closes with the decisive verse on what hands have sent ahead (78:40).',
      ],
      adult: [
        'Opens with a rhetorical question — engaging the listener directly.',
        'Eight one-verse signs (6–16): earth, mountains, pairs, sleep, night, day, sky, rain.',
        'Double "Kallā sayaʿlamūn" (verses 4–5) — Arabic rhetorical tikrār.',
        'Closes 78:40 with the regret of the rejecter wishing to be dust.',
      ],
    },
    verses: [
      { n: 1, ar: 'عَمَّ يَتَسَآءَلُونَ', latin: 'ʿAmma yatasāʾalūn', en: 'About what are they asking one another?' },
      { n: 2, ar: 'عَنِ ٱلنَّبَإِ ٱلْعَظِيمِ', latin: 'ʿAni n-nabaʾi l-ʿaẓīm', en: 'About the great news —' },
      { n: 3, ar: 'ٱلَّذِى هُمْ فِيهِ مُخْتَلِفُونَ', latin: 'Alladhī hum fīhi mukhtalifūn', en: 'That over which they are in disagreement.' },
      { n: 4, ar: 'كَلَّا سَيَعْلَمُونَ', latin: 'Kallā sayaʿlamūn', en: 'No! They are going to know.' },
      { n: 5, ar: 'ثُمَّ كَلَّا سَيَعْلَمُونَ', latin: 'Thumma kallā sayaʿlamūn', en: 'Then no! They are going to know.' },
      { n: 6, ar: 'أَلَمْ نَجْعَلِ ٱلْأَرْضَ مِهَٰدًا', latin: 'Alam najʿali l-arḍa mihādā', en: 'Have We not made the earth a resting place?' },
      { n: 7, ar: 'وَٱلْجِبَالَ أَوْتَادًا', latin: 'Wa l-jibāla awtādā', en: 'And the mountains as pegs?' },
      { n: 8, ar: 'وَخَلَقْنَٰكُمْ أَزْوَٰجًا', latin: 'Wa khalaqnākum azwājā', en: 'And We created you in pairs?' },
      { n: 9, ar: 'وَجَعَلْنَا نَوْمَكُمْ سُبَاتًا', latin: 'Wa jaʿalnā nawmakum subātā', en: 'And made your sleep a means of rest?' },
      { n: 10, ar: 'وَجَعَلْنَا ٱلَّيْلَ لِبَاسًا', latin: 'Wa jaʿalnā l-layla libāsā', en: 'And made the night as a covering?' },
      { n: 11, ar: 'وَجَعَلْنَا ٱلنَّهَارَ مَعَاشًا', latin: 'Wa jaʿalnā n-nahāra maʿāshā', en: 'And the day for livelihood?' },
      { n: 40, ar: 'إِنَّا أَنذَرْنَٰكُمْ عَذَابًا قَرِيبًا ۖ يَوْمَ يَنظُرُ ٱلْمَرْءُ مَا قَدَّمَتْ يَدَاهُ وَيَقُولُ ٱلْكَافِرُ يَٰلَيْتَنِى كُنتُ تُرَٰبًا', latin: 'Innā andharnākum ʿadhāban qarīban — yawma yanẓuru l-marʾu mā qaddamat yadāhu wa yaqūlu l-kāfiru yā laytanī kuntu turābā', en: 'We have warned you of a near punishment — the Day when a person will look at what his hands have sent ahead, and the disbeliever will say: "Oh, I wish that I were dust!"' },
    ],
    vocab: [
      {
        ar: 'نَبَأ', en: 'Great News / Weighty Report', latin: 'Naba',
        root: 'ن ب أ', rootRoman: 'N-B-A',
        meanings: [
          'Important, weighty news — not casual information.',
          'The resurrection is "An-Naba al-Adheem" — the great news.',
        ],
      },
      {
        ar: 'مِهَاد', en: 'Resting Place / Cradle', latin: 'Mihād',
        root: 'م هـ د', rootRoman: 'M-H-D',
        meanings: [
          'To prepare and smooth — like a cradle for an infant.',
          'Allah designed earth as Mihād — purposeful comfort, not just ground.',
        ],
      },
      {
        ar: 'أَوْتَاد', en: 'Pegs / Stakes', latin: 'Awtād',
        root: 'و ت د', rootRoman: 'W-T-D',
        meanings: [
          'A peg that fixes something firmly — like tent pegs.',
          'Mountains called pegs — anchoring the earth.',
        ],
      },
      {
        ar: 'سُبَات', en: 'Rest / Cessation', latin: 'Subāt',
        root: 'س ب ت', rootRoman: 'S-B-T',
        meanings: [
          'To stop completely — a full cessation of activity.',
          'Sleep as cessation — body rests, soul held by Allah.',
        ],
      },
    ],
    didYouKnow: [
      { label: 'The Double Warning', ar: 'كَلَّا سَيَعْلَمُونَ ۝ ثُمَّ كَلَّا سَيَعْلَمُونَ', latin: 'Kallā sayaʿlamūn — Thumma kallā sayaʿlamūn', en: 'No! They are going to know. Then no! They are going to know.', source: 'An-Naba 78:4–5', note: 'Arabic rhetoric uses repetition as intensification. The second "Kallā" is stronger than the first.' },
      { label: 'Sleep as Daily Reminder', ar: 'ٱللَّهُ يَتَوَفَّى ٱلْأَنفُسَ حِينَ مَوْتِهَا وَٱلَّتِى لَمْ تَمُتْ فِى مَنَامِهَا', latin: 'Allāhu yatawaffā l-anfusa ḥīna mawtihā wa llatī lam tamut fī manāmihā', en: 'Allah takes souls at death, and those that did not die during their sleep.', source: 'Az-Zumar 39:42', note: 'Sleep in An-Naba and Az-Zumar 39:42 form a pair — every night is a small return; every morning is a small resurrection.' },
    ],
    lifeApp: [
      { label: 'Before You Sleep', ar: 'وَجَعَلْنَا نَوْمَكُمْ سُبَاتًا', latin: 'Wa jaʿalnā nawmakum subātā', en: 'And We made your sleep a rest.', source: 'An-Naba 78:9', points: ['Sleep is a gift and a reminder.', 'Say bedtime supplications before sleeping.', 'Ask: what have I sent ahead today?'] },
      { label: 'Daily Intention', ar: 'يَوْمَ يَنظُرُ ٱلْمَرْءُ مَا قَدَّمَتْ يَدَاهُ', latin: 'Yawma yanẓuru l-marʾu mā qaddamat yadāh', en: 'The Day a person will look at what his hands have sent ahead.', source: 'An-Naba 78:40', points: ['Use as a filter before any significant action.', 'Deeds, words, and intentions are all "sent ahead".'] },
    ],
    actions: [
      { tag: 'Your Action This Week', title: 'Living Surah An-Naba — Three Practices', steps: [
        'Every night before sleeping — recite bedtime Dhikr, then ask: what did I send ahead today?',
        'Each morning: identify one of the 8 signs from verses 6–16. Name it. Say SubhanAllah.',
        'Before any major decision: pause and ask "Do I want to see this when I look at my deeds?"',
      ]},
    ],
    reflection: [
      { label: 'On the Disputed Truth', ar: 'عَنِ ٱلنَّبَإِ ٱلْعَظِيمِ', latin: 'ʿAni n-nabaʾi l-ʿaẓīm', en: 'About the great news.', source: 'An-Naba 78:2', prompt: 'Do you truly live as if the Day of Judgement is real and certain? What would change in your daily choices if you did?' },
      { label: 'On Signs Around You', ar: '', latin: '', en: '', source: 'An-Naba 78:6–16', prompt: 'Allah lists earth, mountains, sleep, night, day, sky, and rain. Which do you pass daily without noticing?' },
      { label: 'On Your Record', ar: 'يَوْمَ يَنظُرُ ٱلْمَرْءُ مَا قَدَّمَتْ يَدَاهُ', latin: 'Yawma yanẓuru l-marʾu mā qaddamat yadāh', en: 'The Day a person looks at what his hands sent ahead.', source: 'An-Naba 78:40', prompt: 'If you could see this week’s record now, what would you see? What would you want to add?' },
    ],
    connections: {
      munasabah: [
        { with: 'Al-Mursalat (77) — before it', ar: 'فَبِأَىِّ حَدِيثٍۭ بَعْدَهُۥ يُؤْمِنُونَ', en: 'Then in what statement after it will they believe?', ref: 'Al-Mursalat 77:50', note: 'An-Naba is the answer: the great news they should believe.' },
        { with: 'An-Naziat (79) — after it', ar: 'أَأَنتُمْ أَشَدُّ خَلْقًا أَمِ ٱلسَّمَآءُ', en: 'Are you a more difficult creation or is the sky?', ref: 'An-Naziat 79:27', note: 'Continues the theme: Allah’s power over creation proves His power over resurrection.' },
      ],
      themes: ['Az-Zalzalah (99)', 'Al-Qiyamah (75)', 'Al-Inshiqaq (84)', 'Al-Ghashiyah (88)'],
    },
    quiz: [
      { q: "What does 'An-Naba' mean?", a: 'The Great News', opts: ['The Great News','The Night','The Star','The Dawn'] },
      { q: 'How many verses does Surah An-Naba have?', a: '40', opts: ['40','30','46','55'] },
      { q: 'An-Naba was revealed in:', a: 'Makkah', opts: ['Makkah','Madinah','Both','Unknown'] },
      { q: 'How many signs of creation does An-Naba list (78:6–16)?', a: '8', opts: ['8','5','10','6'] },
      { q: 'Verse 78:9 says Allah made sleep as:', a: 'A rest (Subat)', opts: ['A rest (Subat)','A test','A punishment','A gift of time'] },
      { q: 'An-Naba 78:40 says on that Day a person will see:', a: 'What their hands sent ahead', opts: ['What their hands sent ahead','Only their good deeds','Only their sins','The angels'] },
    ],
  },

  103: {
    nameReveal: {
      icon: '⏳',
      en: 'Al-Asr means "Time" — specifically the late afternoon.',
      ar: 'العصر',
      detail: 'The hour when the day is declining and a person naturally reflects on what the hours held. Also the name of the obligatory Asr prayer.',
    },
    stats: [
      { label: 'Surah No.', value: '103' },
      { label: 'Verses', value: '3' },
      { label: 'Revelation', value: 'Meccan' },
      { label: 'Position', value: 'Juz 30' },
    ],
    keyVerse: {
      ar: 'إِلَّا ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ وَتَوَاصَوْا۟ بِٱلْحَقِّ وَتَوَاصَوْا۟ بِٱلصَّبْرِ',
      latin: 'Illā lladhīna āmanū wa ʿamilū ṣ-ṣāliḥāti wa tawāṣaw bi-l-ḥaqqi wa tawāṣaw bi-ṣ-ṣabr',
      en: 'Except those who believe, do righteous deeds, counsel each other to truth, and counsel each other to patience.',
      ref: 'Al-Asr 103:3',
    },
    centralIdea: 'In just 3 verses, Al-Asr teaches the recipe for a life that is not wasted: believe, do good, share the truth, and be patient together.',
    themes: {
      elementary: [
        'Time is precious — Allah swears by it.',
        'To win, we need 4 things: believe, do good, tell the truth, be patient.',
        'All four together — not just one.',
      ],
      middle: [
        'All humanity is in loss — except four kinds of people.',
        'Believe in your heart, do good with your body.',
        'Tell others the truth and remind each other to be patient.',
        'All four are required — like a recipe.',
      ],
      high: [
        'Time as the great witness — every person has the same 24 hours.',
        'Loss as a trade gone wrong — life spent without these four = loss.',
        'Belief + righteous deeds + Tawasi bil-haqq + Tawasi bis-sabr.',
        'All four required — connected by "and", not "or".',
        'Community is essential — counseling is mutual, not one-way.',
      ],
      adult: [
        'Oath by time; declaration that all humanity is in loss.',
        'Sole exception: the four interconnected conditions.',
        'Mutual (tawāṣī, form VI) — implies community accountability.',
        'Belief (qalb), deeds (jawārih), truth (lisān), patience (jamāʿah).',
        'Imam al-Shafiʿi: "If people reflected on this Surah it would suffice them."',
      ],
    },
    features: {
      elementary: [
        'Only 3 verses — short and powerful.',
        'Allah swears by time — meaning time is very important.',
      ],
      middle: [
        '3 verses contain a complete life formula.',
        'The companions recited it before parting.',
        'Imam al-Shafiʿi said it alone would be enough for people.',
      ],
      high: [
        'Three verses, four conditions — the complete formula for a meaningful life.',
        'Oath (qasam) by Time — the most democratic witness.',
        '"Tawāṣaw" — mutual; not solo piety but communal accountability.',
        'Companions of the Prophet recited it on parting as a reminder.',
      ],
      adult: [
        'Three verses → universal claim → singular exception → four interlinked conditions.',
        'Oath by al-ʿAṣr (root ʿ-Ṣ-R: to press).',
        'Form VI verb (tafāʿul) for mutuality — communal not individual.',
        'Cited as the most concentrated Surah by Imam al-Shafiʿi.',
      ],
    },
    verses: [
      { n: 1, ar: 'وَٱلْعَصْرِ', latin: 'Wa l-ʿaṣr', en: 'By time —' },
      { n: 2, ar: 'إِنَّ ٱلْإِنسَٰنَ لَفِى خُسْرٍ', latin: 'Inna l-insāna lafī khusr', en: 'Indeed, mankind is in loss —' },
      { n: 3, ar: 'إِلَّا ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ وَتَوَاصَوْا۟ بِٱلْحَقِّ وَتَوَاصَوْا۟ بِٱلصَّبْرِ', latin: 'Illā lladhīna āmanū wa ʿamilū ṣ-ṣāliḥāti wa tawāṣaw bi-l-ḥaqqi wa tawāṣaw bi-ṣ-ṣabr', en: 'Except for those who have believed and done righteous deeds and counseled each other to truth and counseled each other to patience.' },
    ],
    vocab: [
      { ar: 'ٱلْعَصْر', en: 'Time / The Afternoon', latin: 'Al-ʿAṣr', root: 'ع ص ر', rootRoman: 'ʿ-Ṣ-R', meanings: ['To press or squeeze — time presses on us.','Also the name of the afternoon prayer.'] },
      { ar: 'خُسْر', en: 'Loss', latin: 'Khusr', root: 'خ س ر', rootRoman: 'Kh-S-R', meanings: ['A loss in trade — something given and not recovered.','Time spent without the four conditions = irrecoverable loss.'] },
      { ar: 'تَوَاصَوْا', en: 'They Mutually Counseled', latin: 'Tawāṣaw', root: 'و ص ي', rootRoman: 'W-Ṣ-Y', meanings: ['Form VI — mutual action; both giving and receiving.','Salvation is communal, not solo.'] },
      { ar: 'صَبْر', en: 'Patient Perseverance', latin: 'Ṣabr', root: 'ص ب ر', rootRoman: 'Ṣ-B-R', meanings: ['To restrain oneself from despair or reaction.','Three domains: obedience, sin, hardship.'] },
    ],
    didYouKnow: [
      { label: "Imam al-Shafiʿi's Statement", ar: 'لو تدبر الناس هذه السورة لكفتهم', latin: 'Law tadabbara n-nāsu hādhihi s-sūrata la-kafathum', en: 'If people reflected on this Surah, it would suffice them.', source: 'Attributed to al-Imām al-Shāfiʿī (Al-Bayhaqi, Shuʿab al-Iman)', note: 'Three verses hold a complete formula — heart, body, tongue, community.' },
      { label: 'Companions Practice', ar: 'كَانَ الرَّجُلانِ مِنْ أَصْحَابِ رَسُولِ اللَّهِ ﷺ إِذَا الْتَقَيَا لَمْ يَفْتَرِقَا حَتَّى يَقْرَأَ أَحَدُهُمَا عَلَى الآخَرِ سُورَةَ الْعَصْر', latin: 'Kāna r-rajulāni min aṣḥābi Rasūlillāhi ﷺ idhā ltaqayā lam yaftariqā ḥattā yaqraʾa aḥaduhumā ʿalā l-ākhiri sūrata l-ʿaṣr', en: 'When two companions of the Prophet ﷺ met, they would not part until one of them recited Surah Al-Asr.', source: 'Al-Tabarani — authenticated by Al-Albani', note: 'A parting reminder — the Surah as a life checklist.' },
    ],
    lifeApp: [
      { label: 'Use Time With Intention', ar: 'وَٱلْعَصْرِ ۝ إِنَّ ٱلْإِنسَٰنَ لَفِى خُسْرٍ', latin: 'Wa l-ʿaṣr — inna l-insāna lafī khusr', en: 'By time — indeed mankind is in loss.', source: 'Al-Asr 103:1–2', points: ['Time is a witness — use every hour with intention.','At the Asr prayer each day, do a brief accountability check.'] },
      { label: 'Counsel Truth', ar: 'وَتَوَاصَوْا۟ بِٱلْحَقِّ', latin: 'Wa tawāṣaw bi-l-ḥaqq', en: 'And they counsel each other to truth.', source: 'Al-Asr 103:3', points: ['Direct those you love toward what is genuinely right.','Silence when truth is needed is the opposite of this condition.'] },
      { label: 'Counsel Patience', ar: 'وَتَوَاصَوْا۟ بِٱلصَّبْرِ', latin: 'Wa tawāṣaw bi-ṣ-ṣabr', en: 'And they counsel each other to patience.', source: 'Al-Asr 103:3', points: ['Sabr is active perseverance — not silent passivity.','Remind someone struggling: "Allah is with the patient" (2:153).'] },
    ],
    actions: [
      { tag: 'Action 1', title: 'The Daily Time Audit (at Asr prayer)', steps: ['Pause 60 seconds at the Asr prayer.','Ask: did I believe, do something good, speak truth, show patience today?','If one is missing — fulfill it before the day ends.'] },
      { tag: 'Action 2', title: 'Speak One Truth This Week', steps: ['Identify a truth you have been avoiding saying.','Say it this week — with wisdom and care.','That is Tawāṣī bil-Ḥaqq in practice.'] },
      { tag: 'Action 3', title: 'Check on Someone Struggling', steps: ['Think of someone going through hardship right now.','Contact them today — you don’t need to solve it.','Remind them: "Allah is with the patient."'] },
    ],
    reflection: [
      { label: 'On Time', ar: 'وَٱلْعَصْرِ ۝ إِنَّ ٱلْإِنسَٰنَ لَفِى خُسْرٍ', latin: 'Wa l-ʿaṣr · inna l-insāna la-fī khusr', en: 'By Time — indeed mankind is in loss.', source: 'Al-Asr 103:1–2', prompt: 'Looking at your last week — is the time spent taking you closer to Allah or further? What one change would shift the direction?' },
      { label: 'All Four or None', ar: '', latin: '', en: '', source: 'Al-Asr 103:3', prompt: 'Which of the four is weakest in your life right now: belief, good deeds, counseling truth, counseling patience?' },
      { label: 'Speaking Truth', ar: '', latin: '', en: '', source: '', prompt: 'Is there a truth someone in your life needs to hear that you have been avoiding? What is the cost of continued silence?' },
    ],
    connections: {
      munasabah: [
        { with: 'At-Takathur (102) — before', ar: 'أَلْهَىٰكُمُ ٱلتَّكَاثُرُ', en: 'Competition in accumulation has distracted you.', ref: 'At-Takathur 102:1', note: 'Distraction is the disease — Al-Asr provides the cure.' },
        { with: 'Al-Humazah (104) — after', ar: 'وَيْلٌ لِّكُلِّ هُمَزَةٍ لُّمَزَةٍ', en: 'Woe to every scorner and mocker.', ref: 'Al-Humazah 104:1', note: 'The consequence of wasting time on the opposite of Al-Asr’s conditions.' },
      ],
      themes: ['Al-Insan (76)', 'Al-Furqan 25:63–75', 'Al-Hujurat (49)', 'At-Takathur (102)'],
    },
    quiz: [
      { q: 'How many verses does Surah Al-Asr have?', a: '3', opts: ['3','5','4','7'] },
      { q: "What does 'Al-Asr' mean?", a: 'Time / The Declining Day', opts: ['Time / The Declining Day','The Morning','The Star','The Night'] },
      { q: 'Al-Asr says all humanity is in loss EXCEPT those who have:', a: 'All four conditions together', opts: ['All four conditions together','Only belief','Only good deeds','Two conditions'] },
      { q: 'Which is NOT one of the four conditions in Al-Asr?', a: 'Fasting', opts: ['Fasting','Belief','Righteous deeds','Counseling patience'] },
      { q: 'The companions would recite Al-Asr to each other:', a: 'Before parting — as a farewell reminder', opts: ['Before parting — as a farewell reminder','Only in Ramadan','At Fajr prayer','After every Salah'] },
      { q: 'Imam al-Shafiʿi said this Surah alone is sufficient for:', a: 'All of humanity as a guide', opts: ['All of humanity as a guide','Scholars only','Children learning','Friday sermons'] },
    ],
  },

  112: {
    nameReveal: {
      icon: '🌟',
      en: 'Al-Ikhlas means "Sincerity / Pure Devotion."',
      ar: 'الإخلاص',
      detail: 'Purifies the concept of Allah from all false attributions, and purifies the believer’s intention toward Allah alone.',
    },
    stats: [
      { label: 'Surah No.', value: '112' },
      { label: 'Verses', value: '4' },
      { label: 'Revelation', value: 'Meccan' },
      { label: 'Position', value: 'Juz 30' },
    ],
    keyVerse: {
      ar: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ',
      latin: 'Qul huwa Allāhu aḥad',
      en: 'Say: He is Allah, One.',
      ref: 'Al-Ikhlas 112:1',
    },
    centralIdea: 'Allah is One. He needs nothing. He has no parent, no child, and nothing is like Him in any way.',
    themes: {
      elementary: [
        'Allah is One — only One.',
        'Allah does not need anyone. Everyone needs Allah.',
        'Allah has no mom, no dad, no kids.',
        'Nothing is like Allah at all.',
      ],
      middle: [
        'Four statements that define Allah completely.',
        'Ahad — uniquely One, with no category.',
        'As-Samad — everyone needs Him; He needs nothing.',
        'No origin, no offspring, no equal.',
      ],
      high: [
        'Allah is Ahad — uniquely One; this word appears in this sense only once.',
        'As-Samad — the Eternal Refuge; complete, with no hollow.',
        'Lam yalid wa lam yulad — beyond origin, lineage, and time.',
        'Lam yakun lahu kufuwan ahad — no equivalent in any attribute.',
      ],
      adult: [
        'Ahad — uniquely singular, beyond category.',
        'As-Samad — the one to whom all needs are directed.',
        'Negates lineage in both directions: lam yalid wa lam yūlad.',
        'Closes with absence of any kufu (equivalent) — comprehensive tanzīh.',
      ],
    },
    features: {
      elementary: [
        'Only 4 short verses.',
        'Teaches us who Allah really is.',
      ],
      middle: [
        'Equals one third of the Quran in reward.',
        'Was revealed when people asked: who is your Lord?',
      ],
      high: [
        '4 verses cover Allah’s essence, nature, origin, uniqueness.',
        'Revealed in response to: "Describe your Lord’s lineage."',
        'Bukhari 5015 & Muslim 812: equals one third of the Quran in reward.',
      ],
      adult: [
        'Defines Allah by four interlocking declarations — essence, refuge, origin, uniqueness.',
        'Bukhari 5015 / Muslim 812 — reward equivalent to one-third of the Quran.',
        'Reason: the Quran’s three pillars are tawhid, qasas, ahkam — this covers the first entirely.',
        'Asbab al-nuzul: response to polytheist demand for Allah’s lineage.',
      ],
    },
    verses: [
      { n: 1, ar: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ', latin: 'Qul huwa Allāhu aḥad', en: 'Say: He is Allah, [Who is] One —' },
      { n: 2, ar: 'ٱللَّهُ ٱلصَّمَدُ', latin: 'Allāhu ṣ-ṣamad', en: 'Allah, the Eternal Refuge —' },
      { n: 3, ar: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', latin: 'Lam yalid wa lam yūlad', en: 'He neither begets nor was He begotten —' },
      { n: 4, ar: 'وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌ', latin: 'Wa lam yakun lahū kufuwan aḥad', en: 'Nor is there to Him any equivalent.' },
    ],
    vocab: [
      { ar: 'أَحَد', en: 'The Uniquely Singular One', latin: 'Aḥad', root: 'أ ح د', rootRoman: 'A-Ḥ-D', meanings: ['Differs from Wāhid (one in number) — Aḥad is uniquely One with no category.','As a divine name in this sense, appears only here in the Quran.'] },
      { ar: 'ٱلصَّمَد', en: 'The Eternal Refuge', latin: 'Aṣ-Ṣamad', root: 'ص م د', rootRoman: 'Ṣ-M-D', meanings: ['Something solid with no hollow — complete in every dimension.','The One to whom all needs are directed.'] },
      { ar: 'كُفُوًا', en: 'Equal / Equivalent', latin: 'Kufuwan', root: 'ك ف أ', rootRoman: 'K-F-A', meanings: ['Something matching in weight and value.','Placed at the end to eliminate every possible comparison.'] },
    ],
    didYouKnow: [
      { label: 'Equals One Third', ar: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ تَعْدِلُ ثُلُثَ ٱلْقُرْآنِ', latin: 'Qul huwa Allāhu aḥad taʿdilu thultha l-Qurʾān', en: 'Qul huwallahu Ahad equals one third of the Quran.', source: 'Sahih Al-Bukhari 5015 · Sahih Muslim 812', note: 'The Quran’s three main topics: names/attributes (tawhid), stories, rulings. Al-Ikhlas covers the first completely.' },
      { label: 'Morning and Evening', ar: 'مَنْ قَرَأَ قُلْ هُوَ ٱللَّهُ أَحَدٌ وَٱلْمُعَوِّذَتَيْنِ حِينَ يُمْسِي وَحِينَ يُصْبِحُ ثَلَاثَ مَرَّاتٍ كَفَتْهُ مِنْ كُلِّ شَيْءٍ', latin: 'Man qaraʾa Qul huwa Allāhu aḥad wa l-muʿawwidhatayni ḥīna yumsī wa ḥīna yuṣbiḥu thalātha marrātin kafathu min kulli shayʾ', en: 'Whoever recites Al-Ikhlas and the two Muawwidhatain three times morning and evening — they suffice him against everything.', source: 'Abu Dawud 5082 — authenticated by Al-Albani', note: 'A verified daily Sunnah — under 2 minutes total.' },
    ],
    lifeApp: [
      { label: 'Three Times Morning and Evening', ar: '', latin: '', en: 'Recite Al-Ikhlas + Al-Falaq + An-Nas — 3 times after Fajr and 3 times after Maghrib.', source: 'Abu Dawud 5082 (Sahih)', points: ['Takes under 2 minutes.','Described as sufficient protection against everything.'] },
      { label: 'As-Samad in Daily Need', ar: 'ٱللَّهُ ٱلصَّمَدُ', latin: 'Allāhu ṣ-ṣamad', en: 'Allah, the Eternal Refuge.', source: 'Al-Ikhlas 112:2', points: ['Everything needs Him; turn to Him first.','Then turn to the means He placed.'] },
    ],
    actions: [
      { tag: 'Starting Today', title: 'Morning & Evening Wird', steps: ['After Fajr: Ikhlas + Falaq + Nas, 3 times each.','After Maghrib: same.','Set a phone reminder until it becomes habit.'] },
      { tag: 'Today', title: 'One Secret Good Deed', steps: ['Do a good deed today that no one will know about.','Tell no one. Post nothing.','Notice the feeling — that is Ikhlas.'] },
    ],
    reflection: [
      { label: 'Tawheed in Practice', ar: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ', latin: 'Qul huwa Allāhu aḥad', en: 'Say: He is Allah, One.', source: 'Al-Ikhlas 112:1', prompt: 'Is there anything in your life you treat with the love, fear, or hope that only Allah deserves? What would removing that equivalence look like?' },
      { label: 'As-Samad — Who Do You Turn To?', ar: 'ٱللَّهُ ٱلصَّمَدُ', latin: 'Allāhu ṣ-ṣamad', en: 'Allah, the Eternal Refuge.', source: 'Al-Ikhlas 112:2', prompt: 'When you’re overwhelmed — where do you go first before Allah? What does that reveal?' },
      { label: 'Purity of Intention', ar: '', latin: '', en: '', source: 'Bukhari 1 — innamā l-aʿmālu bi-n-niyyāt', prompt: 'Your main act of worship this week — was it truly for Allah alone, or was part of it for others to notice?' },
    ],
    connections: {
      munasabah: [
        { with: 'Al-Masad (111) — before', ar: 'تَبَّتْ يَدَآ أَبِى لَهَبٍ', en: 'Ruined are the hands of Abu Lahab.', ref: 'Al-Masad 111:1', note: 'The fate of rejecting Tawhid — followed by the purest statement of what Tawhid IS.' },
        { with: 'Al-Falaq + An-Nas (113–114) — after', ar: 'قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ', en: 'Say: I seek refuge with the Lord of the daybreak.', ref: 'Al-Falaq 113:1', note: 'Know Him → trust Him → run to Him.' },
      ],
      themes: ['Al-Hashr 59:22–24', 'Ayat al-Kursi 2:255', 'Al-Anbiya 21:22', 'Al-Fatihah (1)'],
    },
    quiz: [
      { q: 'How many verses does Surah Al-Ikhlas have?', a: '4', opts: ['4','3','6','5'] },
      { q: 'Al-Ikhlas equals how much of the Quran in reward?', a: 'One third — Bukhari 5015', opts: ['One third — Bukhari 5015','One half','All of it','One quarter'] },
      { q: "The word 'Ahad' (uniquely One) appears in the Quran:", a: 'Only once — here in Al-Ikhlas', opts: ['Only once — here in Al-Ikhlas','Many times','Twice','In every Surah'] },
      { q: "'As-Samad' means:", a: 'The Eternal Refuge — all need Him, He needs nothing', opts: ['The Eternal Refuge — all need Him, He needs nothing','The Forgiver','The Creator','The Sustainer of food'] },
      { q: 'Al-Ikhlas was revealed in response to:', a: 'A question about Allah’s lineage', opts: ['A question about Allah’s lineage','When the Day of Judgment is','Why we pray','Who created the universe'] },
      { q: 'Morning and evening recitation (3×) is in:', a: 'Abu Dawud 5082 — Sahih', opts: ['Abu Dawud 5082 — Sahih','A weak narration','Imam Malik only','Surah Al-Mulk'] },
    ],
  },

  113: {
    nameReveal: {
      icon: '🌅',
      en: 'Al-Falaq means "The Daybreak."',
      ar: 'الفلق',
      detail: 'The root falaq means to split — dawn splits darkness. Turning to Allah removes harm just as light removes darkness.',
    },
    stats: [
      { label: 'Surah No.', value: '113' },
      { label: 'Verses', value: '5' },
      { label: 'Revelation', value: 'Meccan' },
      { label: 'Position', value: 'Juz 30' },
    ],
    keyVerse: {
      ar: 'قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ',
      latin: 'Qul aʿūdhu bi-rabbi l-falaq',
      en: 'Say: I seek refuge in the Lord of the Daybreak.',
      ref: 'Al-Falaq 113:1',
    },
    centralIdea: 'When we are scared or worried, we run to Allah for protection. He is the Lord of the morning who turns the darkness into light.',
    themes: {
      elementary: [
        'Allah is Lord of the morning.',
        'When we are scared, we ask Allah to protect us.',
        'Allah can keep us safe from any kind of harm.',
      ],
      middle: [
        'Four kinds of harm to seek refuge from.',
        'Created harm, the harm of dark night, harmful practices, envy.',
        'Al-Falaq + An-Nas = Al-Muawwidhatain (the two protection Surahs).',
      ],
      high: [
        'Four evils to seek refuge from in 5 verses.',
        'Shar of created things, ghasiq idha waqab, naffathat fi l-uqad, hasid idha hasad.',
        'Paired with An-Nas as Al-Muawwidhatain.',
        'Recited 3× morning and evening + at bedtime as a Sunnah.',
      ],
      adult: [
        'Comprehensive refuge: created evil, settling darkness, malicious practices, active envy.',
        'Pairs with An-Nas as Al-Muawwidhatain — full protection set.',
        'Bedtime recitation: Bukhari 5017 — cupping hands, blowing, wiping body.',
      ],
    },
    features: {
      elementary: ['Only 5 short verses.','Teaches us to run to Allah for protection.'],
      middle: ['One of the two protection Surahs.','Read morning, evening, and before sleep.'],
      high: ['Recited 3× morning and evening (Abu Dawud 5082).','Bedtime Sunnah confirmed in Bukhari 5017.','Seeks refuge from envy when it acts — not just the feeling.'],
      adult: ['Al-Muawwidhatain (Falaq + Nas) form the standard Quranic refuge formula.','Comprehensive sequence: cosmic, temporal, intentional, social evils.','Sunnah bedtime practice in both Bukhari & Muslim.'],
    },
    verses: [
      { n: 1, ar: 'قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ', latin: 'Qul aʿūdhu bi-rabbi l-falaq', en: 'Say: I seek refuge in the Lord of the Daybreak —' },
      { n: 2, ar: 'مِن شَرِّ مَا خَلَقَ', latin: 'Min sharri mā khalaq', en: 'From the evil of what He has created —' },
      { n: 3, ar: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ', latin: 'Wa min sharri ghāsiqin idhā waqab', en: 'And from the evil of darkness when it settles —' },
      { n: 4, ar: 'وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِى ٱلْعُقَدِ', latin: 'Wa min sharri n-naffāthāti fī l-ʿuqad', en: 'And from the evil of those who blow on knots —' },
      { n: 5, ar: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ', latin: 'Wa min sharri ḥāsidin idhā ḥasad', en: 'And from the evil of the envier when he envies.' },
    ],
    vocab: [
      { ar: 'أَعُوذُ', en: 'I Seek Refuge', latin: 'Aʿūdhu', root: 'ع و ذ', rootRoman: 'ʿ-W-Dh', meanings: ['To cling to something for protection.','Quranic command at 7:200 — used before reciting Quran.'] },
      { ar: 'ٱلْفَلَق', en: 'The Daybreak', latin: 'Al-Falaq', root: 'ف ل ق', rootRoman: 'F-L-Q', meanings: ['To split or cleave — dawn splits darkness.','Same root in 6:96 — Allah commands light.'] },
      { ar: 'حَاسِد', en: 'The Envier', latin: 'Ḥāsid', root: 'ح س د', rootRoman: 'Ḥ-S-D', meanings: ['To wish that a blessing be removed from another.','Surah seeks refuge from envy in others AND in ourselves.'] },
    ],
    didYouKnow: [
      { label: 'Bedtime Sunnah', ar: 'كَانَ النَّبِيُّ ﷺ إِذَا أَوَى إِلَى فِرَاشِهِ جَمَعَ كَفَّيْهِ ثُمَّ نَفَثَ فِيهِمَا وَقَرَأَ قُلْ هُوَ ٱللَّهُ أَحَدٌ، وَالْمُعَوِّذَتَيْنِ، ثُمَّ يَمْسَحُ بِهِمَا مَا اسْتَطَاعَ', latin: 'Kāna n-nabiyyu ﷺ idhā awā ilā firāshihi jamaʿa kaffayhi thumma nafatha fīhimā wa qaraʾa Qul huwa Allāhu aḥad wa l-muʿawwidhatayni, thumma yamsaḥu bihimā mā staṭāʿa', en: 'Every night when the Prophet ﷺ went to bed he cupped his hands, blew into them, recited Ikhlas + Falaq + Nas, then wiped his body.', source: 'Sahih Al-Bukhari 5017 (narrated by Aisha)', note: 'Practiced every single night.' },
    ],
    lifeApp: [
      { label: 'Morning & Evening Wird', ar: '', latin: '', en: 'Recite Al-Falaq and An-Nas 3 times after Fajr and 3 times after Maghrib.', source: 'Abu Dawud 5082 (Sahih)', points: ['Verified Sunnah practice.','Less than 2 minutes a day.'] },
      { label: 'Against Envy and the Evil Eye', ar: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ', latin: 'Wa min sharri ḥāsidin idhā ḥasad', en: 'And from the evil of an envier when he envies.', source: 'Al-Falaq 113:5', points: ['Protection from others’ envy: regular Adhkar.','Guarding yourself: say MashaAllah + dua when envy rises.','Envy devours good deeds as fire devours wood (Abu Dawud 4903).'] },
    ],
    actions: [
      { tag: 'Tonight', title: 'The Bedtime Sunnah', steps: ['Cup both hands. Recite Ikhlas + Falaq + Nas (each once).','Blow gently into hands. Wipe over head, face, body.','Repeat the full sequence 3 times.'] },
      { tag: '7-Day Challenge', title: 'Morning & Evening Adhkar Streak', steps: ['7 days: Ikhlas + Falaq + Nas, 3× after Fajr, 3× after Maghrib.','Track with a simple tally.','Notice what changes by day 7.'] },
    ],
    reflection: [
      { label: 'What Are You Afraid Of?', ar: '', latin: '', en: '', source: 'Al-Falaq 113:1–5', prompt: 'Which of the four categories of harm do you feel most threatened by? How have you been seeking protection from it?' },
      { label: 'Envy — In Others and In Yourself', ar: '', latin: '', en: '', source: 'Al-Falaq 113:5', prompt: 'Are you more worried about others’ envy toward you, or your own envy toward others?' },
    ],
    connections: {
      munasabah: [
        { with: 'Al-Ikhlas (112) — before', ar: '', en: 'Defines WHO Allah is — Al-Falaq says: now seek refuge IN Him.', ref: '', note: 'The Tawhid of Al-Ikhlas is the foundation that makes the refuge of Al-Falaq meaningful.' },
        { with: 'An-Nas (114) — after', ar: 'مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ', en: 'From jinn and from people.', ref: 'An-Nas 114:6', note: 'Falaq covers external threats; Nas covers the whisper inside the heart.' },
      ],
      themes: ['An-Nas (114)', 'Al-Ikhlas (112)', 'Al-Baqarah 2:102', 'Abu Dawud 5082'],
    },
    quiz: [
      { q: 'How many verses does Surah Al-Falaq have?', a: '5', opts: ['5','4','6','3'] },
      { q: "'Al-Falaq' means:", a: 'The Daybreak', opts: ['The Daybreak','The Night','The Star','The Wind'] },
      { q: 'How many categories of evil does Al-Falaq seek refuge from?', a: 'Four', opts: ['Four','Two','Three','Five'] },
      { q: 'The bedtime Sunnah of cupping hands and wiping the body is from:', a: 'Bukhari 5017 — narrated by Aisha', opts: ['Bukhari 5017 — narrated by Aisha','A weak hadith','Al-Nawawi','Sunan Al-Tirmidhi only'] },
      { q: 'Al-Falaq and An-Nas together are called:', a: 'Al-Muawwidhatain', opts: ['Al-Muawwidhatain','Al-Mufassal','Al-Fatihatan','Al-Mathani'] },
      { q: "'From the evil of an envier when he envies' is which verse?", a: 'Verse 5', opts: ['Verse 5','Verse 3','Verse 2','Verse 4'] },
    ],
  },

  114: {
    nameReveal: {
      icon: '👥',
      en: 'An-Nas means "Mankind."',
      ar: 'الناس',
      detail: 'The final Surah closes by addressing all of humanity. The Quran that opened with Alhamdulillah ends with An-Nas — people. A complete circle.',
    },
    stats: [
      { label: 'Surah No.', value: '114' },
      { label: 'Verses', value: '6' },
      { label: 'Revelation', value: 'Meccan' },
      { label: 'Position', value: 'Juz 30' },
    ],
    keyVerse: {
      ar: 'قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ',
      latin: 'Qul aʿūdhu bi-rabbi n-nās',
      en: 'Say: I seek refuge in the Lord of mankind.',
      ref: 'An-Nas 114:1',
    },
    centralIdea: 'Allah is the Lord, King, and God of all people. We ask Him to protect us from the whisperer who tries to make our hearts feel bad — whether from jinn or from other people.',
    themes: {
      elementary: [
        'Allah is the Lord of all people.',
        'Sometimes bad thoughts try to enter our hearts.',
        'We ask Allah to keep us safe from these bad thoughts.',
      ],
      middle: [
        'Three names of Allah: Rabb, Malik, Ilah.',
        'The whisperer retreats when Allah is remembered.',
        'Whispers come from jinn AND from people.',
      ],
      high: [
        'Rabb (nurtures), Malik (authority), Ilah (worship) — three dimensions.',
        'Al-Khannas — the retreater who flees from Dhikr.',
        'Whispers come from jinn AND people (114:6).',
      ],
      adult: [
        'Three divine relations: Rububiyyah, Mulk, Uluhiyyah.',
        'Al-Waswas al-Khannas — the whisper that retreats from remembrance.',
        'Min al-jinnati wa-n-nas — full source spectrum of inner threat.',
        'Final word of the Quran: an-nās — the addressees.',
      ],
    },
    features: {
      elementary: ['Only 6 short verses.','The very last Surah of the Quran.'],
      middle: ['Three names of Allah in the first three verses.','Last word of the Quran is "people".'],
      high: ['Three dimensions of authority before refuge is sought.','Al-Khannas retreats when Allah is remembered.','Final words of the Quran point back to humanity.'],
      adult: ['Three-fold establishment of authority before asking refuge.','Form-pattern fa-ʿʿāl in Khannās: habitual retreat.','Final Quranic word: an-nās — a deliberate frame.'],
    },
    verses: [
      { n: 1, ar: 'قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ', latin: 'Qul aʿūdhu bi-rabbi n-nās', en: 'Say: I seek refuge in the Lord of mankind —' },
      { n: 2, ar: 'مَلِكِ ٱلنَّاسِ', latin: 'Maliki n-nās', en: 'The King of mankind —' },
      { n: 3, ar: 'إِلَٰهِ ٱلنَّاسِ', latin: 'Ilāhi n-nās', en: 'The God of mankind —' },
      { n: 4, ar: 'مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ', latin: 'Min sharri l-waswāsi l-khannās', en: 'From the evil of the retreating whisperer —' },
      { n: 5, ar: 'ٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ', latin: 'Alladhī yuwaswisu fī ṣudūri n-nās', en: 'Who whispers in the hearts of mankind —' },
      { n: 6, ar: 'مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ', latin: 'Mina l-jinnati wa n-nās', en: 'From among the jinn and mankind.' },
    ],
    vocab: [
      { ar: 'وَسْوَاس', en: 'The Whisperer', latin: 'Waswās', root: 'و س و س', rootRoman: 'W-S-W-S', meanings: ['Onomatopoeic — the word sounds like a whisper.','A subtle suggestion, not a command.'] },
      { ar: 'ٱلْخَنَّاس', en: 'The Retreater', latin: 'Al-Khannās', root: 'خ ن س', rootRoman: 'Kh-N-S', meanings: ['To shrink back, hide, retreat suddenly.','Retreats the moment Allah is remembered.'] },
      { ar: 'صُدُور', en: 'Hearts / Chests', latin: 'Ṣudūr', root: 'ص د ر', rootRoman: 'Ṣ-D-R', meanings: ['Plural of sadr — the chest, container of the heart.','Whispers go into the Sudoor — guard the heart.'] },
    ],
    didYouKnow: [
      { label: 'The Last Word of the Quran', ar: 'مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ', latin: 'Mina l-jinnati wa n-nās', en: 'From among the jinn and mankind.', source: 'An-Nas 114:6 — final verse of the Quran', note: 'Quran begins with "Alhamdulillah" and ends with "An-Nas" — from Creator to creation.' },
      { label: 'The Heart Hadith', ar: 'أَلَا وَإِنَّ فِي الْجَسَدِ مُضْغَةً إِذَا صَلَحَتْ صَلَحَ الْجَسَدُ كُلُّهُ ... أَلَا وَهِيَ الْقَلْبُ', latin: 'Alā wa inna fī l-jasadi muḍghatan ... alā wa hiya l-qalb', en: 'In the body is a piece of flesh — if sound, the whole body is sound. That is the heart.', source: 'Bukhari & Muslim (Mutafaq Alayh)', note: 'Explains why the whisper targets the Sudoor — heart is the command center.' },
    ],
    lifeApp: [
      { label: 'When a Whisper Comes', ar: 'وَإِمَّا يَنزَغَنَّكَ مِنَ ٱلشَّيْطَٰنِ نَزْغٌ فَٱسْتَعِذْ بِٱللَّهِ', latin: 'Wa immā yanzaghannaka mina sh-shayṭāni nazghun fastaʿidh billāh', en: 'If an impulse from Shaytan provokes you, seek refuge in Allah.', source: 'Al-Araf 7:200', points: ['Say it immediately — not after entertaining the thought.','Al-Khannas retreats from Dhikr.'] },
      { label: 'Recognizing Human Whispers', ar: 'مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ', latin: 'Mina l-jinnati wa-n-nās', en: 'From among the jinn and from people.', source: 'An-Nas 114:6', points: ['Not all whispers are unseen.','Discouraging voices, harmful content, bad advice — same response: Dhikr.'] },
    ],
    actions: [
      { tag: 'Tonight', title: 'The Bedtime Protection Routine', steps: ['Cup hands. Recite Ikhlas + Falaq + Nas. Blow. Wipe. ×3.','Source: Bukhari 5017.','Say: Bismika Allāhumma amūtu wa aḥyā before sleep.'] },
      { tag: 'This Week', title: 'Immediate Refuge When Whispers Come', steps: ['Every time a negative thought arrives — say Aʿūdhu billāhi mina sh-shayṭāni r-rajīm first.','Don’t entertain it. Don’t analyze it.','Notice the effect over the week.'] },
      { tag: 'Audit', title: 'Identify Human Whispers', steps: ['Find one source of consistent "human whispers" in your life.','Decide one concrete action: reduce, remove, or counter with Adhkar.','The Surah is a command to act, not just recite.'] },
    ],
    reflection: [
      { label: 'The Whispers You Face', ar: '', latin: '', en: '', source: 'An-Nas 114:5', prompt: 'Which whispers do you struggle with most — doubt, despair, arrogance, envy? How do you currently fight them?' },
      { label: 'Three Names, Three Relationships', ar: '', latin: '', en: '', source: 'An-Nas 114:1–3', prompt: 'Rabb, Malik, Ilah — which of these three is hardest for you to genuinely feel daily, and why?' },
      { label: 'The Quran Ends Here, With You', ar: 'مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ', latin: 'Mina l-jinnati wa-n-nās', en: 'From jinn and from people.', source: 'An-Nas 114:6 — final words of the Quran', prompt: 'What do you want your relationship with the Quran to look like, going forward from this moment?' },
    ],
    connections: {
      munasabah: [
        { with: 'Al-Falaq (113) — before', ar: '', en: 'Falaq covers external threats; Nas covers the whisper inside the heart.', ref: '', note: 'Together they form complete protection.' },
        { with: 'The Quran’s Opening and Closing', ar: 'ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ ↔ مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ', en: 'Praise to Allah, Lord of all worlds — from jinn and from people.', ref: 'Al-Fatihah 1:2 ↔ An-Nas 114:6', note: 'A perfect circle from Creator’s praise to creation’s refuge.' },
      ],
      themes: ['Al-Falaq (113)', 'Al-Fatihah (1)', 'Al-Baqarah 2:268', 'Ar-Raʿd 13:28', 'Ibrahim 14:22'],
    },
    quiz: [
      { q: "What does 'An-Nas' mean?", a: 'Mankind / People', opts: ['Mankind / People','The Star','The Dawn','Sincerity'] },
      { q: 'How many names of Allah appear in An-Nas verses 1–3?', a: 'Three — Rabb, Malik, Ilah', opts: ['Three — Rabb, Malik, Ilah','One','Two','Four'] },
      { q: 'Al-Khannas (the whisperer) retreats when you:', a: 'Remember Allah — make Dhikr', opts: ['Remember Allah — make Dhikr','Sleep','Eat','Run away'] },
      { q: 'An-Nas 114:6 says whispers come from:', a: 'Both jinn AND people', opts: ['Both jinn AND people','Only jinn','Only shaytan','Only people'] },
      { q: 'An-Nas is Surah number:', a: '114 — The Last Surah', opts: ['114 — The Last Surah','113','112','110'] },
      { q: 'The last word of the entire Quran is:', a: 'An-Nas (People)', opts: ['An-Nas (People)','Allah','Raheem','Asr'] },
    ],
  },
};

export const hasFullContent = (n) => CONTENT[n] !== undefined;
export const getContent = (n) => CONTENT[n] || null;
