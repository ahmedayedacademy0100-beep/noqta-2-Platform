import type { PracticeTest } from "./types";

const PASSAGE =
  "العلماء المصريون يثبتون دائمًا أن العزيمة تصنع المستحيل؛ فقد جمع ابن النفيس بين دقة البحث العلمي والرحمة في علاج المرضى، فترك بصمةً خالدة في الطب البشري، وأصبح قدوةً للشباب في كل العصور.";

const VERSE =
  "يا مِصْرُ يا وَطَنَ الضِّياءِ وَحِصْنَهُ — في كُلِّ قَلْبٍ مِنْ ثَراكِ وِسامُ";

const GRAMMAR =
  "ظنّ الطالبُ النجاحَ سهلاً، لكنه علم أن الجدَّ يصنع المعجزات، فسعى في طلب العلم، واستعان بربه، وفهم درسه فهمًا دقيقًا.";

export const arabicPrep1Test: PracticeTest = {
  slug: "arabic-prep-1",
  stage: "prep",
  subject: "arabic",
  levelEn: "First preparatory",
  levelAr: "الصف الأول الإعدادي",
  titleEn: "Arabic — First preparatory: Term 1 model exam",
  titleAr: "اللغة العربية — الصف الأول الإعدادي: نموذج امتحان الترم الأول",
  summaryEn:
    "A full first-term model exam: reading and texts, grammar and spelling, and writing — with explained model answers.",
  summaryAr:
    "نموذج امتحان كامل على مواصفات الورقة الرسمية: قراءة متحررة ونصوص، ونحو وإملاء، وتعبير كتابي — مع إجابات نموذجية مشروحة.",
  minutes: 150,
  sourceEn: "Expected exams bank 2026/2027 — Model 1",
  sourceAr: "بنك الامتحانات الشاملة المتوقعة 2026/2027 — النموذج الأول",
  questions: [
    {
      id: "p1-q1",
      kind: "choice",
      skill: "reading",
      context: PASSAGE,
      prompt: "المراد بكلمة «بصمةً» في السياق السابق:",
      options: ["خطأً", "أثراً باقياً", "صراعاً", "حيرةً"],
      correct: 1,
      explanation:
        "«البصمة الخالدة» هنا تعني الأثر الباقي الذي تركه ابن النفيس في الطب البشري.",
    },
    {
      id: "p1-q2",
      kind: "choice",
      skill: "reading",
      context: PASSAGE,
      prompt:
        "ضع علامة (✓) أو (✗): اعتمد ابن النفيس على العلم وحده وأغفل الجانب الإنساني في علاج المرضى.",
      options: ["✓ صواب", "✗ خطأ"],
      correct: 1,
      explanation:
        "العبارة خاطئة؛ فقد جمع ابن النفيس بين دقة البحث العلمي والرحمة في علاج المرضى.",
    },
    {
      id: "p1-q3",
      kind: "written",
      skill: "reading",
      prompt:
        "ما الصفة التي تجمع بين ابن النفيس والبطل أحمد صابر المنسي من خلال دراستك للوحدتين الأولى والثالثة؟",
      modelAnswer:
        "الصفة الجامعة هي التضحية والعطاء والإخلاص للوطن والإنسانية.",
    },
    {
      id: "p1-q4",
      kind: "choice",
      skill: "reading",
      context: VERSE,
      prompt: "في قوله «يا مِصْرُ» أسلوب نداء غرضه:",
      options: ["التحذير", "التعظيم والاعتزاز", "السخرية", "التوبيخ"],
      correct: 1,
      explanation: "نداء مصر هنا يحمل تعظيمًا لها واعتزازًا بمكانتها.",
    },
    {
      id: "p1-q5",
      kind: "written",
      skill: "rhetoric",
      context: VERSE,
      prompt: "ما الجمال في قوله «وطنَ الضياءِ وحصنَهُ»؟",
      modelAnswer:
        "تشبيه لمصر بالضياء وبالحصن المنيع الذي يحمي أبناءه.",
    },
    {
      id: "p1-q6",
      kind: "choice",
      skill: "grammar",
      context: GRAMMAR,
      prompt: "الفعل «ظنّ» ينصب مفعولين هما:",
      options: [
        "الطالبُ والنجاحَ",
        "النجاحَ وسهلاً",
        "الطالبُ وسهلاً",
        "مفعول واحد فقط",
      ],
      correct: 1,
      explanation:
        "«ظنّ» من أفعال القلوب التي تنصب مفعولين: أولهما «النجاحَ» والثاني «سهلاً».",
    },
    {
      id: "p1-q7",
      kind: "choice",
      skill: "grammar",
      context: GRAMMAR,
      prompt: "الفعل «سعى» من حيث الصحة والاعتلال هو فعل:",
      options: ["صحيح سالم", "معتل مثال", "معتل أجوف", "معتل ناقص"],
      correct: 3,
      explanation: "«سعى» آخره حرف علة (الألف)، فهو معتل ناقص.",
    },
    {
      id: "p1-q8",
      kind: "choice",
      skill: "grammar",
      context: GRAMMAR,
      prompt: "الفعل «استعان» من حيث التجرد والزيادة هو فعل:",
      options: [
        "مجرد ثلاثي",
        "مزيد بحرفين",
        "مزيد بثلاثة أحرف",
        "مجرد رباعي",
      ],
      correct: 2,
      explanation:
        "زِيد على جذره (ع و ن) ثلاثة أحرف هي الألف والسين والتاء (استـ)، فهو مزيد بثلاثة أحرف.",
    },
    {
      id: "p1-q9",
      kind: "choice",
      skill: "grammar",
      context: GRAMMAR,
      prompt: "الفعل «فهم» في جملة «فهم درسه»:",
      options: [
        "لازم",
        "متعدٍّ لمفعول واحد",
        "متعدٍّ لمفعولين",
        "ناسخ",
      ],
      correct: 1,
      explanation: "«فهم» فعل متعدٍّ اكتفى بمفعول واحد هو «درسه».",
    },
    {
      id: "p1-q10",
      kind: "written",
      skill: "spelling",
      prompt:
        "صوّب الخطأ الإملائي في: «حضر إبن المعلم مبكراً، وسأل عن مؤدّب الفصل»، مع بيان سبب كتابة الهمزة في «مؤدّب».",
      modelAnswer:
        "الصواب: «ابن» بهمزة وصل؛ و«مؤدّب» همزة متوسطة مضموم ما قبلها مفتوحة، فكُتبت على الواو.",
    },
    {
      id: "p1-q11",
      kind: "written",
      skill: "writing",
      prompt:
        "اكتب فقرة (6–8 أسطر) في صورة «سيرة غيرية» عن شخصية مصرية أُلهمتَ بها (مثل د. أحمد زويل)، مراعيًا ضمير الغائب وعلامات الترقيم.",
      modelAnswer:
        "تُصحَّح السيرة الغيرية بضمير الغائب، وذكر الإنجازات، وتنظيم الأفكار.",
    },
  ],
};
