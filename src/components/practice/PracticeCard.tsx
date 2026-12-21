import {
  PRACTICE_SKILL_LABELS,
  choiceQuestions,
  testSkills,
  writtenQuestions,
  type PracticeTest,
} from "@/content/practice";
import { useI18n } from "@/i18n";
import { readPracticeBest } from "@/lib/practice-progress";
import { ArrowRight, Clock, FileText, ListChecks, Trophy } from "lucide-react";
import { Link } from "react-router";

/** One public practice test as a card. Links straight to the test page. */
export function PracticeCard({ test }: { test: PracticeTest }) {
  const { pick } = useI18n();
  const choices = choiceQuestions(test).length;
  const written = writtenQuestions(test).length;
  const skills = testSkills(test);
  const best = readPracticeBest(test.slug);

  return (
    <Link
      to={`/practice/${test.slug}`}
      className="nq-card group flex h-full flex-col p-5 transition-transform duration-200 hover:-translate-y-0.5"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="chip">{pick(test.levelEn, test.levelAr)}</span>
        {best ? (
          <span className="chip gap-1 border-emerald-400/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
            <Trophy className="size-3" aria-hidden />
            {pick(`Best ${best.percent}%`, `أفضل نتيجة ${best.percent}%`)}
          </span>
        ) : null}
      </div>

      <h3 className="mt-3 text-base leading-7 font-extrabold group-hover:text-primary">
        {pick(test.titleEn, test.titleAr)}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-7 text-muted-foreground">
        {pick(test.summaryEn, test.summaryAr)}
      </p>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <ListChecks className="size-3.5 text-primary" aria-hidden />
          {pick(
            `${test.questions.length} questions`,
            `${test.questions.length} سؤالًا`,
          )}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <FileText className="size-3.5 text-primary" aria-hidden />
          {pick(
            `${choices} choice · ${written} written`,
            `${choices} اختياري · ${written} مقالي`,
          )}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="size-3.5 text-primary" aria-hidden />
          {pick(`~${test.minutes} min`, `~${test.minutes} دقيقة`)}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {skills.slice(0, 4).map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold text-muted-foreground"
          >
            {pick(PRACTICE_SKILL_LABELS[skill].en, PRACTICE_SKILL_LABELS[skill].ar)}
          </span>
        ))}
      </div>

      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-primary">
        {pick("Start the test", "ابدأ الاختبار")}
        <ArrowRight
          className="size-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
          aria-hidden
        />
      </span>
    </Link>
  );
}
