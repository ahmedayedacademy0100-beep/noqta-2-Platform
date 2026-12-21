import type { PracticeTest } from "./types";

const PASSAGE =
  "حين تصبح المعرفةُ رسالةً إنسانية كما كان حالُ الخوارزمي، تتسع آفاقُ الحضارة؛ فالحفاظ على البيئة في واحاتنا المصرية مثل الخارجة واجبٌ وطنيٌّ يجمع بين أصالة الماضي واستدامة المستقبل.";

const VERSE =
  "بِقَدْرِ الكَدِّ تُكْتَسَبُ المَعالي — وَمَنْ طَلَبَ العُلا سَهِرَ اللَّيالي";

const GRAMMAR =
  "مَن يجتهدْ في طلب العلم يصلْ إلى القمة؛ هؤلاء الطلابُ أملُ الوطن، والعلماءُ هم يكتبون تاريخَه بجهودهم.";

export const arabicPrep2Test: PracticeTest = {
  slug: "arabic-prep-2",
  stage: "prep",
  subject: "arabic",
  levelEn: "Second preparatory",
  levelAr: "الصف الثاني الإعدادي",
  titleEn: "Arabic — Second preparatory: Term 1 model exam",
  titleAr: "اللغة العربية — الصف الثاني الإعدادي: نموذج امتحان الترم الأول",
  summaryEn:
    "First-term model exam for the second preparatory grade: reading, text analysis, grammar, spelling and a short essay — with model answers.",
  summaryAr:
    "نموذج امتحان الترم الأول للصف الثاني الإعدادي: قراءة ونصوص، ونحو وإملاء، وتعبير كتابي — مع الإجابات النموذجية.",
  minutes: 150,
  sourceEn: "Expected exams bank 2026/2027 — Model 2",
  sourceAr: "بنك الامتحانات الشاملة المتوقعة 2026/2027 — النموذج الثاني",
  questions: [
    {
      id: "p2-q1",
      kind: "choice",
      skill: "reading",
      context: PASSAGE,
      prompt: "المقصود بـ«استدامة المستقبل»:",
      options: [
        "إهمال الموارد",
        "استمرارية الحفاظ عليه للأجيال القادمة",
        "العودة للماضي",
        "زيادة التلوث",
      ],
      correct: 1,
      explanation:
        "الاستدامة تعني استمرار الحفاظ على البيئة والموارد للأجيال القادمة.",
    },
    {
      id: "p2-q2",
      kind: "written",
      skill: "reading",
      prompt:
        "كيف تحقّق مدينة الخارجة نموذجاً للواحة الصديقة للبيئة؟ (من دراستك للوحدة الثانية)",
      modelAnswer:
        "باستخدام الطاقة الشمسية والنظافة والمشروعات الخضراء الصديقة للبيئة.",
    },
    {
      id: "p2-q3",
      kind: "written",
      skill: "reading",
      prompt:
        "ما الرابط بين قيمة العلم عند الخوارزمي ودعوة الإمام الشافعي في «الكدّ سبيل المعالي»؟",
      modelAnswer:
        "كلاهما يرى أن العلم والمجد يُنالان بالجد والاجتهاد لخدمة الإنسانية.",
    },
    {
      id: "p2-q4",
      kind: "choice",
      skill: "reading",
      context: VERSE,
      prompt: "أسلوب الشرط في الشطر الثاني غرضه:",
      options: [
        "الترهيب",
        "الإقناع والتقرير لحقيقة ثابتة",
        "النهي",
        "الاستفهام",
      ],
      correct: 1,
      explanation:
        "أسلوب الشرط هنا يقرّر حقيقة ثابتة: من طلب العُلا سهر الليالي.",
    },
    {
      id: "p2-q5",
      kind: "choice",
      skill: "rhetoric",
      context: VERSE,
      prompt:
        "علاقة إيقاعية في مطلع القصيدة بين «الليالي» و«المعالي» تسمى:",
      options: ["طباقاً", "تصريعاً", "ترادفاً", "مقابلة"],
      correct: 1,
      explanation:
        "التصريع هو اتفاق نهاية الشطر الأول مع نهاية الشطر الثاني في الحرف والوزن.",
    },
    {
      id: "p2-q6",
      kind: "choice",
      skill: "grammar",
      context: GRAMMAR,
      prompt: "نوع «مَن» وإعراب «يصلْ» على الترتيب:",
      options: [
        "مرفوع/ موصولة",
        "مجزوم بالسكون/ شرطية جازمة",
        "منصوب/ استفهامية",
        "مبني/ نافية",
      ],
      correct: 1,
      explanation: "«مَن» اسم شرط جازم، و«يصلْ» فعل مضارع مجزوم بالسكون.",
    },
    {
      id: "p2-q7",
      kind: "choice",
      skill: "grammar",
      context: GRAMMAR,
      prompt: "الكلمتان المبنيتان من الاختيارات الآتية هما:",
      options: [
        "الطلاب والوطن",
        "القمة والعلم",
        "هؤلاء وهم",
        "تاريخه وجهودهم",
      ],
      correct: 2,
      explanation: "«هؤلاء» اسم إشارة مبني، و«هم» ضمير منفصل مبني.",
    },
    {
      id: "p2-q8",
      kind: "choice",
      skill: "grammar",
      context: GRAMMAR,
      prompt: "الفعل «يكتبون»:",
      options: [
        "مبني على الفتح",
        "مبني على السكون",
        "معرب مرفوع بثبوت النون",
        "مجزوم بحذف النون",
      ],
      correct: 2,
      explanation:
        "«يكتبون» من الأفعال الخمسة، فهو معرب مرفوع بثبوت النون.",
    },
    {
      id: "p2-q9",
      kind: "choice",
      skill: "grammar",
      context: GRAMMAR,
      prompt: "الضمير في «هم»:",
      options: [
        "بارز متصل",
        "بارز منفصل للغائب",
        "مستتر",
        "للمخاطب",
      ],
      correct: 1,
      explanation: "«هم» ضمير بارز منفصل للغائب.",
    },
    {
      id: "p2-q10",
      kind: "written",
      skill: "spelling",
      prompt:
        "صوّب الخطأ الإملائي في: «سعا المصري إلا بناء نهضتهِ بيد قويه».",
      modelAnswer:
        "الصواب: «سعى» (ألف لينة أصلها ياء)، و«إلى» (حرف جر)، و«قوية» (تاء مربوطة).",
    },
    {
      id: "p2-q11",
      kind: "written",
      skill: "writing",
      prompt:
        "اكتب مقالاً قصيراً (8–10 أسطر) عن «مسئوليتنا تجاه البيئة»، مستخدمًا أسلوب شرط واحدًا صحيحًا ومراعيًا التاء المربوطة والهاء.",
      modelAnswer:
        "يُراعى توظيف أسلوب شرط جازم صحيح، وسلامة التاء المربوطة والهاء.",
    },
  ],
};
