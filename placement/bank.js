// اختبار تحديد المستوى · Arabic Placement Test — question bank
// Levels follow the CEFR (0 = Pre-A1 … 5 = C1). Each item measures one skill and one sub-skill (tag).
// s: skill (script | vocab | grammar | reading | usage) · t: tag · i: instruction key or {en,fr} · q: Arabic stem
// o: options (the first one is the correct answer; options are shuffled on screen) · p: reading passage id
// Prepared by أحمد بن سالم.
(function () {
  var I = {
    fill:    { en: 'Choose the word that completes the sentence.', fr: 'Choisissez le mot qui complète la phrase.' },
    fillS:   { en: 'Choose the correct form to complete the sentence.', fr: 'Choisissez la forme correcte pour compléter la phrase.' },
    meaning: { en: 'What does this word mean?', fr: 'Que signifie ce mot ?' },
    close:   { en: 'Choose the closest meaning of the underlined words.', fr: 'Choisissez le sens le plus proche des mots soulignés.' },
    correct: { en: 'Choose the correct sentence.', fr: 'Choisissez la phrase correcte.' },
    spell:   { en: 'Choose the correct spelling.', fr: 'Choisissez l’orthographe correcte.' },
    reply:   { en: 'Choose the best reply.', fr: 'Choisissez la meilleure réponse.' },
    read:    { en: 'Read the text, then answer.', fr: 'Lisez le texte, puis répondez.' }
  };

  var SKILLS = {
    script:  { en: 'Script & spelling', fr: 'Écriture et orthographe', ar: 'الكتابة والإملاء' },
    vocab:   { en: 'Vocabulary', fr: 'Vocabulaire', ar: 'المفردات' },
    grammar: { en: 'Grammar & structures', fr: 'Grammaire et structures', ar: 'القواعد والتراكيب' },
    reading: { en: 'Reading comprehension', fr: 'Compréhension écrite', ar: 'فهم المقروء' },
    usage:   { en: 'Language in situations', fr: 'La langue en situation', ar: 'اللغة في المواقف' }
  };

  // sub-skills: name, and the harbour of مرافئ العربية that trains it
  var TAGS = {
    letters:   { en: 'Recognising the letters', fr: 'Reconnaître les lettres', ar: 'تمييز الحروف', go: 'sounds' },
    vowels:    { en: 'Reading short vowels (ḥarakāt)', fr: 'Lire les voyelles brèves (ḥarakāt)', ar: 'قراءة الحركات', go: 'sounds' },
    joining:   { en: 'Joining letters in writing', fr: 'Lier les lettres à l’écrit', ar: 'وصل الحروف', go: 'guide' },
    sunmoon:   { en: 'Sun and moon letters after «ال»', fr: 'Lettres solaires et lunaires après «ال»', ar: 'اللام الشمسية والقمرية', go: 'sounds' },
    spelling:  { en: 'Spelling: tā’ marbūṭa, alif maqṣūra, hamza', fr: 'Orthographe : tā’ marbūṭa, alif maqṣūra, hamza', ar: 'الإملاء: التاء المربوطة والألف والهمزة', go: 'dictation' },
    basicw:    { en: 'Everyday words', fr: 'Mots de tous les jours', ar: 'كلمات الحياة اليومية', go: 'common' },
    numbers:   { en: 'Numbers', fr: 'Les nombres', ar: 'الأعداد', go: 'vocab' },
    time:      { en: 'Days and time', fr: 'Les jours et le temps', ar: 'الأيام والوقت', go: 'vocab' },
    places:    { en: 'Places and services', fr: 'Lieux et services', ar: 'الأماكن والخدمات', go: 'vocab' },
    opposites: { en: 'Opposites and synonyms', fr: 'Contraires et synonymes', ar: 'الأضداد والمترادفات', go: 'vocab' },
    collocate: { en: 'Words that go together', fr: 'Les mots qui vont ensemble', ar: 'تلازم الكلمات', go: 'vocab' },
    roots:     { en: 'Roots and word patterns', fr: 'Racines et schèmes', ar: 'الجذور والأوزان', go: 'vocab' },
    advvocab:  { en: 'Advanced vocabulary', fr: 'Vocabulaire avancé', ar: 'المفردات المتقدمة', go: 'stories' },
    idioms:    { en: 'Idioms and proverbs', fr: 'Expressions et proverbes', ar: 'التعابير والأمثال', go: 'poetry' },
    figure:    { en: 'Figurative language', fr: 'Langage figuré', ar: 'الأسلوب البلاغي', go: 'poetry' },
    demo:      { en: 'This / that and gender', fr: 'Démonstratifs et genre', ar: 'أسماء الإشارة والتذكير والتأنيث', go: 'builder' },
    pronouns:  { en: 'Pronouns', fr: 'Les pronoms', ar: 'الضمائر', go: 'builder' },
    agree:     { en: 'Agreement (gender and number)', fr: 'L’accord (genre et nombre)', ar: 'المطابقة في التذكير والعدد', go: 'builder' },
    preps:     { en: 'Prepositions', fr: 'Les prépositions', ar: 'حروف الجر', go: 'builder' },
    past:      { en: 'The past tense', fr: 'Le passé', ar: 'الفعل الماضي', go: 'builder' },
    present:   { en: 'The present tense and its persons', fr: 'Le présent et ses personnes', ar: 'الفعل المضارع وتصريفه', go: 'builder' },
    future:    { en: 'The future', fr: 'Le futur', ar: 'المستقبل', go: 'builder' },
    idafa:     { en: 'The iḍāfa (possession)', fr: 'L’iḍāfa (annexion)', ar: 'الإضافة', go: 'builder' },
    dual:      { en: 'The dual', fr: 'Le duel', ar: 'المثنى', go: 'builder' },
    negation:  { en: 'Negation', fr: 'La négation', ar: 'النفي', go: 'builder' },
    kana:      { en: 'كان and إنّ and their sisters', fr: 'كان et إنّ et leurs sœurs', ar: 'كان وإنّ وأخواتهما', go: 'irab' },
    relative:  { en: 'Relative pronouns', fr: 'Les pronoms relatifs', ar: 'الأسماء الموصولة', go: 'builder' },
    moods:     { en: 'Verb moods (after أنْ and لمْ)', fr: 'Les modes du verbe (après أنْ et لمْ)', ar: 'نصب المضارع وجزمه', go: 'irab' },
    numagree:  { en: 'Numbers with nouns', fr: 'Les nombres avec les noms', ar: 'العدد والمعدود', go: 'irab' },
    passive:   { en: 'The passive', fr: 'Le passif', ar: 'المبني للمجهول', go: 'irab' },
    condition: { en: 'Conditional sentences', fr: 'Les phrases conditionnelles', ar: 'أسلوب الشرط', go: 'irab' },
    accus:     { en: 'Accusative roles (ḥāl, purpose, exception)', fr: 'Les cas d’accusatif (ḥāl, but, exception)', ar: 'المنصوبات: الحال والمفعول لأجله والاستثناء', go: 'irab' },
    caseends:  { en: 'Case endings in detail', fr: 'Les désinences casuelles en détail', ar: 'علامات الإعراب الدقيقة', go: 'irab' },
    greet:     { en: 'Greetings and polite phrases', fr: 'Salutations et formules de politesse', ar: 'التحية وعبارات المجاملة', go: 'talk' },
    asking:    { en: 'Asking questions', fr: 'Poser des questions', ar: 'السؤال وأدواته', go: 'talk' },
    situation: { en: 'Everyday situations', fr: 'Situations de la vie courante', ar: 'مواقف الحياة اليومية', go: 'talk' },
    connect:   { en: 'Linking ideas (connectors)', fr: 'Lier les idées (connecteurs)', ar: 'أدوات الربط', go: 'reading' },
    register:  { en: 'Formal and informal Arabic', fr: 'Arabe soutenu et familier', ar: 'الفصحى والعامية ومستوى الخطاب', go: 'talk' },
    rdetail:   { en: 'Finding details in a text', fr: 'Repérer les détails d’un texte', ar: 'استخراج التفاصيل', go: 'reading' },
    rmain:     { en: 'Main idea of a text', fr: 'L’idée principale d’un texte', ar: 'الفكرة الرئيسة', go: 'reading' },
    rinfer:    { en: 'Reading between the lines', fr: 'Lire entre les lignes', ar: 'الاستنتاج من النص', go: 'reading' },
    rword:     { en: 'Meaning from context', fr: 'Le sens par le contexte', ar: 'معنى الكلمة من السياق', go: 'reading' }
  };

  var PASSAGES = {
    p1: 'اِسْمِي سَالِمٌ. أَسْكُنُ فِي جُدَّةَ، وَأَعْمَلُ مُعَلِّماً فِي مَدْرَسَةٍ قَرِيبَةٍ مِنَ الْبَحْرِ. أُحِبُّ الْقِرَاءَةَ وَالسِّبَاحَةَ.',
    p2: 'وَصَلَتْ مَرْيَمُ إِلَى الْمَطَارِ مُتَأَخِّرَةً، فَقَدْ كَانَ الطَّرِيقُ مُزْدَحِماً. رَكَضَتْ إِلَى الْبَوَّابَةِ، لٰكِنَّ الطَّائِرَةَ كَانَتْ قَدْ أَقْلَعَتْ. اِشْتَرَتْ تَذْكِرَةً جَدِيدَةً، وَسَافَرَتْ فِي الْيَوْمِ التَّالِي.',
    p3: 'لَيْسَتِ النَّخْلَةُ مُجَرَّدَ شَجَرَةٍ فِي حَيَاةِ أَهْلِ الْجَزِيرَةِ الْعَرَبِيَّةِ؛ فَقَدْ أَكَلُوا ثَمَرَهَا، وَبَنَوْا بُيُوتَهُمْ مِنْ جُذُوعِهَا، وَصَنَعُوا مِنْ سَعَفِهَا الْحُصُرَ وَالسِّلَالَ. وَلِذٰلِكَ ظَلَّتِ النَّخْلَةُ رَمْزاً لِلْكَرَمِ وَالصَّبْرِ حَتَّى الْيَوْمِ.',
    p4: 'يَرَى كَثِيرٌ مِنَ الْبَاحِثِينَ أَنَّ تَعَلُّمَ لُغَةٍ ثَانِيَةٍ لَا يَقْتَصِرُ أَثَرُهُ عَلَى التَّوَاصُلِ، بَلْ يَمْتَدُّ إِلَى طَرِيقَةِ التَّفْكِيرِ نَفْسِهَا؛ إِذْ يَعْتَادُ الْمُتَعَلِّمُ النَّظَرَ إِلَى الْفِكْرَةِ الْوَاحِدَةِ مِنْ أَكْثَرَ مِنْ زَاوِيَةٍ. غَيْرَ أَنَّ هٰذَا الْأَثَرَ لَا يَظْهَرُ إِلَّا مَعَ الْمُمَارَسَةِ الطَّوِيلَةِ، لَا بِحِفْظِ الْقَوَاعِدِ وَحْدَهُ.',
    p5: 'لَمْ يَكُنِ ابْنُ بَطُّوطَةَ أَوَّلَ رَحَّالَةٍ عَرَبِيٍّ، غَيْرَ أَنَّ رِحْلَتَهُ اكْتَسَبَتْ مَكَانَتَهَا مِنِ اتِّسَاعِ رُقْعَتِهَا وَطُولِ مُدَّتِهَا مَعاً؛ فَقَدْ قَضَى قُرَابَةَ ثَلَاثِينَ عَاماً مُتَنَقِّلاً بَيْنَ الْمَغْرِبِ وَالصِّينِ. وَمِمَّا يَسْتَوْقِفُ الْقَارِئَ أَنَّهُ لَمْ يُدَوِّنْ رِحْلَتَهُ بِيَدِهِ، بَلْ أَمْلَاهَا عَلَى ابْنِ جُزَيٍّ بَعْدَ عَوْدَتِهِ، فَامْتَزَجَتْ فِيهَا ذَاكِرَةُ الرَّحَّالَةِ بِأُسْلُوبِ الْكَاتِبِ.'
  };

  var B = [
    // ───────── Level 0 · Pre-A1 ─────────
    { l: 0, s: 'script', t: 'letters', i: { en: 'Which sound does this letter make?', fr: 'Quel son fait cette lettre ?' }, q: 'ب', o: ['b', 't', 'n', 'th'], latin: true },
    { l: 0, s: 'script', t: 'letters', i: { en: 'Which word begins with the letter «م»?', fr: 'Quel mot commence par la lettre «م» ?' }, q: '', o: ['مَاءٌ', 'بَابٌ', 'نُورٌ', 'لَيْلٌ'] },
    { l: 0, s: 'script', t: 'vowels', i: { en: 'How is this word read?', fr: 'Comment se lit ce mot ?' }, q: 'كَتَبَ', o: ['kataba', 'kutiba', 'kitāb', 'kutub'], latin: true },
    { l: 0, s: 'script', t: 'joining', i: { en: 'The letters ك ت ا ب make one word. Which is written correctly?', fr: 'Les lettres ك ت ا ب forment un mot. Lequel est bien écrit ?' }, q: '', o: ['كتاب', 'ك تاب', 'كتا ب', 'كت اب'] },
    { l: 0, s: 'script', t: 'joining', i: { en: 'Which letter never joins the letter after it?', fr: 'Quelle lettre ne se lie jamais à la lettre suivante ?' }, q: '', o: ['د', 'ب', 'س', 'م'] },
    { l: 0, s: 'vocab', t: 'basicw', i: I.meaning, q: 'بَيْتٌ', o: [{ en: 'house', fr: 'maison' }, { en: 'door', fr: 'porte' }, { en: 'girl', fr: 'fille' }, { en: 'school', fr: 'école' }] },
    { l: 0, s: 'vocab', t: 'basicw', i: { en: 'Which word means “book”?', fr: 'Quel mot signifie « livre » ?' }, q: '', o: ['كِتَابٌ', 'قَلَمٌ', 'بَابٌ', 'وَلَدٌ'] },
    { l: 0, s: 'vocab', t: 'numbers', i: { en: 'Which number is this?', fr: 'Quel est ce nombre ?' }, q: 'ثَلَاثَةٌ', o: ['3', '2', '5', '8'], latin: true },
    { l: 0, s: 'grammar', t: 'demo', i: I.correct, q: '', o: ['هٰذَا كِتَابٌ.', 'هٰذِهِ كِتَابٌ.', 'هٰذَا سَيَّارَةٌ.', 'هٰذِهِ قَلَمٌ.'] },
    { l: 0, s: 'usage', t: 'greet', i: { en: 'Someone greets you like this. What do you answer?', fr: 'Quelqu’un vous salue ainsi. Que répondez-vous ?' }, q: 'السَّلَامُ عَلَيْكُمْ', o: ['وَعَلَيْكُمُ السَّلَامُ', 'مَعَ السَّلَامَةِ', 'شُكْراً', 'عَفْواً'] },
    { l: 0, s: 'usage', t: 'greet', i: { en: 'How do you say “Thank you”?', fr: 'Comment dit-on « Merci » ?' }, q: '', o: ['شُكْراً', 'مِنْ فَضْلِكَ', 'نَعَمْ', 'لَا'] },

    // ───────── Level 1 · A1 ─────────
    { l: 1, s: 'grammar', t: 'pronouns', i: { en: 'Fill the blank with the right pronoun: “She is a student.”', fr: 'Complétez avec le bon pronom : « Elle est étudiante. »' }, q: 'ـــــ طَالِبَةٌ.', o: ['هِيَ', 'هُوَ', 'أَنْتَ', 'نَحْنُ'] },
    { l: 1, s: 'grammar', t: 'agree', i: { en: 'Complete: “The house is big.”', fr: 'Complétez : « La maison est grande. »' }, q: 'الْبَيْتُ ـــــ.', o: ['كَبِيرٌ', 'كَبِيرَةٌ', 'الْكَبِيرُ', 'كِبَارٌ'] },
    { l: 1, s: 'grammar', t: 'agree', i: { en: 'Complete: “The car is beautiful.”', fr: 'Complétez : « La voiture est belle. »' }, q: 'السَّيَّارَةُ ـــــ.', o: ['جَمِيلَةٌ', 'جَمِيلٌ', 'جَمِيلَاتٌ', 'الْجَمِيلَةُ'] },
    { l: 1, s: 'grammar', t: 'pronouns', i: { en: 'How do you say “my book”?', fr: 'Comment dit-on « mon livre » ?' }, q: '', o: ['كِتَابِي', 'كِتَابُكَ', 'كِتَابُهُ', 'كُتُبُهُمْ'] },
    { l: 1, s: 'grammar', t: 'preps', i: { en: 'Complete: “The pen is on the table.”', fr: 'Complétez : « Le stylo est sur la table. »' }, q: 'الْقَلَمُ ـــــ الطَّاوِلَةِ.', o: ['عَلَى', 'تَحْتَ', 'مِنْ', 'إِلَى'] },
    { l: 1, s: 'vocab', t: 'basicw', i: { en: 'Which word is a member of the family?', fr: 'Quel mot désigne un membre de la famille ?' }, q: '', o: ['أُخْتٌ', 'نَافِذَةٌ', 'شَارِعٌ', 'طَعَامٌ'] },
    { l: 1, s: 'vocab', t: 'time', i: { en: 'Which day comes after this one?', fr: 'Quel jour vient après celui-ci ?' }, q: 'الْأَحَدُ', o: ['الِاثْنَيْنِ', 'السَّبْتُ', 'الْجُمُعَةُ', 'الْخَمِيسُ'] },
    { l: 1, s: 'usage', t: 'asking', i: I.reply, q: 'كَيْفَ حَالُكَ؟', o: ['بِخَيْرٍ، الْحَمْدُ لِلّٰهِ.', 'اِسْمِي أَحْمَدُ.', 'مِنَ السُّعُودِيَّةِ.', 'فِي الْبَيْتِ.'] },
    { l: 1, s: 'usage', t: 'asking', i: { en: 'You want to know the price of something. What do you ask?', fr: 'Vous voulez connaître le prix d’un article. Que demandez-vous ?' }, q: '', o: ['بِكَمْ هٰذَا؟', 'أَيْنَ هٰذَا؟', 'مَنْ هٰذَا؟', 'مَتَى هٰذَا؟'] },
    { l: 1, s: 'reading', t: 'rdetail', p: 'p1', i: { en: 'Where does Salim live?', fr: 'Où habite Salim ?' }, q: '', o: ['فِي جُدَّةَ', 'فِي الرِّيَاضِ', 'فِي مَكَّةَ', 'فِي الْمَدِينَةِ'] },
    { l: 1, s: 'reading', t: 'rdetail', p: 'p1', i: { en: 'What is Salim’s job?', fr: 'Quel est le métier de Salim ?' }, q: '', o: ['مُعَلِّمٌ', 'طَالِبٌ', 'طَبِيبٌ', 'صَيَّادٌ'] },
    { l: 1, s: 'script', t: 'sunmoon', i: { en: 'In which word is the «ل» of «ال» NOT pronounced?', fr: 'Dans quel mot le «ل» de «ال» ne se prononce-t-il PAS ?' }, q: '', o: ['الشَّمْسُ', 'الْقَمَرُ', 'الْبَابُ', 'الْكِتَابُ'] },
    { l: 1, s: 'script', t: 'spelling', i: { en: 'Choose the correct spelling of “school”.', fr: 'Choisissez l’orthographe correcte de « école ».' }, q: '', o: ['مَدْرَسَةٌ', 'مَدْرَسَتٌ', 'مَدْرَسَهٌ', 'مَدَرْسَةٌ'] },

    // ───────── Level 2 · A2 ─────────
    { l: 2, s: 'grammar', t: 'past', i: { en: 'Complete: “Yesterday I went to the market.”', fr: 'Complétez : « Hier, je suis allé au marché. »' }, q: 'أَمْسِ ـــــ إِلَى السُّوقِ.', o: ['ذَهَبْتُ', 'أَذْهَبُ', 'سَأَذْهَبُ', 'اِذْهَبْ'] },
    { l: 2, s: 'grammar', t: 'present', i: I.fillS, q: 'الطُّلَّابُ ـــــ الدَّرْسَ الْآنَ.', o: ['يَكْتُبُونَ', 'يَكْتُبُ', 'تَكْتُبُ', 'نَكْتُبُ'] },
    { l: 2, s: 'grammar', t: 'future', i: { en: 'Which sentence means “Tomorrow I will travel”?', fr: 'Quelle phrase signifie « Demain, je voyagerai » ?' }, q: '', o: ['سَأُسَافِرُ غَداً.', 'سَافَرْتُ غَداً.', 'أُسَافِرُ أَمْسِ.', 'سَافِرْ غَداً.'] },
    { l: 2, s: 'grammar', t: 'idafa', i: { en: 'How do you say “the door of the house”?', fr: 'Comment dit-on « la porte de la maison » ?' }, q: '', o: ['بَابُ الْبَيْتِ', 'الْبَابُ الْبَيْتُ', 'بَابٌ الْبَيْتِ', 'الْبَابُ بَيْتٍ'] },
    { l: 2, s: 'grammar', t: 'dual', i: { en: 'Complete: “In the classroom there are two students.”', fr: 'Complétez : « Dans la classe, il y a deux étudiants. »' }, q: 'فِي الْفَصْلِ ـــــ.', o: ['طَالِبَانِ', 'طَالِبٌ', 'طُلَّابٌ', 'طَالِبَيْنِ'] },
    { l: 2, s: 'grammar', t: 'negation', i: { en: 'Which sentence means “I don’t drink coffee”?', fr: 'Quelle phrase signifie « Je ne bois pas de café » ?' }, q: '', o: ['لَا أَشْرَبُ الْقَهْوَةَ.', 'لَيْسَ أَشْرَبُ الْقَهْوَةَ.', 'لَمْ أَشْرَبُ الْقَهْوَةَ.', 'لَنْ أَشْرَبُ الْقَهْوَةَ.'] },
    { l: 2, s: 'vocab', t: 'places', i: { en: 'Which word means “hospital”?', fr: 'Quel mot signifie « hôpital » ?' }, q: '', o: ['مُسْتَشْفًى', 'مَطْعَمٌ', 'مَطَارٌ', 'مَكْتَبَةٌ'] },
    { l: 2, s: 'vocab', t: 'opposites', i: { en: 'What is the opposite of this word?', fr: 'Quel est le contraire de ce mot ?' }, q: 'رَخِيصٌ', o: ['غَالٍ', 'قَدِيمٌ', 'صَغِيرٌ', 'قَرِيبٌ'] },
    { l: 2, s: 'vocab', t: 'collocate', i: I.fill, q: 'أُرِيدُ أَنْ ـــــ صُورَةً لِلْبَحْرِ.', o: ['أَلْتَقِطَ', 'أَشْرَبَ', 'أَسْكُنَ', 'أَلْبَسَ'] },
    { l: 2, s: 'usage', t: 'situation', i: { en: 'You are in a restaurant. Which sentence fits best?', fr: 'Vous êtes au restaurant. Quelle phrase convient le mieux ?' }, q: '', o: ['أُرِيدُ قَائِمَةَ الطَّعَامِ، مِنْ فَضْلِكَ.', 'أَيْنَ مَحَطَّةُ الْقِطَارِ؟', 'كَمْ عُمْرُكَ؟', 'مَتَى تَبْدَأُ الْمُحَاضَرَةُ؟'] },
    { l: 2, s: 'reading', t: 'rdetail', p: 'p2', i: { en: 'Why was Maryam late?', fr: 'Pourquoi Maryam était-elle en retard ?' }, q: '', o: ['لِأَنَّ الطَّرِيقَ كَانَ مُزْدَحِماً', 'لِأَنَّهَا نَامَتْ طَوِيلاً', 'لِأَنَّ الطَّائِرَةَ تَأَخَّرَتْ', 'لِأَنَّهَا نَسِيَتِ التَّذْكِرَةَ'] },
    { l: 2, s: 'reading', t: 'rdetail', p: 'p2', i: { en: 'When did Maryam travel?', fr: 'Quand Maryam a-t-elle voyagé ?' }, q: '', o: ['فِي الْيَوْمِ التَّالِي', 'فِي الْيَوْمِ نَفْسِهِ', 'بَعْدَ أُسْبُوعٍ', 'لَمْ تُسَافِرْ'] },
    { l: 2, s: 'script', t: 'spelling', i: { en: 'Choose the correct spelling of “he walked”.', fr: 'Choisissez l’orthographe correcte de « il a marché ».' }, q: '', o: ['مَشَى', 'مَشَا', 'مَشِيَ', 'مَشَءَ'] },

    // ───────── Level 3 · B1 ─────────
    { l: 3, s: 'grammar', t: 'kana', i: I.fillS, q: 'كَانَ الْجَوُّ ـــــ أَمْسِ.', o: ['جَمِيلاً', 'جَمِيلٌ', 'جَمِيلٍ', 'الْجَمِيلُ'] },
    { l: 3, s: 'grammar', t: 'kana', i: I.fillS, q: 'إِنَّ ـــــ نُورٌ.', o: ['الْعِلْمَ', 'الْعِلْمُ', 'الْعِلْمِ', 'عِلْمٌ'] },
    { l: 3, s: 'grammar', t: 'relative', i: I.fill, q: 'هٰذِهِ هِيَ الطَّالِبَةُ ـــــ فَازَتْ بِالْجَائِزَةِ.', o: ['الَّتِي', 'الَّذِي', 'الَّذِينَ', 'اللَّذَانِ'] },
    { l: 3, s: 'grammar', t: 'moods', i: I.fillS, q: 'أُرِيدُ أَنْ ـــــ الْعَرَبِيَّةَ.', o: ['أَتَعَلَّمَ', 'أَتَعَلَّمُ', 'تَعَلَّمْتُ', 'تَعَلُّمٌ'] },
    { l: 3, s: 'grammar', t: 'moods', i: I.fillS, q: 'لَمْ ـــــ الْوَاجِبَ بَعْدُ.', o: ['أَكْتُبْ', 'أَكْتُبُ', 'كَتَبْتُ', 'أَكْتُبَ'] },
    { l: 3, s: 'grammar', t: 'agree', i: I.fillS, q: 'هٰذِهِ الْكُتُبُ ـــــ.', o: ['مُفِيدَةٌ', 'مُفِيدُونَ', 'مُفِيدَانِ', 'مُفِيدَاتٌ'] },
    { l: 3, s: 'grammar', t: 'numagree', i: { en: 'Complete: “In the classroom there are five students.”', fr: 'Complétez : « Dans la classe, il y a cinq étudiants. »' }, q: 'فِي الْفَصْلِ ـــــ طُلَّابٍ.', o: ['خَمْسَةُ', 'خَمْسُ', 'خَمْسُونَ', 'خَامِسُ'] },
    { l: 3, s: 'vocab', t: 'opposites', i: I.close, q: '<u>اِسْتَمْتَعْنَا</u> بِالرِّحْلَةِ كَثِيراً.', o: ['فَرِحْنَا', 'تَعِبْنَا', 'تَأَخَّرْنَا', 'اِخْتَلَفْنَا'] },
    { l: 3, s: 'vocab', t: 'roots', i: { en: 'Which word, from the root د ر س, means “the place where one studies”?', fr: 'Quel mot de la racine د ر س désigne « le lieu où l’on étudie » ?' }, q: '', o: ['مَدْرَسَةٌ', 'دَارِسٌ', 'دُرُوسٌ', 'مُدَرِّسٌ'] },
    { l: 3, s: 'usage', t: 'situation', i: { en: 'You arrive late to a meeting. What do you say?', fr: 'Vous arrivez en retard à une réunion. Que dites-vous ?' }, q: '', o: ['أَعْتَذِرُ عَنِ التَّأَخُّرِ.', 'أَشْكُرُكَ عَلَى التَّأَخُّرِ.', 'مَبْرُوكٌ عَلَى التَّأَخُّرِ.', 'تَفَضَّلْ بِالتَّأَخُّرِ.'] },
    { l: 3, s: 'reading', t: 'rdetail', p: 'p3', i: { en: 'What did people make mats and baskets from?', fr: 'Avec quoi fabriquait-on les nattes et les paniers ?' }, q: '', o: ['مِنَ السَّعَفِ', 'مِنَ الْجُذُوعِ', 'مِنَ الثَّمَرِ', 'مِنَ الْجُذُورِ'] },
    { l: 3, s: 'reading', t: 'rmain', p: 'p3', i: { en: 'What is the main idea of the text?', fr: 'Quelle est l’idée principale du texte ?' }, q: '', o: ['أَهَمِّيَّةُ النَّخْلَةِ فِي حَيَاةِ النَّاسِ', 'طَرِيقَةُ زِرَاعَةِ النَّخْلِ', 'أَنْوَاعُ التُّمُورِ', 'بِنَاءُ الْبُيُوتِ الْحَدِيثَةِ'] },
    { l: 3, s: 'script', t: 'spelling', i: { en: 'Which word begins with a hamza that is always pronounced (hamzat al-qaṭ‘)?', fr: 'Quel mot commence par une hamza toujours prononcée (hamzat al-qaṭ‘) ?' }, q: '', o: ['أَكْرَمَ', 'اِسْتَخْرَجَ', 'اِنْطَلَقَ', 'اِبْنٌ'] },

    // ───────── Level 4 · B2 ─────────
    { l: 4, s: 'grammar', t: 'passive', i: { en: 'Complete: “The door was opened with the key.”', fr: 'Complétez : « La porte a été ouverte avec la clé. »' }, q: 'ـــــ الْبَابُ بِالْمِفْتَاحِ.', o: ['فُتِحَ', 'فَتَحَ', 'اِفْتَحْ', 'فَاتِحٌ'] },
    { l: 4, s: 'grammar', t: 'condition', i: I.fillS, q: 'إِنْ تَجْتَهِدْ ـــــ.', o: ['تَنْجَحْ', 'تَنْجَحُ', 'تَنْجَحَ', 'تَنْجَحِينَ'] },
    { l: 4, s: 'grammar', t: 'accus', i: I.fillS, q: 'عَادَ الْجُنْدِيُّ إِلَى بَيْتِهِ ـــــ.', o: ['مُنْتَصِراً', 'مُنْتَصِرٌ', 'مُنْتَصِرٍ', 'الْمُنْتَصِرُ'] },
    { l: 4, s: 'grammar', t: 'accus', i: I.fillS, q: 'وَقَفَ الطُّلَّابُ ـــــ لِمُعَلِّمِهِمْ.', o: ['اِحْتِرَاماً', 'اِحْتِرَامٌ', 'اِحْتِرَامِ', 'الِاحْتِرَامُ'] },
    { l: 4, s: 'grammar', t: 'accus', i: I.fillS, q: 'حَضَرَ الطُّلَّابُ إِلَّا ـــــ.', o: ['خَالِداً', 'خَالِدٌ', 'خَالِدٍ', 'خَالِدُ'] },
    { l: 4, s: 'vocab', t: 'idioms', i: { en: 'What does this expression mean?', fr: 'Que signifie cette expression ?' }, q: 'يَجْرِي الْعَمَلُ <u>عَلَى قَدَمٍ وَسَاقٍ</u>.', o: ['بِجِدٍّ وَنَشَاطٍ', 'بِبُطْءٍ شَدِيدٍ', 'مَشْياً عَلَى الْأَقْدَامِ', 'بَعْدَ تَرَدُّدٍ طَوِيلٍ'] },
    { l: 4, s: 'vocab', t: 'advvocab', i: I.close, q: '<u>تَفَاقَمَتِ</u> الْمُشْكِلَةُ.', o: ['اِزْدَادَتْ سُوءاً', 'اِنْتَهَتْ', 'ظَهَرَتْ فَجْأَةً', 'تَكَرَّرَتْ'] },
    { l: 4, s: 'usage', t: 'connect', i: I.fill, q: 'دَرَسَ كَثِيراً، ـــــ لَمْ يَنْجَحْ.', o: ['وَمَعَ ذٰلِكَ', 'لِذٰلِكَ', 'لِأَنَّهُ', 'كَيْ'] },
    { l: 4, s: 'usage', t: 'register', i: { en: 'Which opening suits a formal letter to a university dean?', fr: 'Quelle formule convient à une lettre officielle au doyen d’une université ?' }, q: '', o: ['سَعَادَةَ الْعَمِيدِ الْمُحْتَرَمِ، تَحِيَّةً طَيِّبَةً، وَبَعْدُ:', 'يَا صَاحِبِي، كَيْفَكَ؟', 'أَهْلَيْنِ يَا عَمِيدُ!', 'هَلَا وَاللّٰهِ!'] },
    { l: 4, s: 'reading', t: 'rdetail', p: 'p4', i: { en: 'According to the text, learning a second language reaches…', fr: 'Selon le texte, l’apprentissage d’une seconde langue atteint…' }, q: '', o: ['طَرِيقَةَ التَّفْكِيرِ', 'سُرْعَةَ الْكِتَابَةِ', 'حِفْظَ الْقَوَاعِدِ', 'التَّوَاصُلَ فَقَطْ'] },
    { l: 4, s: 'reading', t: 'rinfer', p: 'p4', i: { en: 'When does this effect appear?', fr: 'Quand cet effet apparaît-il ?' }, q: '', o: ['مَعَ الْمُمَارَسَةِ الطَّوِيلَةِ', 'بِحِفْظِ الْقَوَاعِدِ', 'مُنْذُ الْيَوْمِ الْأَوَّلِ', 'عِنْدَ السَّفَرِ'] },
    { l: 4, s: 'reading', t: 'rword', p: 'p4', i: { en: 'In the text, «غَيْرَ أَنَّ» means…', fr: 'Dans le texte, «غَيْرَ أَنَّ» signifie…' }, q: '', o: ['لٰكِنَّ', 'لِأَنَّ', 'كَمَا أَنَّ', 'حَتَّى'] },

    // ───────── Level 5 · C1 ─────────
    { l: 5, s: 'grammar', t: 'numagree', i: I.fillS, q: 'اِشْتَرَيْتُ عِشْرِينَ ـــــ.', o: ['كِتَاباً', 'كُتُباً', 'كِتَابٍ', 'كُتُبٍ'] },
    { l: 5, s: 'grammar', t: 'caseends', i: I.fillS, q: 'لَا ـــــ فِي الدَّارِ.', o: ['رَجُلَ', 'رَجُلٌ', 'رَجُلاً', 'رَجُلٍ'] },
    { l: 5, s: 'grammar', t: 'caseends', i: I.correct, q: '', o: ['مَرَرْتُ بِمَسَاجِدَ كَثِيرَةٍ.', 'مَرَرْتُ بِمَسَاجِدٍ كَثِيرَةٍ.', 'مَرَرْتُ بِمَسَاجِدُ كَثِيرَةٌ.', 'مَرَرْتُ بِمَسَاجِدِ كَثِيرَةٍ.'] },
    { l: 5, s: 'grammar', t: 'caseends', i: I.fillS, q: 'رَأَيْتُ ـــــ مُحَمَّدٍ.', o: ['أَخَا', 'أَخُو', 'أَخِي', 'أَخٌ'] },
    { l: 5, s: 'vocab', t: 'figure', i: { en: 'Which sentence uses a metaphor?', fr: 'Quelle phrase contient une métaphore ?' }, q: '', o: ['طَارَ الْخَبَرُ فِي الْمَدِينَةِ.', 'وَصَلَ الْخَبَرُ إِلَى الْمَدِينَةِ.', 'سَمِعَ النَّاسُ الْخَبَرَ.', 'الْخَبَرُ صَحِيحٌ.'] },
    { l: 5, s: 'vocab', t: 'idioms', i: { en: 'What does this proverb mean?', fr: 'Que signifie ce proverbe ?' }, q: 'سَبَقَ السَّيْفُ الْعَذَلَ.', o: ['فَاتَ وَقْتُ اللَّوْمِ بَعْدَ وُقُوعِ الْأَمْرِ', 'السُّرْعَةُ خَيْرٌ مِنَ التَّأَنِّي', 'الشَّجَاعَةُ قَبْلَ الْحِكْمَةِ', 'السَّيْفُ أَقْوَى مِنَ الْكَلِمَةِ'] },
    { l: 5, s: 'vocab', t: 'advvocab', i: { en: 'Choose the most precise word.', fr: 'Choisissez le mot le plus précis.' }, q: 'ـــــ الْبَاحِثُ فِي الْمَخْطُوطَاتِ الْقَدِيمَةِ سَنَوَاتٍ حَتَّى خَرَجَ بِنَتِيجَتِهِ.', o: ['نَقَّبَ', 'نَظَرَ', 'مَرَّ', 'رَمَى'] },
    { l: 5, s: 'usage', t: 'register', i: { en: 'This sentence is colloquial. Which is its correct formal (Fuṣḥā) version?', fr: 'Cette phrase est dialectale. Quelle est sa version correcte en arabe standard (fuṣḥā) ?' }, q: 'مَا قَدَرْتُ أَجِي أَمْسِ.', o: ['لَمْ أَتَمَكَّنْ مِنَ الْحُضُورِ أَمْسِ.', 'مَا قَدَرْتُ أَحْضُرُ أَمْسِ.', 'لَمْ أَقْدِرُ أَجِيءُ أَمْسِ.', 'مَا تَمَكَّنْتُ أَجِي أَمْسِ.'] },
    { l: 5, s: 'reading', t: 'rmain', p: 'p5', i: { en: 'What gave Ibn Battuta’s journey its special standing?', fr: 'Qu’est-ce qui a donné son prestige au voyage d’Ibn Battuta ?' }, q: '', o: ['اِتِّسَاعُ رُقْعَتِهَا وَطُولُ مُدَّتِهَا', 'أَنَّهُ أَوَّلُ رَحَّالَةٍ عَرَبِيٍّ', 'أَنَّهُ كَتَبَهَا بِيَدِهِ', 'أَنَّهَا كَانَتْ إِلَى الصِّينِ وَحْدَهَا'] },
    { l: 5, s: 'reading', t: 'rinfer', p: 'p5', i: { en: 'What can we conclude from the text?', fr: 'Que peut-on conclure du texte ?' }, q: '', o: ['أَنَّ نَصَّ الرِّحْلَةِ لَيْسَ بِأُسْلُوبِ ابْنِ بَطُّوطَةَ وَحْدَهُ', 'أَنَّ ابْنَ جُزَيٍّ رَافَقَهُ فِي رِحْلَتِهِ', 'أَنَّ الرِّحْلَةَ دُوِّنَتْ قَبْلَ عَوْدَتِهِ', 'أَنَّ الْكَاتِبَ لَمْ يُغَيِّرْ فِيهَا شَيْئاً'] },
    { l: 5, s: 'reading', t: 'rword', p: 'p5', i: { en: 'In the text, «يَسْتَوْقِفُ الْقَارِئَ» means…', fr: 'Dans le texte, «يَسْتَوْقِفُ الْقَارِئَ» signifie…' }, q: '', o: ['يَلْفِتُ انْتِبَاهَهُ', 'يَمْنَعُهُ مِنَ الْقِرَاءَةِ', 'يُتْعِبُهُ', 'يُضْحِكُهُ'] }
  ];

  var LEVELS = [
    { code: 'Pre-A1', ar: 'ما قبل المبتدئ', actfl: 'Novice Low', c: '#7A8B5C',
      en: 'You are at the very start of the road. You are getting to know the Arabic letters and a few greetings.',
      fr: 'Vous êtes au tout début du chemin. Vous découvrez les lettres arabes et quelques salutations.',
      can: [{ en: 'Recognise some letters and their sounds', fr: 'Reconnaître certaines lettres et leurs sons' }, { en: 'Say and answer simple greetings', fr: 'Dire et répondre à des salutations simples' }] },
    { code: 'A1', ar: 'مبتدئ', actfl: 'Novice Mid – Novice High', c: '#3B7A39',
      en: 'You read short, fully vowelled words and sentences and can talk about yourself in simple words.',
      fr: 'Vous lisez des mots et des phrases courtes entièrement vocalisés et pouvez parler de vous simplement.',
      can: [{ en: 'Read short vowelled sentences', fr: 'Lire de courtes phrases vocalisées' }, { en: 'Introduce yourself and ask simple questions', fr: 'Vous présenter et poser des questions simples' }, { en: 'Use everyday words: family, home, days, numbers', fr: 'Utiliser les mots courants : famille, maison, jours, nombres' }] },
    { code: 'A2', ar: 'أساسي', actfl: 'Intermediate Low – Intermediate Mid', c: '#2C7A6E',
      en: 'You handle everyday situations and short texts, and use the past, present and future.',
      fr: 'Vous gérez les situations courantes et les textes courts, et utilisez le passé, le présent et le futur.',
      can: [{ en: 'Understand short texts about daily life', fr: 'Comprendre de courts textes sur la vie quotidienne' }, { en: 'Talk about what you did and will do', fr: 'Raconter ce que vous avez fait et ferez' }, { en: 'Manage shopping, restaurants and travel', fr: 'Vous débrouiller dans les achats, au restaurant et en voyage' }] },
    { code: 'B1', ar: 'متوسط', actfl: 'Intermediate High', c: '#2D6F92',
      en: 'You follow the main ideas of clear texts and build longer, connected sentences with growing accuracy.',
      fr: 'Vous suivez les idées principales de textes clairs et construisez des phrases plus longues et liées avec une précision croissante.',
      can: [{ en: 'Grasp the main idea and details of a clear text', fr: 'Saisir l’idée principale et les détails d’un texte clair' }, { en: 'Use كان and إنّ, relative pronouns and verb moods', fr: 'Employer كان et إنّ, les relatifs et les modes du verbe' }, { en: 'Express opinions, apologies and plans', fr: 'Exprimer avis, excuses et projets' }] },
    { code: 'B2', ar: 'فوق المتوسط', actfl: 'Advanced Low – Advanced Mid', c: '#A26F1C',
      en: 'You read articles of ideas, notice the writer’s intention and write in a fitting formal style.',
      fr: 'Vous lisez des articles d’idées, percevez l’intention de l’auteur et écrivez dans un style soutenu adapté.',
      can: [{ en: 'Read articles and reasoned texts', fr: 'Lire des articles et des textes argumentés' }, { en: 'Use the passive, conditionals and accusative structures', fr: 'Employer le passif, le conditionnel et les structures à l’accusatif' }, { en: 'Choose formal or informal language to suit the situation', fr: 'Choisir un registre soutenu ou familier selon la situation' }] },
    { code: 'C1', ar: 'متقدم', actfl: 'Advanced High – Superior', c: '#A23E2E',
      en: 'You read demanding texts, understand what is implied, and control fine grammar and style.',
      fr: 'Vous lisez des textes exigeants, comprenez l’implicite et maîtrisez la grammaire fine et le style.',
      can: [{ en: 'Understand implied meaning and the writer’s style', fr: 'Comprendre l’implicite et le style de l’auteur' }, { en: 'Control detailed case endings', fr: 'Maîtriser les désinences casuelles détaillées' }, { en: 'Enjoy proverbs, imagery and classical expression', fr: 'Apprécier proverbes, images et expression classique' }] }
  ];

  var HARBOURS = {
    sounds: { en: 'Arabic Sounds', fr: 'Les sons de l’arabe', ar: 'مخارج الحروف' },
    guide: { en: 'Learner’s Guide', fr: 'Guide de l’apprenant', ar: 'دليل المتعلّم' },
    dictation: { en: 'Dictation', fr: 'Dictée', ar: 'الإملاء' },
    common: { en: 'Common Words', fr: 'Mots courants', ar: 'الكلمات الشائعة' },
    vocab: { en: 'Harbour of Words', fr: 'Le port des mots', ar: 'مرفأ المفردات' },
    stories: { en: 'Harbour of Tales', fr: 'Le port des contes', ar: 'مرفأ الحكايات' },
    poetry: { en: 'Harbour of Poetry', fr: 'Le port de la poésie', ar: 'مرفأ الشعر' },
    builder: { en: 'Sentence Workshop', fr: 'Atelier de la phrase', ar: 'ورشة الجملة' },
    irab: { en: 'I‘rab Lab', fr: 'Laboratoire d’i‘rab', ar: 'مختبر الإعراب' },
    reading: { en: 'Reading Comprehension', fr: 'Compréhension écrite', ar: 'فهم المقروء' },
    talk: { en: 'Traveller’s Talk', fr: 'Dialogues du voyageur', ar: 'محادثات السائح' }
  };

  window.PT = { BANK: B, PASSAGES: PASSAGES, SKILLS: SKILLS, TAGS: TAGS, LEVELS: LEVELS, HARBOURS: HARBOURS };
})();
