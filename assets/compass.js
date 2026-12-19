// بوصلة المتعلّم · Learner's Compass — shared data for the road-map quiz (compass/index.html)
// and the VARK learning-style test (compass/vark.html). Needs site.js first.
// The learner's answers stay in this browser only (localStorage): ar-roadmap and ar-vark.
(function () {
  var S = window.Site;
  function L(p) { return (S.root || '') + p; }
  function load(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  // ---------- the four learning styles ----------
  var STYLE = {
    V: { en: 'Visual', ar: 'بصري', lar: 'المتعلّم البصري', c: '#2D6F92', w: '#E1EFF5', ic: 'eye',
         descEn: 'You learn best from what you see: pictures, colours, maps, charts and the shape of words.',
         descAr: 'تتعلّم أفضل مما تراه: الصور والألوان والخرائط والجداول وأشكال الكلمات.' },
    A: { en: 'Aural', ar: 'سمعي', lar: 'المتعلّم السمعي', c: '#A26F1C', w: '#FBEFD8', ic: 'ear',
         descEn: 'You learn best from what you hear and say: talking, listening, repeating aloud and rhythm.',
         descAr: 'تتعلّم أفضل مما تسمعه وتقوله: الحديث والاستماع والترديد بصوت مسموع والإيقاع.' },
    R: { en: 'Read / Write', ar: 'قرائي كتابي', lar: 'المتعلّم القرائي الكتابي', c: '#3B7A39', w: '#E7F3E3', ic: 'book',
         descEn: 'You learn best through words on the page: reading, notes, lists and writing things down.',
         descAr: 'تتعلّم أفضل بالكلمة المكتوبة: القراءة والملاحظات والقوائم وتدوين ما تتعلّمه.' },
    K: { en: 'Kinesthetic', ar: 'حركي', lar: 'المتعلّم الحركي', c: '#A23E2E', w: '#F8E5DD', ic: 'puzzle',
         descEn: 'You learn best by doing: using the language in real situations, games, role-play and your hands.',
         descAr: 'تتعلّم أفضل بالممارسة: استعمال اللغة في مواقف حقيقية، والألعاب، وتمثيل الأدوار، وعمل اليدين.' }
  };

  // ---------- how to learn Arabic in each style (with this site's harbours) ----------
  var TIPS = {
    V: [
      ['Colour your word cards: one colour for masculine words, another for feminine (those ending in ة).', 'لوّن بطاقات كلماتك: لوناً للمذكّر وآخر للمؤنث (المنتهي بالتاء المربوطة ة).', 'vocab/index.html', 'Harbour of Words', 'مرفأ المفردات'],
      ['Study the drawings of the mouth and throat to see where each Arabic sound is made.', 'تأمّل رسوم الفم والحلق لترى مخرج كل صوت عربي.', 'sounds/index.html', 'Arabic Sounds', 'مخارج الحروف'],
      ['Watch how each word takes its coloured place in the sentence.', 'راقب كيف تأخذ كل كلمة مكانها الملوّن في الجملة.', 'builder/index.html', 'Sentence Workshop', 'ورشة الجملة'],
      ['Draw a word tree: put a root in the middle (ك ت ب) and its family around it: كِتَاب، كَاتِب، مَكْتَبَة.', 'ارسم شجرة كلمات: الجذر في الوسط (ك ت ب) وأسرته حوله: كِتَاب، كَاتِب، مَكْتَبَة.', 'guide/index.html#dict', 'Using a dictionary', 'استعمال المعجم'],
      ['Follow the sea map: link every new word to a harbour and a picture in your mind.', 'تابع الخريطة البحرية: اربط كل كلمة جديدة بمرفأ وصورة في ذهنك.', 'ports/index.html', 'The Harbours Voyage', 'رحلة المرافئ']
    ],
    A: [
      ['Read every Arabic text aloud, slowly, then faster. Your ear remembers what your mouth says.', 'اقرأ كل نص عربي بصوت مسموع، ببطء ثم بسرعة أكبر؛ فأذنك تحفظ ما يقوله لسانك.', 'stories/index.html', 'Harbour of Tales', 'مرفأ الحكايات'],
      ['Act out the dialogues with a friend, or record yourself and listen back.', 'مثّل الحوارات مع صديق، أو سجّل صوتك ثم استمع إليه.', 'talk/index.html', 'Traveller’s Talk', 'محادثات السائح'],
      ['Hear how words are pronounced in the Riyadh Dictionary, then repeat them.', 'استمع إلى نطق الكلمات في معجم الرياض ثم ردّدها.', 'https://dictionary.ksaa.gov.sa/', 'Riyadh Dictionary', 'معجم الرياض'],
      ['Poetry has rhythm: say the lines aloud until they sing in your head.', 'للشعر إيقاع: ردّد الأبيات بصوتك حتى تغنّيها في ذهنك.', 'poetry/index.html', 'Harbour of Poetry', 'مرفأ الشعر'],
      ['Say the sound before you write the word: spelling follows the ear (sun and moon letters, tanween).', 'انطق الصوت قبل أن تكتب الكلمة؛ فالإملاء يتبع الأذن (اللام الشمسية والقمرية، والتنوين).', 'dictation/index.html', 'Harbour of Spelling', 'مرفأ الإملاء']
    ],
    R: [
      ['Keep a word notebook: the word with its vowel marks, its meaning, and one sentence of your own.', 'اتخذ دفتراً للكلمات: الكلمة مشكولة، ومعناها، وجملة من تأليفك.', 'common/index.html', 'Common Words', 'الكلمات الشائعة'],
      ['Read the stories and tap the coloured words; write the new ones in your notebook.', 'اقرأ الحكايات والمس الكلمات الملوّنة، ودوّن الجديد منها في دفترك.', 'stories/index.html', 'Harbour of Tales', 'مرفأ الحكايات'],
      ['Read each spelling rule, copy its examples, then do the exercise.', 'اقرأ كل قاعدة إملائية، وانسخ أمثلتها، ثم حلّ التمرين.', 'dictation/index.html', 'Harbour of Spelling', 'مرفأ الإملاء'],
      ['After each story, write a three-sentence summary in Arabic, then check it with the questions.', 'بعد كل حكاية اكتب ملخّصاً من ثلاث جمل بالعربية، ثم راجعه بالأسئلة.', 'reading/index.html', 'Harbour of Understanding', 'مرفأ الفهم'],
      ['Look up words in the site’s dictionary and write down the root of each.', 'ابحث عن الكلمات في معجم الموقع، ودوّن جذر كل كلمة.', 'vocab/dictionary.html', 'Dictionary', 'المعجم']
    ],
    K: [
      ['Learn words through games: match, flip and race against the clock.', 'تعلّم الكلمات بالألعاب: طابق واقلب وسابق الوقت.', 'vocab/index.html', 'Harbour of Words', 'مرفأ المفردات'],
      ['Drag the words with your finger to build each sentence yourself.', 'اسحب الكلمات بإصبعك وركّب كل جملة بنفسك.', 'builder/index.html', 'Sentence Workshop', 'ورشة الجملة'],
      ['Trace the letters with the reed pen: your hand remembers the shapes.', 'تتبّع الحروف بقلم القصب؛ فيدك تحفظ أشكالها.', 'calligraphy/index.html', 'Calligraphy Workshop', 'ورشة الخط العربي'],
      ['Role-play real situations: buy in the souq, take a taxi, order coffee. Stand up and move as you speak.', 'مثّل مواقف حقيقية: الشراء من السوق، وركوب سيارة الأجرة، وطلب القهوة. قف وتحرّك وأنت تتكلّم.', 'talk/index.html', 'Traveller’s Talk', 'محادثات السائح'],
      ['Study in short active bursts: 15 minutes, then a short walk while you repeat the new words.', 'ادرس في جلسات قصيرة نشيطة: ربع ساعة، ثم مشية قصيرة تردّد فيها الكلمات الجديدة.', 'common/index.html', 'Common Words', 'الكلمات الشائعة']
    ]
  };

  // ---------- the VARK questions, written for learners of Arabic ----------
  // Each question: [en, ar], then options V, A, R, K as [en, ar].
  var VQ = [
    { q: ['You meet a new Arabic word. What helps you remember it best?', 'صادفت كلمة عربية جديدة. ما الذي يساعدك على تذكّرها أكثر؟'],
      V: ['Seeing it next to a picture, or written in colour', 'أن أراها بجانب صورة، أو مكتوبة بلون مميّز'],
      A: ['Hearing it and saying it aloud a few times', 'أن أسمعها وأردّدها بصوتي مرات'],
      R: ['Writing it in my notebook with its meaning', 'أن أكتبها في دفتري مع معناها'],
      K: ['Using it straight away in a real situation or a game', 'أن أستعملها فوراً في موقف حقيقي أو لعبة'] },
    { q: ['You want to learn the shapes of the Arabic letters.', 'تريد أن تتعلّم أشكال الحروف العربية.'],
      V: ['A chart showing each letter at the start, middle and end', 'جدول يعرض كل حرف في أول الكلمة ووسطها وآخرها'],
      A: ['A song or chant of the alphabet', 'أنشودة أو ترديد للحروف'],
      R: ['A page that explains each letter and how it joins', 'صفحة تشرح كل حرف وكيف يتصل بغيره'],
      K: ['Tracing the letters again and again with a pen', 'تتبّع الحروف بالقلم مرة بعد مرة'] },
    { q: ['In an Arab city you need to find the old souq.', 'أنت في مدينة عربية وتريد الوصول إلى السوق القديم.'],
      V: ['I look at a map', 'أنظر في خريطة'],
      A: ['I ask someone to tell me the way', 'أسأل أحد المارّة ليصف لي الطريق'],
      R: ['I want the directions written down', 'أريد وصف الطريق مكتوباً'],
      K: ['I start walking and find it on my own', 'أبدأ المشي وأكتشفه بنفسي'] },
    { q: ['You are learning a new grammar rule, such as the dual (كِتَابَانِ).', 'تتعلّم قاعدة نحوية جديدة، كالمثنّى (كِتَابَانِ).'],
      V: ['A coloured table or diagram', 'جدول ملوّن أو رسم توضيحي'],
      A: ['A teacher explaining it while we talk it through', 'معلّم يشرحها ونتحاور فيها'],
      R: ['Reading the rule and its examples', 'قراءة القاعدة وأمثلتها'],
      K: ['Building sentences myself and testing the rule', 'تركيب جمل بنفسي وتجربة القاعدة'] },
    { q: ['You are preparing for a trip to an Arab country.', 'تستعد لرحلة إلى بلد عربي.'],
      V: ['I watch videos and look at photos of the places', 'أشاهد مقاطع وصوراً للأماكن'],
      A: ['I listen to podcasts or talk to people who have been there', 'أستمع إلى حلقات صوتية أو أحادث من زاروها'],
      R: ['I read a guidebook and articles', 'أقرأ دليلاً سياحياً ومقالات'],
      K: ['I practise ordering food and asking prices in role-play', 'أتدرّب على طلب الطعام وسؤال الأسعار بتمثيل الموقف'] },
    { q: ['You read an Arabic story that you do not fully understand.', 'تقرأ حكاية عربية لا تفهمها كلها.'],
      V: ['I look at the pictures and the coloured words for clues', 'أنظر في الصور والكلمات الملوّنة بحثاً عن مفاتيح'],
      A: ['I want to hear it read aloud', 'أريد أن أسمعها مقروءة بصوت مسموع'],
      R: ['I read it again slowly with a dictionary', 'أعيد قراءتها ببطء مع المعجم'],
      K: ['I act it out or retell it in my own words with gestures', 'أمثّلها أو أعيد حكايتها بأسلوبي مع الإشارة بيدي'] },
    { q: ['When you study, what do you like to use?', 'حين تذاكر، ماذا تحب أن تستعمل؟'],
      V: ['Mind maps, highlighters and charts', 'الخرائط الذهنية والأقلام الملوّنة والجداول'],
      A: ['Talking, saying things aloud and recordings', 'الحديث والترديد بصوت مسموع والتسجيلات'],
      R: ['Lists, notes and summaries', 'القوائم والملاحظات والملخّصات'],
      K: ['Real objects, practice and moving around', 'الأشياء الحقيقية والتطبيق والحركة'] },
    { q: ['You want to check your pronunciation of a hard sound, like ع or ق.', 'تريد أن تتأكد من نطقك لصوت صعب، مثل ع أو ق.'],
      V: ['I look at a drawing of where the sound is made', 'أنظر في رسم يبيّن مخرج الصوت'],
      A: ['I record myself and compare by ear', 'أسجّل صوتي وأقارنه بأذني'],
      R: ['I read a description of how to make the sound', 'أقرأ وصفاً لطريقة نطق الصوت'],
      K: ['I feel my throat and tongue as I say it', 'أتحسّس حلقي ولساني وأنا أنطقه'] },
    { q: ['You need to remember a date or a phone number in Arabic numbers.', 'تحتاج إلى تذكّر تاريخ أو رقم هاتف بالأرقام العربية.'],
      V: ['I picture the digits in my head', 'أتخيّل صورة الأرقام في ذهني'],
      A: ['I say it aloud with a rhythm', 'أردّده بصوتي بإيقاع'],
      R: ['I write it down', 'أكتبه'],
      K: ['I tap it out with my fingers', 'أنقره بأصابعي'] },
    { q: ['Your teacher corrects your Arabic writing. You prefer…', 'يصحّح معلّمك كتابتك العربية. تفضّل…'],
      V: ['Mistakes marked in colour', 'أن تُعلَّم الأخطاء بلون'],
      A: ['The teacher telling me in conversation', 'أن يخبرني المعلّم بها حديثاً'],
      R: ['Written comments in the margin', 'ملاحظات مكتوبة في الهامش'],
      K: ['Rewriting it myself with an example beside me', 'أن أعيد كتابته بنفسي ومعي نموذج'] },
    { q: ['You are learning words for food in the market.', 'تتعلّم أسماء الأطعمة في السوق.'],
      V: ['Picture cards of each food', 'بطاقات مصوّرة لكل طعام'],
      A: ['Listening to a seller and a buyer talking', 'الاستماع إلى حوار بين بائع ومشترٍ'],
      R: ['A written list with the meanings', 'قائمة مكتوبة بالمعاني'],
      K: ['Going to a shop and buying them in Arabic', 'الذهاب إلى متجر وشراؤها بالعربية'] },
    { q: ['You have a free afternoon to learn something new.', 'لديك عصر فارغ لتتعلّم شيئاً جديداً.'],
      V: ['I watch a documentary', 'أشاهد فيلماً وثائقياً'],
      A: ['I listen to a podcast or an audiobook', 'أستمع إلى حلقة صوتية أو كتاب مسموع'],
      R: ['I read a book or an article', 'أقرأ كتاباً أو مقالاً'],
      K: ['I join a workshop or make something with my hands', 'أنضم إلى ورشة أو أصنع شيئاً بيدي'] }
  ];

  function link(href, en, ar) {
    var ext = /^https?:/.test(href);
    return '<a href="' + (ext ? href : L(href)) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + S.bi(en, ar) + '</a>';
  }
  function tipBox(k, n) {
    var st = STYLE[k];
    return '<div class="tip" style="--mc:' + st.c + '"><b>' + S.icon(st.ic) + S.bi(st.en + ' learner', st.lar) + '</b><ul>' +
      TIPS[k].slice(0, n || 5).map(function (t) { return '<li>' + S.bi(t[0], t[1]) + ' ' + '(' + link(t[2], t[3], t[4]) + ')</li>'; }).join('') + '</ul></div>';
  }
  function chip(k) { var st = STYLE[k]; return '<span class="stylechip" style="--mc:' + st.c + ';--mw:' + st.w + '">' + S.bi(st.en, st.ar) + '</span>'; }
  function tabs(cur) {
    var a = [['index.html', 'pin', 'Road map', 'خارطة الطريق', 'map'], ['vark.html', 'lamp', 'Learning style', 'نمط التعلّم', 'vark'], ['../placement/index.html', 'check', 'Level test', 'تحديد المستوى', 'level']];
    return a.map(function (x) { return '<a href="' + x[0] + '"' + (cur === x[4] ? ' aria-current="page"' : '') + '>' + S.icon(x[1]) + S.bi(x[2], x[3]) + '</a>'; }).join('');
  }

  window.Compass = { STYLE: STYLE, TIPS: TIPS, VQ: VQ, load: load, save: save, tipBox: tipBox, chip: chip, link: link, tabs: tabs, L: L };
})();
