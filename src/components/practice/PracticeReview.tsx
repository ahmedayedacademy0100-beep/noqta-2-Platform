import {
  PRACTICE_SKILL_LABELS,
  type PracticeQuestion,
} from "@/content/practice";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";
import { Check, CheckCircle2, Info, Lightbulb, XCircle } from "lucide-react";

/** One question inside the result review: answer, correct option, why. */
export function PracticeReviewItem({
  question,
  index,
  answer,
}: {
  question: PracticeQuestion;
  index: number;
  answer: number | string | undefined;
}) {
  const { pick, lang } = useI18n();
  const letters = lang === "ar" ? ["أ", "ب", "ج", "د", "هـ"] : ["A", "B", "C", "D", "E"];
  const skill = PRACTICE_SKILL_LABELS[question.skill];
  const chosen =
    question.kind === "choice" && typeof answer === "number" ? answer : null;
  const correct = question.kind === "choice" && chosen === question.correct;
  const answered =
    question.kind === "choice"
      ? chosen !== null
      : typeof answer === "string" && answer.trim().length > 0;

  return (
    <article className="nq-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="grid size-7 place-items-center rounded-lg bg-primary/10 text-xs font-black text-primary">
          {index + 1}
        </span>
        <span className="chip">{pick(skill.en, skill.ar)}</span>
        <span className="chip">
          {question.kind === "choice"
            ? pick("Multiple choice", "اختيار من متعدد")
            : pick("Written", "سؤال مقالي")}
        </span>
        {question.kind === "choice" ? (
          <span
            className={cn(
              "chip gap-1",
              correct
                ? "border-emerald-400/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                : chosen === null
                  ? "text-muted-foreground"
                  : "border-rose-400/50 bg-rose-500/10 text-rose-700 dark:text-rose-300",
            )}
          >
            {correct ? (
              <CheckCircle2 className="size-3.5" aria-hidden />
            ) : chosen === null ? (
              <Info className="size-3.5" aria-hidden />
            ) : (
              <XCircle className="size-3.5" aria-hidden />
            )}
            {correct
              ? pick("Correct", "إجابة صحيحة")
              : chosen === null
                ? pick("Not answered", "لم تُجَب")
                : pick("Incorrect", "إجابة خاطئة")}
          </span>
        ) : null}
      </div>

      {question.context ? (
        <div
          dir="auto"
          className="mt-3 rounded-2xl border-s-4 border-primary/50 bg-secondary/45 p-3.5 text-sm leading-8 whitespace-pre-line"
        >
          {question.context}
        </div>
      ) : null}

      <h3 dir="auto" className="mt-3 text-base leading-8 font-extrabold">
        {question.prompt}
      </h3>

      {question.kind === "choice" ? (
        <>
          <ul className="mt-3 space-y-2">
            {question.options.map((option, optionIndex) => {
              const isAnswer = optionIndex === question.correct;
              const isChosen = optionIndex === chosen;
              return (
                <li
                  key={optionIndex}
                  className={cn(
                    "flex items-start gap-3 rounded-xl border px-3 py-2.5 text-sm leading-7",
                    isAnswer
                      ? "border-emerald-400/60 bg-emerald-500/10"
                      : isChosen
                        ? "border-rose-400/60 bg-rose-500/10"
                        : "border-border/60",
                  )}
                >
                  <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-md bg-secondary text-[11px] font-black">
                    {letters[optionIndex] ?? optionIndex + 1}
                  </span>
                  <span dir="auto" className="flex-1">
                    {option}
                  </span>
                  <span className="flex shrink-0 flex-wrap items-center gap-1.5">
                    {isChosen ? (
                      <span className="chip text-[10px]">
                        {pick("Your answer", "إجابتك")}
                      </span>
                    ) : null}
                    {isAnswer ? (
                      <Check
                        className="size-4 text-emerald-600 dark:text-emerald-400"
                        aria-hidden
                      />
                    ) : null}
                  </span>
                </li>
              );
            })}
          </ul>
          {question.explanation ? (
            <div className="mt-3 rounded-2xl border border-primary/20 bg-primary/5 p-3.5 text-sm leading-7">
              <p className="flex items-center gap-1.5 font-bold text-primary">
                <Lightbulb className="size-4" aria-hidden />
                {pick("Why?", "لماذا؟")}
              </p>
              <p dir="auto" className="mt-1 text-muted-foreground">
                {question.explanation}
              </p>
            </div>
          ) : null}
        </>
      ) : (
        <>
          {answered ? (
            <div className="mt-3 rounded-2xl border border-border/70 bg-secondary/40 p-3.5 text-sm leading-7">
              <p className="text-[11px] font-bold text-muted-foreground">
                {pick("Your answer", "إجابتك")}
              </p>
              <p dir="auto" className="mt-1 whitespace-pre-line">
                {String(answer)}
              </p>
            </div>
          ) : (
            <p className="mt-3 text-xs text-muted-foreground">
              {pick(
                "You did not write an answer for this question.",
                "لم تكتب إجابة عن هذا السؤال.",
              )}
            </p>
          )}
          <div className="mt-3 rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-3.5 text-sm leading-7">
            <p className="font-bold text-emerald-700 dark:text-emerald-300">
              {pick("Model answer", "الإجابة النموذجية")}
            </p>
            <p dir="auto" className="mt-1 text-muted-foreground">
              {question.modelAnswer}
            </p>
          </div>
        </>
      )}
    </article>
  );
}
