/**
 * The public learning guide.
 *
 * AdSense rejected the site for "low value content", so these pages exist to
 * give the public site genuine, original material that is useful on its own —
 * study technique, exam strategy and teaching practice — instead of a login
 * screen with a marketing page around it. Every article is written for this
 * platform, in both languages, and is readable without an account.
 */
export type GuideCategory = "study" | "exams" | "teachers" | "families";

export type GuideBlock =
  | { kind: "p"; en: string; ar: string }
  | { kind: "list"; en: string[]; ar: string[] }
  | { kind: "note"; en: string; ar: string };

export type GuideSection = {
  headingEn: string;
  headingAr: string;
  blocks: GuideBlock[];
};

export type GuideArticle = {
  slug: string;
  category: GuideCategory;
  titleEn: string;
  titleAr: string;
  excerptEn: string;
  excerptAr: string;
  minutes: number;
  updated: string;
  sections: GuideSection[];
};

export const CATEGORY_LABELS: Record<
  GuideCategory,
  { en: string; ar: string; hintEn: string; hintAr: string }
> = {
  study: {
    en: "Study skills",
    ar: "مهارات الدراسة",
    hintEn: "Habits and techniques that make revision stick.",
    hintAr: "عادات وتقنيات تجعل المراجعة تُثمر.",
  },
  exams: {
    en: "Exam technique",
    ar: "مهارات الاختبار",
    hintEn: "How to use the time inside the exam room.",
    hintAr: "كيف تستثمر الوقت داخل قاعة الاختبار.",
  },
  teachers: {
    en: "For teachers",
    ar: "للمعلمين",
    hintEn: "Turning results into better teaching decisions.",
    hintAr: "تحويل النتائج إلى قرارات تدريس أفضل.",
  },
  families: {
    en: "For families",
    ar: "للأسر",
    hintEn: "Support at home without the nightly argument.",
    hintAr: "دعم في البيت بلا جدال كل ليلة.",
  },
};

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    slug: "study-plan-week",
    category: "study",
    titleEn: "A seven-day study plan that actually survives the week",
    titleAr: "خطة دراسة في سبعة أيام تصمد فعلًا حتى آخر الأسبوع",
    excerptEn:
      "Most study plans fail on day two, because they are built from hope rather than from an inventory of what you actually know. This one starts with a 20-minute audit and ends with a calm final day.",
    excerptAr:
      "معظم خطط الدراسة تنهار في اليوم الثاني لأنها مبنية على الأمل لا على جرد لما تعرفه فعلًا. هذه الخطة تبدأ بجرد مدته عشرون دقيقة وتنتهي بيوم أخير هادئ.",
    minutes: 8,
    updated: "2026-11-24",
    sections: [
      {
        headingEn: "Start with an inventory, not a timetable",
        headingAr: "ابدأ بجرد، لا بجدول",
        blocks: [
          {
            kind: "p",
            en: "Open the syllabus or the unit list and write every topic on its own line. Next to each topic mark a number: 1 if you could explain it to a friend today, 2 if you recognise it but could not solve a question without help, 3 if it feels foreign. This audit takes about twenty minutes and it changes the plan completely, because you stop dividing time equally between things you already know and things you do not.",
            ar: "افتح مقرر المادة أو قائمة الوحدات واكتب كل موضوع في سطر مستقل. ضع أمام كل موضوع رقمًا: ١ إذا كنت تستطيع شرحه لصديق اليوم، ٢ إذا تعرفه لكنك لا تحل سؤالًا عليه دون مساعدة، ٣ إذا كان غريبًا عليك. هذا الجرد يستغرق نحو عشرين دقيقة ويغيّر الخطة تمامًا، لأنك تتوقف عن تقسيم الوقت بالتساوي بين ما تعرفه وما لا تعرفه.",
          },
          {
            kind: "p",
            en: "Sort the list by number. Topics marked 3 come first, then 2, and the 1s only return as a quick check at the end. If the whole list is marked 3, that is useful information too: the plan becomes a plan for building foundations, not for polishing details.",
            ar: "رتّب القائمة حسب الرقم. الموضوعات المعلّمة بـ٣ تأتي أولًا، ثم ٢، ولا تعود الموضوعات المعلّمة بـ١ إلا كمراجعة سريعة في النهاية. وإذا كانت القائمة كلها معلّمة بـ٣ فهذه معلومة مفيدة أيضًا: تصبح الخطة خطة لبناء الأساس لا لتلميع التفاصيل.",
          },
        ],
      },
      {
        headingEn: "The shape of the seven days",
        headingAr: "شكل الأيام السبعة",
        blocks: [
          {
            kind: "list",
            en: [
              "Days 1–2 — build: one weak topic per 45-minute session, writing a one-page summary in your own words and ending each session with three questions you could not answer.",
              "Day 3 — practise the weak topics only: ten questions per topic, open book for the first five minutes, closed book afterwards.",
              "Day 4 — connect: solve a mixed set that pulls several topics together, because exams rarely ask about one idea in isolation.",
              "Day 5 — timed rehearsal: a full past paper or a long practice set under the real time limit, phone in another room.",
              "Day 6 — repair: work only on the mistakes from day 5. Do not start anything new.",
              "Day 7 — light review, sleep, and a single pass over your own summaries. No new material.",
            ],
            ar: [
              "اليومان ١–٢ — البناء: موضوع ضعيف واحد في كل جلسة من ٤٥ دقيقة، مع كتابة ملخص في صفحة واحدة بأسلوبك، وتنتهي كل جلسة بثلاثة أسئلة لم تستطع الإجابة عنها.",
              "اليوم ٣ — تدريب على الموضوعات الضعيفة فقط: عشرة أسئلة لكل موضوع، بالكتاب المفتوح في الدقائق الخمس الأولى ثم مغلقًا بعدها.",
              "اليوم ٤ — الربط: حل مجموعة مختلطة تجمع عدة موضوعات، لأن الاختبارات نادرًا ما تسأل عن فكرة واحدة معزولة.",
              "اليوم ٥ — تدريب موقوت: ورقة سابقة كاملة أو مجموعة طويلة بالوقت الحقيقي، والهاتف في غرفة أخرى.",
              "اليوم ٦ — الإصلاح: اعمل فقط على أخطاء اليوم الخامس، ولا تبدأ شيئًا جديدًا.",
              "اليوم ٧ — مراجعة خفيفة ونوم كافٍ ومرور واحد على ملخصاتك، بلا مادة جديدة.",
            ],
          },
          {
            kind: "p",
            en: "Notice how little of the week is spent reading. Reading feels productive because it is comfortable, but the days that change a grade are the practice and repair days. If you only have three days, keep days 1, 3 and 5 from this list and compress them.",
            ar: "لاحظ كم هو قليل ما يُصرف من الأسبوع على القراءة. القراءة تبدو منتِجة لأنها مريحة، لكن الأيام التي تغيّر الدرجة هي أيام التدريب والإصلاح. وإذا لم يكن أمامك سوى ثلاثة أيام فاحتفظ بالأيام ١ و٣ و٥ من هذه القائمة واضغطها.",
          },
        ],
      },
      {
        headingEn: "Sessions of 45 minutes, and what to do in each",
        headingAr: "جلسات من ٤٥ دقيقة وماذا تفعل فيها",
        blocks: [
          {
            kind: "p",
            en: "A 45-minute session has three parts: five minutes recalling the previous session without notes, thirty-five minutes of new work, and five minutes writing what you will do in the next session. The closing five minutes are not decoration — they are what makes tomorrow start without a decision to make.",
            ar: "الجلسة من ٤٥ دقيقة ثلاثة أجزاء: خمس دقائق لاستدعاء الجلسة السابقة دون ملاحظات، وخمس وثلاثون للعمل الجديد، وخمس لكتابة ما ستفعله في الجلسة التالية. الدقائق الخمس الأخيرة ليست زينة، بل هي ما يجعل يوم الغد يبدأ دون حاجة إلى قرار.",
          },
          {
            kind: "list",
            en: [
              "Put the phone out of reach, not face down on the desk.",
              "One topic per session. Switching topics every ten minutes is how a session feels busy and teaches nothing.",
              "Write by hand where you can; the page becomes the revision material for day 7.",
              "Stop mid-problem if the timer ends, and note the exact point where you stopped. Restarting from the right place is faster than restarting the topic.",
            ],
            ar: [
              "ضع الهاتف بعيدًا عن متناول يدك، لا مقلوبًا على الطاولة.",
              "موضوع واحد لكل جلسة. التنقل بين الموضوعات كل عشر دقائق هو ما يجعل الجلسة تبدو مشغولة ولا تُعلّم شيئًا.",
              "اكتب بيدك حيث تستطيع؛ فالصفحة تصبح مادة المراجعة في اليوم السابع.",
              "توقف في منتصف المسألة إذا انتهى الوقت، وسجّل الموضع الذي توقفت عنده بالضبط. العودة من الموضع الصحيح أسرع من إعادة الموضوع.",
            ],
          },
        ],
      },
      {
        headingEn: "Why the plan usually breaks, and the fix",
        headingAr: "لماذا تنهار الخطة عادةً، وكيف تصلحها",
        blocks: [
          {
            kind: "p",
            en: "The plan breaks in one of three places: a day is missed, a session overruns, or a topic turns out to be much bigger than expected. None of these means the plan failed; they mean the plan was a draft. Keep one empty evening in the week as a buffer, and when a day is lost, move the content rather than deleting it. What you must not do is double up the next day to catch up, because a double session is exactly the kind of day that gets skipped again.",
            ar: "تنهار الخطة في واحد من ثلاثة مواضع: يوم يضيع، أو جلسة تتجاوز وقتها، أو موضوع يتبين أنه أكبر بكثير مما ظننت. لا شيء من هذا يعني أن الخطة فشلت، بل يعني أنها كانت مسودة. اترك مساءً فارغًا في الأسبوع كهامش، وعندما يضيع يوم فانقل محتواه بدل حذفه. أما ما يجب ألا تفعله فهو مضاعفة اليوم التالي للتعويض، لأن اليوم المضاعف هو نفسه اليوم الذي يُترك مرة أخرى.",
          },
          {
            kind: "note",
            en: "A plan you follow at 70% beats an ideal plan you abandon on Tuesday.",
            ar: "خطة تنفّذها بنسبة ٧٠٪ أفضل من خطة مثالية تتركها يوم الثلاثاء.",
          },
        ],
      },
    ],
  },
  {
    slug: "active-recall",
    category: "study",
    titleEn: "Active recall and spacing: remembering without re-reading",
    titleAr: "الاستدعاء النشط والتكرار المتباعد: أن تتذكر دون إعادة قراءة",
    excerptEn:
      "Re-reading feels like learning because the page looks familiar. Recall is what actually builds memory. Here is how to use it in twenty minutes a day, with the spacing schedule that research and classroom practice agree on.",
    excerptAr:
      "إعادة القراءة تبدو تعلمًا لأن الصفحة تصبح مألوفة، لكن الاستدعاء هو ما يبني الذاكرة فعلًا. وهكذا تستخدمه في عشرين دقيقة يوميًا، بجدول تباعد يتفق عليه البحث والممارسة الصفية.",
    minutes: 7,
    updated: "2026-11-22",
    sections: [
      {
        headingEn: "The illusion of fluency",
        headingAr: "وهم الطلاقة",
        blocks: [
          {
            kind: "p",
            en: "When you read a page for the third time, the sentences feel easy and your brain reads that ease as understanding. In an exam there is no page in front of you, and the ease disappears. This is why students who studied for hours can still freeze on question one: they trained recognition, not recall.",
            ar: "عندما تقرأ صفحة للمرة الثالثة تصبح الجمل سهلة، ويقرأ دماغك هذه السهولة كأنها فهم. لكن في الاختبار لا توجد صفحة أمامك، فتختفي السهولة. لهذا قد يتجمد طالب درس ساعات في السؤال الأول: لقد تدرّب على التعرّف لا على الاستدعاء.",
          },
          {
            kind: "p",
            en: "Recall means closing the book and producing the idea from memory: saying it aloud, writing it on a blank page, or answering a question about it. It is harder, it feels worse, and it is the part that works.",
            ar: "الاستدعاء يعني إغلاق الكتاب وإنتاج الفكرة من الذاكرة: قولها بصوت مسموع، أو كتابتها في صفحة بيضاء، أو الإجابة عن سؤال عنها. إنه أصعب وأقل راحة، وهو الجزء الذي يعمل فعلًا.",
          },
        ],
      },
      {
        headingEn: "Five ways to recall, ranked by effort",
        headingAr: "خمس طرق للاستدعاء مرتّبة حسب الجهد",
        blocks: [
          {
            kind: "list",
            en: [
              "Blank-page brain dump: close everything and write everything you remember about the topic for three minutes, then check what you missed. The gap list is your revision list.",
              "Self-questioning: turn each heading into a question and answer it out loud before looking.",
              "Flashcards, but made by you and answered aloud. A card you flip in two seconds without thinking is a card you already know.",
              "Teach it: explain the idea to a classmate, a younger sibling, or an empty chair. Where the explanation stumbles is where the understanding is thin.",
              "Past-paper questions by topic, closed book. The most exam-shaped form of recall there is.",
            ],
            ar: [
              "تفريغ الصفحة البيضاء: أغلق كل شيء واكتب في ثلاث دقائق كل ما تتذكره عن الموضوع، ثم تحقق مما فاتك. قائمة الفائت هي قائمة مراجعتك.",
              "السؤال الذاتي: حوّل كل عنوان إلى سؤال وأجب عنه بصوت مسموع قبل أن تنظر.",
              "البطاقات، لكن تصنعها بنفسك وتجيب عنها بصوت مسموع. البطاقة التي تقلبها في ثانيتين دون تفكير هي بطاقة تعرفها أصلًا.",
              "التعليم: اشرح الفكرة لزميل أو لأخ أصغر أو لكرسي فارغ. حيث تتعثر في الشرح يكون الفهم رقيقًا.",
              "أسئلة الاختبارات السابقة بحسب الموضوع، والكتاب مغلق. إنها أكثر صيغ الاستدعاء شبيهًا بالاختبار.",
            ],
          },
        ],
      },
      {
        headingEn: "Spacing: when to come back",
        headingAr: "التباعد: متى تعود",
        blocks: [
          {
            kind: "p",
            en: "Recall once and you will remember it tomorrow. Recall it again after a day, then after three days, then after a week, and it survives a month. The exact numbers matter less than the principle: revisit just before you would have forgotten, not while it is still fresh, and not after it is gone.",
            ar: "استدعِ المعلومة مرة وستتذكرها غدًا. استدعها بعد يوم، ثم بعد ثلاثة أيام، ثم بعد أسبوع، فستبقى شهرًا. الأرقام الدقيقة أقل أهمية من المبدأ: عد قبل أن تنساها بقليل، لا وهي طازجة، ولا بعد أن تضيع.",
          },
          {
            kind: "list",
            en: [
              "Same day, evening: 3-minute brain dump of what the lesson covered.",
              "Next day: 5 minutes of questions on the same topic, closed book.",
              "Day three: mixed questions that include the topic without announcing it.",
              "Day seven: one past-paper question on it, timed.",
              "Day thirty: a single flashcard pass, mostly to confirm it is still there.",
            ],
            ar: [
              "في مساء اليوم نفسه: تفريغ ذهني لثلاث دقائق عمّا غطّاه الدرس.",
              "في اليوم التالي: خمس دقائق أسئلة على الموضوع نفسه والكتاب مغلق.",
              "في اليوم الثالث: أسئلة مختلطة تشمل الموضوع دون أن تعلن عنه.",
              "في اليوم السابع: سؤال من اختبار سابق عليه، بوقت محدد.",
              "في اليوم الثلاثين: مرور واحد على البطاقات، أساسًا للتأكد من أنه ما زال موجودًا.",
            ],
          },
        ],
      },
      {
        headingEn: "Twenty minutes a day, in practice",
        headingAr: "عشرون دقيقة يوميًا، عمليًا",
        blocks: [
          {
            kind: "p",
            en: "Ten minutes of blank-page recall on yesterday's lesson, five minutes of questions on something from last week, and five minutes writing tomorrow's three questions. Twenty minutes, every day, beats a four-hour session the night before, and it is much easier to keep on a school day.",
            ar: "عشر دقائق تفريغ لدرس الأمس، وخمس دقائق أسئلة على شيء من الأسبوع الماضي، وخمس دقائق لكتابة أسئلة الغد الثلاثة. عشرون دقيقة كل يوم أفضل من جلسة أربع ساعات في الليلة السابقة، وأسهل كثيرًا في يوم دراسي.",
          },
          {
            kind: "note",
            en: "If you remember nothing on the blank page, you have not failed — you have found the exact place to start.",
            ar: "إذا لم تتذكر شيئًا في الصفحة البيضاء فأنت لم تفشل، بل وجدت المكان الذي تبدأ منه بالضبط.",
          },
        ],
      },
    ],
  },
  {
    slug: "exam-time-strategy",
    category: "exams",
    titleEn: "The three-pass strategy for using exam time well",
    titleAr: "استراتيجية الجولات الثلاث لاستثمار وقت الاختبار",
    excerptEn:
      "A practical routine for the exam room: three minutes to survey, a first pass for the questions you can do, a second for the ones that need work, and a final pass that protects the marks you already earned.",
    excerptAr:
      "روتين عملي لقاعة الاختبار: ثلاث دقائق للمسح، وجولة أولى للأسئلة التي تستطيع حلها، وثانية لما يحتاج عملًا، وجولة أخيرة تحمي الدرجات التي كسبتها بالفعل.",
    minutes: 6,
    updated: "2026-11-20",
    sections: [
      {
        headingEn: "Before you write anything",
        headingAr: "قبل أن تكتب أي شيء",
        blocks: [
          {
            kind: "p",
            en: "Read the whole paper. Count the questions, note the marks for each, and find the one long question that will need the most time. Calculate a rough minutes-per-mark figure by dividing the total time by the total marks, then subtract five minutes at the end for checking. This survey costs three minutes and prevents the most common disaster in exams: spending half the time on a question worth a fifth of the marks.",
            ar: "اقرأ الورقة كاملة. اعرف عدد الأسئلة ودرجات كل سؤال، وحدد السؤال الطويل الذي سيحتاج أكبر وقت. احسب تقريبًا دقائق لكل درجة بقسمة الوقت الكلي على الدرجات الكلية، ثم اطرح خمس دقائق في النهاية للمراجعة. هذا المسح يكلّف ثلاث دقائق ويمنع أكثر كارثة شيوعًا في الاختبارات: صرف نصف الوقت على سؤال يستحق خُمس الدرجات.",
          },
        ],
      },
      {
        headingEn: "First pass: collect the easy marks",
        headingAr: "الجولة الأولى: اجمع الدرجات السهلة",
        blocks: [
          {
            kind: "p",
            en: "Answer everything you can do immediately, without stopping to think deeply. Skip anything that needs more than about thirty seconds of thought and mark it clearly. The goal of this pass is not to finish; it is to make sure that the questions you definitely know are already answered before time pressure starts affecting your judgement.",
            ar: "أجب عن كل ما تستطيع حله فورًا دون توقف للتفكير العميق. تجاوز أي سؤال يحتاج أكثر من نحو ثلاثين ثانية من التفكير وضع عليه علامة واضحة. هدف هذه الجولة ليس إنهاء الورقة، بل التأكد من أن الأسئلة التي تعرفها جيدًا قد أُجيبت قبل أن يبدأ ضغط الوقت في التأثير على حكمك.",
          },
        ],
      },
      {
        headingEn: "Second pass: the real work",
        headingAr: "الجولة الثانية: العمل الحقيقي",
        blocks: [
          {
            kind: "p",
            en: "Return to the marked questions, hardest last. Start each with what you do know: write the formula, the definition, the first step. Partial credit is awarded for correct reasoning, not for empty space, and starting often unlocks the rest. If a question resists for more than its allotted time, leave a marker and move on — you can come back, and the next question may be easier.",
            ar: "عُد إلى الأسئلة المعلّمة، والأصعب في النهاية. ابدأ كل سؤال بما تعرفه: اكتب القانون أو التعريف أو الخطوة الأولى. الدرجات الجزئية تُمنح للاستدلال الصحيح لا للفراغ، والبدء غالبًا يفتح بقية الحل. وإذا قاومك سؤال أكثر من وقته المخصص فاترك علامة وانتقل؛ يمكنك العودة، وقد يكون السؤال التالي أسهل.",
          },
        ],
      },
      {
        headingEn: "Final pass: protect what you have",
        headingAr: "الجولة الأخيرة: احمِ ما لديك",
        blocks: [
          {
            kind: "list",
            en: [
              "Check that every question has an answer, even a partial one.",
              "Check units, signs and the actual question asked — many lost marks come from answering a slightly different question.",
              "Re-read your own working for arithmetic slips rather than rewriting solutions.",
              "Do not change an answer unless you can point to a concrete reason. Anxiety is not a reason.",
              "If time runs out mid-question, leave the reasoning visible; markers can only credit what is written.",
            ],
            ar: [
              "تأكد من أن كل سؤال له إجابة، ولو جزئية.",
              "تحقق من الوحدات والإشارات ومن السؤال المطلوب فعلًا؛ كثير من الدرجات المفقودة تأتي من الإجابة عن سؤال مختلف قليلًا.",
              "أعد قراءة خطواتك بحثًا عن أخطاء حسابية بدل إعادة كتابة الحل.",
              "لا تغيّر إجابة إلا إذا استطعت الإشارة إلى سبب ملموس. القلق ليس سببًا.",
              "إذا انتهى الوقت في منتصف سؤال فاترك الاستدلال ظاهرًا؛ المصحح لا يمنح درجة إلا لما هو مكتوب.",
            ],
          },
          {
            kind: "note",
            en: "Practise the three passes on a timed paper before the exam. A strategy you use for the first time under pressure is not a strategy yet.",
            ar: "تدرّب على الجولات الثلاث في ورقة موقوتة قبل الاختبار. الاستراتيجية التي تستخدمها أول مرة تحت الضغط ليست استراتيجية بعد.",
          },
        ],
      },
    ],
  },
  {
    slug: "multiple-choice-traps",
    category: "exams",
    titleEn: "The traps hidden in multiple-choice questions",
    titleAr: "الفِخاخ المخفية في أسئلة الاختيار من متعدد",
    excerptEn:
      "Multiple-choice questions are not only a test of knowledge; they are a test of reading. These are the patterns that cost students marks even when they know the material.",
    excerptAr:
      "أسئلة الاختيار من متعدد ليست اختبار معرفة فقط، بل اختبار قراءة أيضًا. هذه أنماط تُفقد الطلاب درجات رغم معرفتهم بالمادة.",
    minutes: 6,
    updated: "2026-11-18",
    sections: [
      {
        headingEn: "Read the stem twice, and find the negations",
        headingAr: "اقرأ نص السؤال مرتين، وابحث عن النفي",
        blocks: [
          {
            kind: "p",
            en: "The most expensive word in a multiple-choice paper is a small one: not, except, incorrect, least. Underline it. A question that asks which statement is NOT true has three true options and one false one, and students who read quickly answer it as if it asked for the true statement. The same applies to double negatives: \"which of these is not an example of a non-renewable resource\" asks for the renewable one.",
            ar: "أغلى كلمة في ورقة الاختيار من متعدد كلمة صغيرة: ليس، ما عدا، غير صحيح، الأقل. ضع تحتها خطًا. السؤال الذي يسأل عن العبارة غير الصحيحة فيه ثلاث عبارات صحيحة وواحدة خاطئة، والطلاب الذين يقرؤون بسرعة يجيبون عنه كأنه يسأل عن الصحيحة. وينطبق الأمر على النفي المزدوج: «أي مما يلي ليس مثالًا على مورد غير متجدد» يسأل عن المتجدد.",
          },
        ],
      },
      {
        headingEn: "Eliminate before you choose",
        headingAr: "استبعد قبل أن تختار",
        blocks: [
          {
            kind: "p",
            en: "Treat each option as a claim to be judged, not as a candidate to be liked. Cross out the ones you can prove wrong, and say why in a word beside them. Often two options fall quickly, and the remaining two differ by one detail — a unit, a direction, a time period. That detail is the question.",
            ar: "تعامل مع كل خيار كادعاء يجب الحكم عليه، لا كمرشح يجب أن تحبه. اشطب ما تستطيع إثبات خطئه واكتب السبب بكلمة بجانبه. غالبًا يسقط خياران سريعًا، ويختلف الباقيان في تفصيلة واحدة: وحدة قياس، أو اتجاه، أو فترة زمنية. تلك التفصيلة هي السؤال.",
          },
          {
            kind: "list",
            en: [
              "Extreme wording (always, never, all, none) is often wrong in the sciences and social sciences — but check, because sometimes it is exactly right.",
              "\"All of the above\" is correct more often than students expect; verify each option instead of guessing.",
              "Long, carefully qualified options are frequently the intended answer.",
              "Options that repeat the stem's wording are not automatically right; they are the easiest ones to write as distractors.",
            ],
            ar: [
              "الصياغة المتطرفة (دائمًا، أبدًا، الكل، لا شيء) كثيرًا ما تكون خاطئة في العلوم والاجتماعيات، لكن تحقق، فقد تكون صحيحة تمامًا أحيانًا.",
              "«كل ما سبق» صحيح أكثر مما يتوقع الطلاب؛ تحقق من كل خيار بدل التخمين.",
              "الخيارات الطويلة المحكومة بقيود دقيقة هي غالبًا الإجابة المقصودة.",
              "الخيارات التي تعيد صياغة نص السؤال ليست صحيحة تلقائيًا، بل هي الأسهل في كتابتها كمشتتات.",
            ],
          },
        ],
      },
      {
        headingEn: "Numbers, units and diagrams",
        headingAr: "الأرقام والوحدات والرسوم",
        blocks: [
          {
            kind: "p",
            en: "In quantitative questions, estimate before you compute. If the answer must be near 40 and one option is 400, that option is a unit or decimal trap and can be removed without finishing the calculation. In diagram questions, check the labels — the figure is often not drawn to scale, and the labels are the only reliable information.",
            ar: "في الأسئلة الكمية، قدّر قبل أن تحسب. إذا كان الجواب قريبًا من ٤٠ وأحد الخيارات ٤٠٠، فهذا الخيار فخ وحدات أو فاصلة عشرية ويمكن استبعاده دون إكمال الحساب. وفي أسئلة الرسوم، تحقق من المسميات؛ فالرسم غالبًا غير مرسوم بمقياس، والمسميات هي المعلومة الموثوقة الوحيدة.",
          },
        ],
      },
      {
        headingEn: "Never leave a blank, but leave a mark",
        headingAr: "لا تترك فراغًا، لكن اترك أثرًا",
        blocks: [
          {
            kind: "p",
            en: "Where there is no penalty for a wrong answer, an educated guess is worth more than an empty line. Before guessing, mark the question so you can return to it in the final pass, and note which two options you had narrowed it to. If you do return, you will not be starting from zero.",
            ar: "حيث لا توجد عقوبة على الإجابة الخاطئة، فالتخمين المبني على استبعاد أفضل من سطر فارغ. قبل التخمين ضع علامة على السؤال لتعود إليه في الجولة الأخيرة، وسجّل الخيارين اللذين ضيّقت بينهما. وإذا عدت فعلًا فلن تبدأ من الصفر.",
          },
          {
            kind: "note",
            en: "Guessing is a last step after elimination, not a substitute for reading the question.",
            ar: "التخمين خطوة أخيرة بعد الاستبعاد، وليس بديلًا عن قراءة السؤال.",
          },
        ],
      },
    ],
  },
  {
    slug: "formative-assessment",
    category: "teachers",
    titleEn: "Reading a class's results before deciding what to teach next",
    titleAr: "قراءة نتائج الصف قبل تحديد ما تُدرّسه تاليًا",
    excerptEn:
      "A test score tells you who passed. The question-by-question data tells you what to teach tomorrow. A short, practical routine for turning an assessment into three decisions.",
    excerptAr:
      "درجة الاختبار تخبرك من نجح. أما بيانات الأسئلة سؤالًا سؤالًا فتخبرك بما تُدرّسه غدًا. روتين قصير وعملي لتحويل التقييم إلى ثلاثة قرارات.",
    minutes: 9,
    updated: "2026-11-16",
    sections: [
      {
        headingEn: "From one number to a map",
        headingAr: "من رقم واحد إلى خريطة",
        blocks: [
          {
            kind: "p",
            en: "A class average of 68% is not a finding; it is a summary that hides everything useful. The same average can come from a class that is solid everywhere, or from a class that has mastered half the unit and collapsed on the other half. Before you plan the next lesson, look at each question's success rate and at which distractors were chosen. A question everyone got right taught you that the objective is secure. A question where most students chose the same wrong option is not a student failure — it is evidence of a specific misconception you can name and address.",
            ar: "متوسط الصف ٦٨٪ ليس نتيجة، بل ملخص يخفي كل ما هو مفيد. المتوسط نفسه قد يأتي من صف متين في كل مكان، أو من صف أتقن نصف الوحدة وانهار في النصف الآخر. قبل أن تخطط للدرس التالي، انظر إلى نسبة النجاح في كل سؤال وإلى المشتتات التي اختارها الطلاب. سؤال أجاب عنه الجميع صحيحًا أخبرك أن الهدف راسخ، وسؤال اختار فيه معظم الطلاب الخيار الخاطئ نفسه ليس فشلًا للطلاب بل دليلًا على مفهوم خاطئ محدد يمكنك تسميته ومعالجته.",
          },
        ],
      },
      {
        headingEn: "Three decisions after every assessment",
        headingAr: "ثلاثة قرارات بعد كل تقييم",
        blocks: [
          {
            kind: "list",
            en: [
              "Re-teach: pick the one objective with the lowest success rate and the clearest misconception, and give it fifteen focused minutes at the start of the next lesson — not a repeat of the original explanation, but a different representation (diagram, worked example, counter-example).",
              "Regroup: split the class by what they actually need for one short task. Students who missed the same question work together on it while the rest extend.",
              "Move on: objectives above roughly 85% do not need another lesson. Spending time there feels safe and costs the class the chance to work on what is actually missing.",
            ],
            ar: [
              "أعد التدريس: اختر الهدف الأدنى في نسبة النجاح والأوضح في المفهوم الخاطئ، وأعطه خمس عشرة دقيقة مركّزة في بداية الدرس التالي، لا تكرارًا للشرح الأول بل تمثيلًا مختلفًا (رسم، مثال محلول، مثال مضاد).",
              "أعد التجميع: قسّم الصف حسب ما يحتاجه فعلًا لمهمة قصيرة واحدة. الطلاب الذين أخطأوا السؤال نفسه يعملون عليه معًا، والباقي يتوسّعون.",
              "انتقل: الأهداف التي تتجاوز نحو ٨٥٪ لا تحتاج درسًا آخر. قضاء الوقت فيها يبدو آمنًا لكنه يكلّف الصف فرصة العمل على ما ينقصه حقًا.",
            ],
          },
          {
            kind: "p",
            en: "Write the three decisions down before you close the results page, with a date for each. An assessment that produces no change in the next lesson is only a record, and records do not improve learning.",
            ar: "اكتب القرارات الثلاثة قبل أن تغلق صفحة النتائج، ومعها تاريخ لكل قرار. التقييم الذي لا يغيّر شيئًا في الدرس التالي ليس إلا سجلًا، والسجلات لا تحسّن التعلّم.",
          },
        ],
      },
      {
        headingEn: "Feedback students can act on",
        headingAr: "تغذية راجعة يستطيع الطالب التصرف بناءً عليها",
        blocks: [
          {
            kind: "p",
            en: "\"Good effort\" and \"needs improvement\" are not feedback; they are moods. Useful feedback names what was done, what was expected, and the next concrete step. For a written answer: \"Your conclusion is correct, but the evidence in paragraph two does not support it — next time quote the data point directly.\" That sentence is short, specific, and tells the student exactly what to change in the next piece of work.",
            ar: "«مجهود جيد» و«يحتاج تحسينًا» ليستا تغذية راجعة بل انطباعات. التغذية الراجعة المفيدة تسمّي ما تم وما كان متوقعًا والخطوة التالية الملموسة. في إجابة مكتوبة: «استنتاجك صحيح، لكن الدليل في الفقرة الثانية لا يدعمه؛ في المرة القادمة اقتبس نقطة البيانات مباشرة». الجملة قصيرة ومحددة وتخبر الطالب بما يجب تغييره في العمل التالي بالضبط.",
          },
          {
            kind: "list",
            en: [
              "Return work while the task is still recent; a comment two weeks later cannot change the next attempt.",
              "Limit feedback to two points per student. Ten corrections produce no action.",
              "For multiple-choice tests, give the correct answer, why the chosen distractor was tempting, and the rule that separates them.",
              "Leave five minutes of class time for students to read the feedback and write one sentence about what they will do differently.",
            ],
            ar: [
              "أعد الأعمال وهي ما زالت حديثة؛ تعليق بعد أسبوعين لا يمكن أن يغيّر المحاولة التالية.",
              "حدّد نقطتين لكل طالب. عشر تصحيحات لا تُنتج فعلًا.",
              "في اختبارات الاختيار من متعدد، اذكر الإجابة الصحيحة ولماذا كان المشتت المختار مغريًا والقاعدة التي تفصل بينهما.",
              "اترك خمس دقائق من وقت الحصة ليقرأ الطلاب التغذية الراجعة ويكتبوا جملة واحدة عمّا سيفعلونه مختلفًا.",
            ],
          },
        ],
      },
      {
        headingEn: "What the platform adds",
        headingAr: "ما تضيفه المنصة",
        blocks: [
          {
            kind: "p",
            en: "On Bayyina, every assessment stores the answer each student chose, so the question-level report the routine above depends on is generated automatically: success rate per question, most-chosen distractor, and the students who need regrouping. Teachers can also build a short follow-up quiz from the exact questions that were missed, which is faster than rebuilding them by hand.",
            ar: "في بيّنة، يحفظ كل اختبار الإجابة التي اختارها كل طالب، لذا يُنشأ تقرير مستوى السؤال الذي يعتمد عليه الروتين أعلاه تلقائيًا: نسبة النجاح لكل سؤال، والمشتت الأكثر اختيارًا، والطلاب الذين يحتاجون إعادة تجميع. ويستطيع المعلم أيضًا بناء اختبار متابعة قصير من الأسئلة التي أُخطئ فيها بالضبط، وهو أسرع من إعادة كتابتها يدويًا.",
          },
        ],
      },
    ],
  },
  {
    slug: "homework-routine",
    category: "families",
    titleEn: "A 45-minute homework routine for students and families",
    titleAr: "روتين واجب منزلي في ٤٥ دقيقة للطلاب والأسر",
    excerptEn:
      "Homework goes wrong at the same three points every evening: starting, staying, and stopping. A fixed routine removes the decisions, and the argument with them.",
    excerptAr:
      "يفشل الواجب المنزلي في المواضع الثلاثة نفسها كل مساء: البدء، والاستمرار، والتوقف. الروتين الثابت يزيل القرارات، ومعها الجدال.",
    minutes: 5,
    updated: "2026-11-14",
    sections: [
      {
        headingEn: "Why the evening turns into a negotiation",
        headingAr: "لماذا يتحول المساء إلى مفاوضات",
        blocks: [
          {
            kind: "p",
            en: "Most homework conflict is not about the work itself. It is about the four decisions that come before it: when to start, where to sit, what to do first, and how long it will take. Each decision is a small opening for delay. A routine fixes the decisions in advance, so the evening has a shape instead of a negotiation.",
            ar: "معظم الخلاف حول الواجب ليس حول الواجب نفسه، بل حول القرارات الأربعة التي تسبقه: متى تبدأ، وأين تجلس، وبماذا تبدأ، وكم سيستغرق. كل قرار ثغرة صغيرة للتأجيل. الروتين يثبّت القرارات مسبقًا، فيصبح للمساء شكل بدل أن يصبح مفاوضات.",
          },
        ],
      },
      {
        headingEn: "The 45-minute block",
        headingAr: "كتلة الـ٤٥ دقيقة",
        blocks: [
          {
            kind: "list",
            en: [
              "5 minutes — set up: phone in another room, one subject's materials on the desk, and write the three tasks for tonight in order, hardest first.",
              "25 minutes — work: one task at a time, no switching, no tab-hopping. If a task is longer than 25 minutes, stop at a natural break and note where you stopped.",
              "10 minutes — review: check the answers you were unsure about, correct in a different colour, and write one question to ask the teacher.",
              "5 minutes — close: pack the bag, put the phone back, and mark the leftover task for tomorrow. Closing the loop is what stops the work from following the student to bed.",
            ],
            ar: [
              "٥ دقائق — التهيئة: الهاتف في غرفة أخرى، ومادة واحدة على الطاولة، وكتابة المهام الثلاث لهذه الليلة بالترتيب، الأصعب أولًا.",
              "٢٥ دقيقة — العمل: مهمة واحدة في كل مرة، بلا تبديل وبلا تنقل بين النوافذ. إذا كانت المهمة أطول من ٢٥ دقيقة فتوقف عند فاصل طبيعي وسجّل موضع التوقف.",
              "١٠ دقائق — المراجعة: تحقق من الإجابات التي لم تكن متأكدًا منها، وصحّح بلون مختلف، واكتب سؤالًا واحدًا تسأله المعلم.",
              "٥ دقائق — الإغلاق: رتّب الحقيبة، وأعد الهاتف، وحدّد المهمة المتبقية للغد. إغلاق الحلقة هو ما يمنع الواجب من متابعة الطالب إلى السرير.",
            ],
          },
        ],
      },
      {
        headingEn: "What helps, and what quietly does not",
        headingAr: "ما يساعد، وما لا يساعد دون أن يبدو",
        blocks: [
          {
            kind: "p",
            en: "A parent asking \"what is your plan for the next 25 minutes?\" supports independence. A parent sitting beside the student and correcting each line creates dependence and hides what the student cannot yet do. The same distinction applies to phones: an app that blocks notifications helps; a phone on the desk in silent mode still costs attention, because the effort of ignoring it is real.",
            ar: "سؤال الوالد: «ما خطتك في الخمس والعشرين دقيقة القادمة؟» يدعم الاستقلال. أما جلوسه بجانب الطالب وتصحيح كل سطر فيصنع اعتمادًا ويخفي ما لا يستطيعه الطالب بعد. والفرق نفسه ينطبق على الهاتف: تطبيق يحجب الإشعارات يساعد، أما الهاتف على الطاولة في الوضع الصامت فيكلّف انتباهًا، لأن جهد تجاهله حقيقي.",
          },
          {
            kind: "list",
            en: [
              "Ask about the plan, not the answer.",
              "If the student is stuck for more than five minutes, they should write the question down and move on; the teacher needs to see the gap.",
              "A short break between subjects is fine; a \"quick\" phone check in the middle is not.",
              "Finish with a two-minute conversation about what was hard, not about how much was completed.",
            ],
            ar: [
              "اسأل عن الخطة، لا عن الإجابة.",
              "إذا توقف الطالب أكثر من خمس دقائق فليكتب السؤال ويتجاوزه؛ المعلم يحتاج أن يرى الفجوة.",
              "استراحة قصيرة بين المواد لا مشكلة، أما «نظرة سريعة» على الهاتف في المنتصف فليست كذلك.",
              "اختم بدقيقتين عن الصعب، لا عن كم أُنجز.",
            ],
          },
        ],
      },
      {
        headingEn: "Homework that arrives on time",
        headingAr: "واجب يصل في وقته",
        blocks: [
          {
            kind: "p",
            en: "On the platform, homework has a due date, a submission space, and a status the student can see. Submitting the same evening it is set takes two minutes and removes the risk of a forgotten deadline; if a task is genuinely unfinished, submitting what exists with a note about where it stopped gives the teacher something to respond to, which is the point of homework in the first place.",
            ar: "على المنصة، للواجب موعد تسليم ومساحة تسليم وحالة يراها الطالب. والتسليم في المساء نفسه يستغرق دقيقتين ويزيل خطر الموعد المنسي؛ وإذا كانت المهمة غير مكتملة فعلًا، فتسليم ما هو موجود مع ملاحظة عن موضع التوقف يمنح المعلم شيئًا يردّ عليه، وهو هدف الواجب أصلًا.",
          },
        ],
      },
    ],
  },
];

export function findGuideArticle(slug: string | undefined) {
  if (!slug) return undefined;
  return GUIDE_ARTICLES.find((article) => article.slug === slug);
}

export const GUIDE_UPDATED = "2026-11-24";
