import { AdSlot } from "@/components/app/AdSlot";
import { SiteShell } from "@/components/landing/SiteShell";
import { PracticeCard } from "@/components/practice/PracticeCard";
import { PracticeReviewItem } from "@/components/practice/PracticeReview";
import { Button } from "@/components/ui/button";
import {
  PRACTICE_SKILL_LABELS,
  PRACTICE_STAGE_LABELS,
  PRACTICE_TESTS,
  choiceQuestions,
  testSkills,
  writtenQuestions,
  type PracticeTest,
} from "@/content/practice";
import { useI18n } from "@/i18n";
import {
  clearPracticeDraft,
  readPracticeBest,
  readPracticeDraft,
  savePracticeBest,
  savePracticeDraft,
  type PracticeBest,
  type PracticeDraft,
} from "@/lib/practice-progress";
import {
  isQuestionAnswered,
  wrongChoiceIds,
} from "@/lib/practice-grade";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Check,
  CheckCircle2,
  Clock,
  Flag,
  Info,
  ListChecks,
  PenLine,
  RotateCcw,
  Share2,
  Sparkles,
  Target,
  Trophy,
  XCircle,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";

type Phase = "intro" | "run" | "result";

/* Grading and draft helpers live in @/lib/practice-grade and
   @/lib/practice-progress so they can be unit-tested. */

function formatClock(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function PracticeRunner({ test }: { test: PracticeTest }) {
  const { pick, lang } = useI18n();
  const [phase, setPhase] = useState<Phase>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | string>>({});
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [tookSeconds, setTookSeconds] = useState(0);
  const [best, setBest] = useState<PracticeBest | null>(() =>
    readPracticeBest(test.slug),
  );
  // When set, only these questions are active ("retry missed questions only").
  const [questionIds, setQuestionIds] = useState<string[] | null>(null);
  const [draft, setDraft] = useState<PracticeDraft | null>(() =>
    readPracticeDraft(test.slug),
  );
  const [shared, setShared] = useState(false);

  // The active test is either the full test or a missed-questions-only retry.
  const activeTest = useMemo<PracticeTest>(() => {
    if (!questionIds) return test;
    const questions = test.questions.filter((question) =>
      questionIds.includes(question.id),
    );
    return questions.length ? { ...test, questions } : test;
  }, [test, questionIds]);
  const isRetry = questionIds !== null && activeTest !== test;

  const choiceQs = useMemo(() => choiceQuestions(activeTest), [activeTest]);
  const writtenQs = useMemo(() => writtenQuestions(activeTest), [activeTest]);
  const skills = useMemo(() => testSkills(activeTest), [activeTest]);
  const related = useMemo(() => {
    const same = PRACTICE_TESTS.filter(
      (item) => item.slug !== test.slug && item.stage === test.stage,
    );
    const rest = PRACTICE_TESTS.filter(
      (item) => item.slug !== test.slug && item.stage !== test.stage,
    );
    return [...same, ...rest].slice(0, 3);
  }, [test]);

  const stageLabel = PRACTICE_STAGE_LABELS[test.stage];
  const levelLabel = pick(test.levelEn, test.levelAr);
  const letters = lang === "ar" ? ["أ", "ب", "ج", "د", "هـ"] : ["A", "B", "C", "D", "E"];
  const total = activeTest.questions.length;
  const current = activeTest.questions[index] ?? activeTest.questions[0];
  const answeredCount = activeTest.questions.filter((question) =>
    isQuestionAnswered(question, answers[question.id]),
  ).length;

  useEffect(() => {
    if (phase !== "run" || startedAt === null) return;
    const tick = () => setElapsed(Math.floor((Date.now() - startedAt) / 1000));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [phase, startedAt]);

  // Autosave the attempt on this device, so an accidental reload never erases
  // the answers. Cleared on finish or when a new attempt starts.
  useEffect(() => {
    if (phase !== "run" || startedAt === null) return;
    savePracticeDraft(test.slug, {
      answers,
      index,
      startedAt,
      questionIds: isRetry ? (questionIds ?? undefined) : undefined,
    });
  }, [phase, startedAt, answers, index, test.slug, isRetry, questionIds]);

  const correctCount = choiceQs.filter(
    (question) => answers[question.id] === question.correct,
  ).length;
  const percent = choiceQs.length
    ? Math.round((correctCount / choiceQs.length) * 100)
    : 100;

  const jumpTo = (nextIndex: number) => {
    setIndex(nextIndex);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const begin = (
    ids: string[] | null,
    initialAnswers: Record<string, number | string>,
  ) => {
    setQuestionIds(ids);
    setAnswers(initialAnswers);
    setIndex(0);
    setElapsed(0);
    setTookSeconds(0);
    setStartedAt(Date.now());
    setShared(false);
    clearPracticeDraft(test.slug);
    setDraft(null);
    setPhase("run");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const start = () => begin(null, {});

  /** Continue an unfinished attempt saved on this device. */
  const resume = () => {
    if (!draft) return;
    const restored = draft.questionIds
      ? test.questions.filter((question) => draft.questionIds?.includes(question.id))
      : test.questions;
    const count = restored.length || test.questions.length;
    setQuestionIds(draft.questionIds ?? null);
    setAnswers(draft.answers);
    setIndex(Math.max(0, Math.min(count - 1, draft.index)));
    setStartedAt(draft.startedAt);
    setElapsed(Math.max(0, Math.floor((Date.now() - draft.startedAt) / 1000)));
    setTookSeconds(0);
    setShared(false);
    setPhase("run");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /** Practise only the multiple-choice questions missed in this attempt. */
  const retryWrong = () => {
    const ids = wrongChoiceIds(activeTest.questions, answers);
    if (!ids.length) return;
    begin(ids, {});
  };

  const finish = () => {
    if (phase !== "run") return;
    const unanswered = activeTest.questions.filter(
      (question) => !isQuestionAnswered(question, answers[question.id]),
    ).length;
    if (unanswered > 0) {
      const ok = window.confirm(
        pick(
          `You left ${unanswered} question(s) unanswered. Finish and see the result anyway?`,
          `تركت ${unanswered} سؤالًا بدون إجابة. هل تريد إنهاء الاختبار وعرض النتيجة رغم ذلك؟`,
        ),
      );
      if (!ok) return;
    }
    const seconds = startedAt
      ? Math.floor((Date.now() - startedAt) / 1000)
      : elapsed;
    setTookSeconds(seconds);
    setElapsed(seconds);
    // Only a full attempt updates the saved best score; a missed-questions
    // retry is extra practice and never overwrites it.
    if (!isRetry) {
      const saved = savePracticeBest(test.slug, {
        percent,
        correct: correctCount,
        total: choiceQs.length,
        at: Date.now(),
      });
      setBest(saved);
    }
    clearPracticeDraft(test.slug);
    setDraft(null);
    setPhase("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* ------------------------------- Intro ------------------------------- */
  if (phase === "intro") {
    return (
      <SiteShell>
        <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
          <Link
            to="/practice"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
          >
            <ArrowLeft className="size-3.5 rtl:rotate-180" aria-hidden />
            {pick("All free tests", "كل الاختبارات المجانية")}
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="chip">{levelLabel}</span>
            <span className="chip">
              {pick(stageLabel.en, stageLabel.ar)}
            </span>
            <span className="chip gap-1">
              <Clock className="size-3.5" aria-hidden />
              {pick(
                `Suggested time: ${test.minutes} min`,
                `الوقت المقترح: ${test.minutes} دقيقة`,
              )}
            </span>
            {best ? (
              <span className="chip gap-1 border-emerald-400/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                <Trophy className="size-3.5" aria-hidden />
                {pick(`Your best: ${best.percent}%`, `أفضل نتيجة لك: ${best.percent}%`)}
              </span>
            ) : null}
          </div>

          <h1 className="mt-4 text-2xl leading-snug font-black tracking-tight sm:text-3xl lg:text-4xl">
            {pick(test.titleEn, test.titleAr)}
          </h1>
          <p className="mt-3 text-sm leading-8 text-muted-foreground sm:text-base">
            {pick(test.summaryEn, test.summaryAr)}
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="nq-card p-4">
              <ListChecks className="size-4 text-primary" aria-hidden />
              <p className="mt-2 text-2xl font-black">{total}</p>
              <p className="text-xs text-muted-foreground">
                {pick("questions in total", "سؤالًا في الاختبار")}
              </p>
            </div>
            <div className="nq-card p-4">
              <CheckCircle2 className="size-4 text-emerald-500" aria-hidden />
              <p className="mt-2 text-2xl font-black">{choiceQs.length}</p>
              <p className="text-xs text-muted-foreground">
                {pick(
                  "multiple-choice, marked automatically",
                  "اختيار من متعدد يُصحَّح تلقائيًا",
                )}
              </p>
            </div>
            <div className="nq-card p-4">
              <PenLine className="size-4 text-amber-500" aria-hidden />
              <p className="mt-2 text-2xl font-black">{writtenQs.length}</p>
              <p className="text-xs text-muted-foreground">
                {pick(
                  "written, with model answers",
                  "سؤالًا مقاليًا بإجابة نموذجية",
                )}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-[11px] font-bold tracking-wide text-muted-foreground uppercase">
              {pick("Skills covered", "المهارات التي يغطيها الاختبار")}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span key={skill} className="chip">
                  {pick(
                    PRACTICE_SKILL_LABELS[skill].en,
                    PRACTICE_SKILL_LABELS[skill].ar,
                  )}
                </span>
              ))}
            </div>
          </div>

          {draft ? (
            <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-amber-400/50 bg-amber-500/10 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-extrabold">
                  {pick("You have an unfinished attempt", "لديك محاولة غير مكتملة")}
                </p>
                <p className="mt-0.5 text-xs leading-6 text-muted-foreground">
                  {pick(
                    `You answered ${Object.keys(draft.answers).length} question(s) and stopped at question ${draft.index + 1}. Your answers are saved on this device.`,
                    `أجبت عن ${Object.keys(draft.answers).length} سؤالًا وتوقفت عند السؤال ${draft.index + 1}. إجاباتك محفوظة على هذا الجهاز.`,
                  )}
                </p>
              </div>
              <Button className="gap-2" onClick={resume}>
                <RotateCcw className="size-4" aria-hidden />
                {pick("Continue where you stopped", "أكمل من حيث توقفت")}
              </Button>
            </div>
          ) : null}

          <div className="nq-card mt-6 p-5 sm:p-6">
            <h2 className="text-base font-extrabold">
              {pick("Before you start", "قبل أن تبدأ")}
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-7 text-muted-foreground">
              <li className="flex gap-2.5">
                <Check className="mt-1.5 size-4 shrink-0 text-emerald-500" aria-hidden />
                {pick(
                  "Free and open to everyone, of every age. No account and no sign-in.",
                  "مجاني ومتاح للجميع من كل الأعمار. لا يحتاج حسابًا ولا تسجيل دخول.",
                )}
              </li>
              <li className="flex gap-2.5">
                <Check className="mt-1.5 size-4 shrink-0 text-emerald-500" aria-hidden />
                {pick(
                  "Questions are not timed one by one. The suggested time is a guide, and you can move between questions freely.",
                  "لا يوجد مؤقت إجباري لكل سؤال. الوقت المقترح للإرشاد فقط، ويمكنك التنقل بين الأسئلة بحرية.",
                )}
              </li>
              <li className="flex gap-2.5">
                <Check className="mt-1.5 size-4 shrink-0 text-emerald-500" aria-hidden />
                {pick(
                  "Multiple-choice questions are corrected when you finish. Written questions show a model answer in the review.",
                  "تُصحَّح أسئلة الاختيار من متعدد عند الإنهاء، وتظهر الأسئلة المقالية بإجاباتها النموذجية في المراجعة.",
                )}
              </li>
              <li className="flex gap-2.5">
                <Check className="mt-1.5 size-4 shrink-0 text-emerald-500" aria-hidden />
                {pick(
                  "Your answers are saved on this device while you work, so an accidental reload does not erase them. Your best score is saved on this device only.",
                  "تُحفظ إجاباتك على جهازك أثناء العمل، فلا تمحوها إعادة تحميل عرضية. وتُحفظ أفضل نتيجة على جهازك وحده.",
                )}
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button size="lg" className="gap-2" onClick={start}>
                <Sparkles className="size-4" aria-hidden />
                {pick("Start the test now", "ابدأ الاختبار الآن")}
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
              </Button>
              <Link
                to="/practice"
                className="text-xs font-bold text-muted-foreground hover:text-foreground"
              >
                {pick("Choose another test", "اختر اختبارًا آخر")}
              </Link>
            </div>
          </div>

          <p className="mt-5 text-xs leading-6 text-muted-foreground">
            {pick("Source: ", "المصدر: ")}
            {pick(test.sourceEn, test.sourceAr)}.{" "}
            {pick(
              "This is a free practice test for self-study; it does not replace your school's official assessment.",
              "هذا اختبار تدريبي مجاني للمراجعة الذاتية، ولا يُغني عن اختبار مدرستك الرسمي.",
            )}
          </p>
          <AdSlot className="mx-auto mt-10 w-full max-w-3xl" />
        </div>
      </SiteShell>
    );
  }

  /* -------------------------------- Run -------------------------------- */
  if (phase === "run") {
    return (
      <SiteShell>
        <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:py-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/practice"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-3.5 rtl:rotate-180" aria-hidden />
              {pick("Exit to all tests", "خروج إلى كل الاختبارات")}
            </Link>
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip gap-1">
                <Clock className="size-3.5" aria-hidden />
                {formatClock(elapsed)}
              </span>
              <span className="chip">
                {pick(
                  `${answeredCount}/${total} answered`,
                  `${answeredCount}/${total} تمّت الإجابة`,
                )}
              </span>
            </div>
          </div>

          <h1 className="mt-3 text-lg font-black tracking-tight sm:text-xl">
            {pick(test.titleEn, test.titleAr)}
          </h1>
          <div
            className="mt-3 h-2 overflow-hidden rounded-full bg-secondary"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={total}
            aria-valuenow={index + 1}
          >
            <div
              className="h-full rounded-full bg-primary transition-[width] duration-300"
              style={{ width: `${((index + 1) / total) * 100}%` }}
            />
          </div>
          <p className="mt-1.5 text-xs text-muted-foreground">
            {pick(
              `Question ${index + 1} of ${total}`,
              `السؤال ${index + 1} من ${total}`,
            )}
          </p>

          <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1fr)_240px]">
            <div className="nq-card p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip">
                  {pick(
                    PRACTICE_SKILL_LABELS[current.skill].en,
                    PRACTICE_SKILL_LABELS[current.skill].ar,
                  )}
                </span>
                <span className="chip gap-1">
                  {current.kind === "choice" ? (
                    <ListChecks className="size-3.5" aria-hidden />
                  ) : (
                    <PenLine className="size-3.5" aria-hidden />
                  )}
                  {current.kind === "choice"
                    ? pick("Multiple choice", "اختيار من متعدد")
                    : pick("Written question", "سؤال مقالي")}
                </span>
              </div>

              {current.context ? (
                <div
                  dir="auto"
                  className="mt-4 rounded-2xl border-s-4 border-primary/50 bg-secondary/45 p-4 text-sm leading-8 whitespace-pre-line"
                >
                  {current.context}
                </div>
              ) : null}

              <h2
                dir="auto"
                className="mt-4 text-lg leading-8 font-extrabold sm:text-xl"
              >
                {current.prompt}
              </h2>

              {current.kind === "choice" ? (
                <div
                  role="radiogroup"
                  aria-label={pick(
                    `Question ${index + 1}`,
                    `السؤال ${index + 1}`,
                  )}
                  className="mt-5 grid gap-2.5"
                >
                  {current.options.map((option, optionIndex) => {
                    const selected = answers[current.id] === optionIndex;
                    return (
                      <button
                        key={`${current.id}-${optionIndex}`}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        dir="auto"
                        onClick={() =>
                          setAnswers((previous) => ({
                            ...previous,
                            [current.id]: optionIndex,
                          }))
                        }
                        className={cn(
                          "flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-start text-sm font-semibold transition-all",
                          selected
                            ? "border-primary bg-primary/8 shadow-[0_10px_24px_-20px_rgb(52_120_246/0.9)]"
                            : "border-border/70 bg-background hover:-translate-y-0.5 hover:border-primary/45 hover:bg-primary/5",
                        )}
                      >
                        <span
                          className={cn(
                            "grid size-7 shrink-0 place-items-center rounded-lg text-xs font-black",
                            selected
                              ? "bg-primary text-primary-foreground"
                              : "bg-secondary text-muted-foreground",
                          )}
                        >
                          {letters[optionIndex] ?? optionIndex + 1}
                        </span>
                        <span className="flex-1">{option}</span>
                        {selected ? (
                          <Check className="size-4 shrink-0 text-primary" aria-hidden />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-5">
                  <label
                    htmlFor="practice-written-answer"
                    className="text-xs font-bold text-muted-foreground"
                  >
                    {pick("Your answer (optional)", "إجابتك (اختياري)")}
                  </label>
                  <textarea
                    id="practice-written-answer"
                    rows={6}
                    dir="auto"
                    value={
                      typeof answers[current.id] === "string"
                        ? (answers[current.id] as string)
                        : ""
                    }
                    onChange={(event) =>
                      setAnswers((previous) => ({
                        ...previous,
                        [current.id]: event.target.value,
                      }))
                    }
                    placeholder={pick(
                      "Write your answer here, then compare it with the model answer after you finish…",
                      "اكتب إجابتك هنا، ثم قارنها بالإجابة النموذجية بعد إنهاء الاختبار…",
                    )}
                    className="mt-2 w-full rounded-2xl border border-border bg-background p-3 text-sm leading-7 outline-none placeholder:text-muted-foreground/60 focus:border-primary/50"
                  />
                  <p className="mt-2 flex items-start gap-1.5 text-xs leading-6 text-muted-foreground">
                    <Info className="mt-1 size-3.5 shrink-0" aria-hidden />
                    {pick(
                      "Written answers are not auto-marked. You will see the model answer in the review.",
                      "الأسئلة المقالية لا تُصحَّح تلقائيًا؛ ستجد الإجابة النموذجية في المراجعة.",
                    )}
                  </p>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-5">
                <Button
                  variant="outline"
                  className="gap-1.5"
                  disabled={index === 0}
                  onClick={() => jumpTo(Math.max(0, index - 1))}
                >
                  <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden />
                  {pick("Previous", "السابق")}
                </Button>
                {index + 1 >= total ? (
                  <Button className="gap-1.5" onClick={finish}>
                    {pick("Finish and show result", "إنهاء الاختبار وعرض النتيجة")}
                    <CheckCircle2 className="size-4" aria-hidden />
                  </Button>
                ) : (
                  <Button
                    className="gap-1.5"
                    onClick={() => jumpTo(Math.min(total - 1, index + 1))}
                  >
                    {pick("Next question", "السؤال التالي")}
                    <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
                  </Button>
                )}
              </div>
            </div>

            <aside className="space-y-4">
              <div className="nq-card p-4">
                <p className="text-xs font-extrabold">
                  {pick("Question map", "خريطة الأسئلة")}
                </p>
                <div className="mt-3 grid grid-cols-6 gap-2 lg:grid-cols-5">
                  {activeTest.questions.map((question, questionIndex) => {
                    const answered = isQuestionAnswered(question, answers[question.id]);
                    const active = questionIndex === index;
                    return (
                      <button
                        key={question.id}
                        type="button"
                        onClick={() => jumpTo(questionIndex)}
                        aria-label={pick(
                          `Question ${questionIndex + 1}`,
                          `السؤال ${questionIndex + 1}`,
                        )}
                        aria-current={active ? "step" : undefined}
                        className={cn(
                          "grid aspect-square place-items-center rounded-lg border text-xs font-bold transition-colors",
                          active
                            ? "border-primary bg-primary text-primary-foreground"
                            : answered
                              ? "border-emerald-400/60 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                              : "border-border text-muted-foreground hover:border-primary/40",
                        )}
                      >
                        {questionIndex + 1}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <span className="size-2 rounded-full bg-primary" aria-hidden />
                    {pick("Current", "الحالي")}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="size-2 rounded-full bg-emerald-500" aria-hidden />
                    {pick("Answered", "تمّت الإجابة")}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="size-2 rounded-full border border-border" aria-hidden />
                    {pick("Open", "بدون إجابة")}
                  </span>
                </div>
              </div>
              <Button className="w-full gap-2" onClick={finish}>
                <Target className="size-4" aria-hidden />
                {pick("Finish the test", "إنهاء الاختبار")}
              </Button>
              <p className="text-[11px] leading-5 text-muted-foreground">
                {pick(
                  `Suggested time: ${test.minutes} minutes. The timer is a guide — you are not locked out.`,
                  `الوقت المقترح: ${test.minutes} دقيقة. المؤقّت للإرشاد فقط ولا يمنعك من الإنهاء.`,
                )}
              </p>
            </aside>
          </div>
        </div>
      </SiteShell>
    );
  }

  /* ------------------------------- Result ------------------------------ */
  const wrongCount = choiceQs.length - correctCount;
  const verdict =
    percent >= 85
      ? {
          title: pick("Excellent work!", "عمل ممتاز!"),
          note: pick(
            "You have a strong grip on this material. Try another test or explain a question to someone else.",
            "إتقانك للمادة قوي. جرّب اختبارًا آخر أو اشرح سؤالًا لغيرك.",
          ),
        }
      : percent >= 70
        ? {
            title: pick("Good job!", "نتيجة جيدة!"),
            note: pick(
              "Review the questions you missed below, then retake the test to lock it in.",
              "راجع الأسئلة التي أخطأت فيها بالأسفل، ثم أعد الاختبار لتثبيت ما تعلمته.",
            ),
          }
        : percent >= 50
          ? {
              title: pick("Almost there", "قريب من الهدف"),
              note: pick(
                "Read the explanations below calmly, then try again — every answer is explained.",
                "اقرأ الشروح بالأسفل بهدوء ثم أعد المحاولة؛ كل إجابة موضحة.",
              ),
            }
          : {
              title: pick("Keep practising", "واصل التدريب"),
              note: pick(
                "Do not worry about the score. Study the model answers and explanations below, then retake the test.",
                "لا تقلق من النتيجة. ادرس الإجابات النموذجية والشروح بالأسفل ثم أعد الاختبار.",
              ),
            };

  const shareResult = () => {
    const text = pick(
      `I scored ${percent}% on “${test.titleEn}” — a free practice test on Bayyina Academy.`,
      `حصلت على ${percent}% في «${test.titleAr}» — اختبار تدريبي مجاني على أكاديمية بيّنة.`,
    );
    const url = `${window.location.origin}/practice/${test.slug}`;
    const done = () => {
      setShared(true);
      window.setTimeout(() => setShared(false), 2500);
    };
    if (typeof navigator.share === "function") {
      void navigator
        .share({ title: pick(test.titleEn, test.titleAr), text, url })
        .then(done)
        .catch(() => undefined);
      return;
    }
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard
        .writeText(`${text} ${url}`)
        .then(done)
        .catch(() => undefined);
      return;
    }
    window.prompt(text, url);
  };

  const skillRows = skills.map((skill) => {
    const items = activeTest.questions.filter((question) => question.skill === skill);
    const choices = items.filter((question) => question.kind === "choice");
    const correct = choices.filter(
      (question) =>
        question.kind === "choice" &&
        answers[question.id] === question.correct,
    ).length;
    return {
      skill,
      total: choices.length,
      correct,
      written: items.length - choices.length,
    };
  });

  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
        <Link
          to="/practice"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
        >
          <ArrowLeft className="size-3.5 rtl:rotate-180" aria-hidden />
          {pick("All free tests", "كل الاختبارات المجانية")}
        </Link>

        <div className="nq-card mt-5 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip">{levelLabel}</span>
            <span className="chip">{pick(stageLabel.en, stageLabel.ar)}</span>
            {best ? (
              <span className="chip gap-1 border-emerald-400/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                <Trophy className="size-3.5" aria-hidden />
                {pick(`Best score: ${best.percent}%`, `أفضل نتيجة: ${best.percent}%`)}
              </span>
            ) : null}
          </div>

          <h1 className="mt-3 text-2xl leading-snug font-black tracking-tight sm:text-3xl">
            {pick(test.titleEn, test.titleAr)}
          </h1>

          <div className="mt-6 flex flex-col items-center gap-5 text-center sm:flex-row sm:text-start">
            <div className="grid size-28 shrink-0 place-items-center rounded-full border-8 border-primary/20 bg-primary/5">
              <span className="text-3xl font-black text-primary">{percent}%</span>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-extrabold">{verdict.title}</h2>
              <p className="mt-1 text-sm leading-7 text-muted-foreground">
                {verdict.note}
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
                <span className="chip gap-1 text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="size-3.5" aria-hidden />
                  {pick(
                    `${correctCount} correct`,
                    `${correctCount} إجابة صحيحة`,
                  )}
                </span>
                <span className="chip gap-1 text-rose-700 dark:text-rose-300">
                  <XCircle className="size-3.5" aria-hidden />
                  {pick(`${wrongCount} incorrect`, `${wrongCount} إجابة خاطئة`)}
                </span>
                <span className="chip gap-1">
                  <PenLine className="size-3.5" aria-hidden />
                  {pick(
                    `${writtenQs.length} written`,
                    `${writtenQs.length} سؤال مقالي`,
                  )}
                </span>
                <span className="chip gap-1">
                  <Clock className="size-3.5" aria-hidden />
                  {formatClock(tookSeconds)}
                </span>
              </div>
            </div>
          </div>

          {isRetry ? (
            <p className="mt-4 rounded-xl border border-primary/25 bg-primary/5 px-3 py-2 text-xs font-semibold text-primary">
              {pick(
                "This was a retry of the questions you missed. Your saved best score did not change.",
                "كانت هذه إعادة للأسئلة التي أخطأت فيها فقط، ولم تتغير أفضل نتيجة محفوظة.",
              )}
            </p>
          ) : null}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Button className="gap-2" onClick={start}>
              <RotateCcw className="size-4" aria-hidden />
              {pick("Try the full test again", "أعد الاختبار كاملًا")}
            </Button>
            {wrongCount > 0 ? (
              <Button variant="secondary" className="gap-2" onClick={retryWrong}>
                <Target className="size-4" aria-hidden />
                {pick(
                  `Retry the ${wrongCount} missed question(s)`,
                  `أعد الأسئلة التي أخطأت فيها (${wrongCount})`,
                )}
              </Button>
            ) : null}
            <Button variant="outline" className="gap-2" onClick={shareResult}>
              <Share2 className="size-4" aria-hidden />
              {shared
                ? pick("Score and link copied", "تم نسخ النتيجة والرابط")
                : pick("Share my result", "شارك نتيجتك")}
            </Button>
            <Button asChild variant="outline" className="gap-2">
              <Link to="/practice">
                <BookOpenCheck className="size-4" aria-hidden />
                {pick("Another test", "اختبار آخر")}
              </Link>
            </Button>
            <Button asChild variant="ghost" className="gap-2">
              <a href="#review">
                {pick("Review the answers", "راجع الإجابات")}
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
              </a>
            </Button>
          </div>
          <p className="mt-3 text-[11px] leading-5 text-muted-foreground">
            {pick(
              "The percentage counts the multiple-choice questions. Written questions are reviewed with model answers below.",
              "النسبة تُحسب على أسئلة الاختيار من متعدد، والأسئلة المقالية تُراجع بنماذج الإجابة بالأسفل.",
            )}
          </p>
        </div>

        <div className="nq-card mt-5 p-5 sm:p-6">
          <h2 className="text-base font-extrabold">
            {pick("Result by skill", "النتيجة حسب المهارة")}
          </h2>
          <div className="mt-4 space-y-3">
            {skillRows.map((row) => {
              const label = PRACTICE_SKILL_LABELS[row.skill];
              const rowPercent = row.total
                ? Math.round((row.correct / row.total) * 100)
                : 0;
              return (
                <div key={row.skill}>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                    <span>{pick(label.en, label.ar)}</span>
                    <span className="text-muted-foreground">
                      {row.total
                        ? pick(
                            `${row.correct}/${row.total} correct`,
                            `${row.correct}/${row.total} صحيحة`,
                          )
                        : pick("written", "مقالي")}
                      {row.total && row.written
                        ? pick(` · ${row.written} written`, ` · ${row.written} مقالي`)
                        : ""}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${rowPercent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <AdSlot className="mx-auto mt-8 w-full max-w-3xl" />

        <section id="review" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
            {pick("Answer review", "مراجعة الإجابات")}
          </h2>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            {pick(
              "Every question with your answer, the correct answer and the reason behind it. Written questions show a model answer so you can compare it with what you wrote.",
              "كل سؤال مع إجابتك والإجابة الصحيحة وسببها. والأسئلة المقالية تعرض إجابة نموذجية لتقارنها بما كتبته.",
            )}
          </p>
          <div className="mt-6 space-y-5">
            {activeTest.questions.map((question, questionIndex) => (
              <PracticeReviewItem
                key={question.id}
                question={question}
                index={questionIndex}
                answer={answers[question.id]}
              />
            ))}
          </div>
        </section>

        <p className="mt-6 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          <Flag className="size-3.5 text-primary" aria-hidden />
          {pick("Found a mistake in a question or an answer?", "وجدت خطأ في سؤال أو إجابة؟")}{" "}
          <Link to="/contact" className="font-bold text-primary hover:underline">
            {pick("Report it through the contact form", "أبلغنا عبر نموذج التواصل")}
          </Link>
        </p>

        <AdSlot className="mx-auto mt-10 w-full max-w-3xl" />

        {related.length ? (
          <section className="mt-10">
            <h2 className="text-lg font-extrabold">
              {pick("More free tests to try", "اختبارات مجانية أخرى يمكنك تجربتها")}
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <PracticeCard key={item.slug} test={item} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </SiteShell>
  );
}
