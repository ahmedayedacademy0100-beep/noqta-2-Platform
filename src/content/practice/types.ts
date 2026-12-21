/**
 * Public practice tests.
 *
 * These tests come from the study PDFs the owner supplied (the Arabic
 * expected-exams bank for grades 6–12 and the practical English guide). They
 * are static content on purpose: readable without an account, open to every
 * age, and indexable as real pages. Nothing here touches the signed-in
 * school platform.
 */
export type PracticeStage = "prep" | "secondary" | "english";

export type PracticeSkill =
  | "reading"
  | "grammar"
  | "spelling"
  | "rhetoric"
  | "literature"
  | "writing"
  | "vocabulary"
  | "expressions"
  | "language";

export type PracticeChoiceQuestion = {
  id: string;
  kind: "choice";
  skill: PracticeSkill;
  /** Passage, verse or sentence shown above the question. */
  context?: string;
  prompt: string;
  options: string[];
  /** Zero-based index into `options`. */
  correct: number;
  explanation?: string;
};

export type PracticeWrittenQuestion = {
  id: string;
  kind: "written";
  skill: PracticeSkill;
  context?: string;
  prompt: string;
  modelAnswer: string;
};

export type PracticeQuestion = PracticeChoiceQuestion | PracticeWrittenQuestion;

export type PracticeTest = {
  slug: string;
  stage: PracticeStage;
  subject: "arabic" | "english";
  levelEn: string;
  levelAr: string;
  titleEn: string;
  titleAr: string;
  summaryEn: string;
  summaryAr: string;
  minutes: number;
  sourceEn: string;
  sourceAr: string;
  questions: PracticeQuestion[];
};

export const PRACTICE_STAGE_ORDER: PracticeStage[] = [
  "prep",
  "secondary",
  "english",
];

export const PRACTICE_STAGE_LABELS: Record<
  PracticeStage,
  { en: string; ar: string; hintEn: string; hintAr: string }
> = {
  prep: {
    en: "Preparatory school",
    ar: "المرحلة الإعدادية",
    hintEn: "Arabic language — first term models and reviews.",
    hintAr: "اللغة العربية — نماذج ومراجعات الترم الأول.",
  },
  secondary: {
    en: "Secondary & Baccalaureate",
    ar: "الثانوية والبكالوريا",
    hintEn: "First secondary, second secondary (Baccalaureate) and Thanaweya Amma.",
    hintAr: "أولى ثانوي، وثانية ثانوي بكالوريا، والثالث الثانوي العام.",
  },
  english: {
    en: "Practical English",
    ar: "الإنجليزية العملية",
    hintEn: "Everyday words, business vocabulary, phrasal verbs, idioms and formal English.",
    hintAr: "كلمات الحياة اليومية، ولغة العمل، والأفعال المركّبة، والتعبيرات الشائعة، والإنجليزي الرسمي.",
  },
};

export const PRACTICE_SKILL_LABELS: Record<
  PracticeSkill,
  { en: string; ar: string }
> = {
  reading: { en: "Reading & texts", ar: "القراءة والنصوص" },
  grammar: { en: "Grammar", ar: "النحو" },
  spelling: { en: "Spelling", ar: "الإملاء" },
  rhetoric: { en: "Rhetoric", ar: "البلاغة" },
  literature: { en: "Literature & story", ar: "الأدب والقصة" },
  writing: { en: "Writing", ar: "التعبير" },
  vocabulary: { en: "Vocabulary", ar: "المفردات" },
  expressions: { en: "Idioms & expressions", ar: "التعبيرات والأفعال المركّبة" },
  language: { en: "Language use", ar: "قواعد الاستخدام" },
};

export const PRACTICE_SKILL_ORDER: PracticeSkill[] = [
  "reading",
  "grammar",
  "spelling",
  "rhetoric",
  "literature",
  "writing",
  "vocabulary",
  "expressions",
  "language",
];

export function choiceQuestions(test: PracticeTest): PracticeChoiceQuestion[] {
  return test.questions.filter(
    (question): question is PracticeChoiceQuestion => question.kind === "choice",
  );
}

export function writtenQuestions(test: PracticeTest): PracticeWrittenQuestion[] {
  return test.questions.filter(
    (question): question is PracticeWrittenQuestion => question.kind === "written",
  );
}

/** Skills a test actually covers, in the shared display order. */
export function testSkills(test: PracticeTest): PracticeSkill[] {
  const present = new Set(test.questions.map((question) => question.skill));
  return PRACTICE_SKILL_ORDER.filter((skill) => present.has(skill));
}

export function formatMinutes(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest}`;
  if (rest === 0) return `${hours}`;
  return `${hours}:${String(rest).padStart(2, "0")}`;
}
