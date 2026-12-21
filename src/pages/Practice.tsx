import { AdSlot } from "@/components/app/AdSlot";
import { SiteShell } from "@/components/landing/SiteShell";
import { PracticeCard } from "@/components/practice/PracticeCard";
import {
  PRACTICE_SKILL_LABELS,
  PRACTICE_SKILL_ORDER,
  PRACTICE_STAGE_LABELS,
  PRACTICE_STAGE_ORDER,
  PRACTICE_TESTS,
  testSkills,
  totalPracticeQuestions,
  type PracticeSkill,
  type PracticeStage,
} from "@/content/practice";
import { useI18n } from "@/i18n";
import { usePageMeta } from "@/lib/page-meta";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  BadgeCheck,
  BookOpenCheck,
  CheckCircle2,
  Clock,
  GraduationCap,
  Languages,
  Search,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router";

const SITE = "https://www.qatret-zahra.shop";

export default function Practice() {
  const { pick, lang } = useI18n();
  const [stage, setStage] = useState<PracticeStage | "all">("all");
  const [skill, setSkill] = useState<PracticeSkill | "all">("all");
  const [query, setQuery] = useState("");

  usePageMeta(
    pick(
      "Free practice tests for every age | Bayyina Academy",
      "اختبارات مجانية للجميع من كل الأعمار | أكاديمية بيّنة",
    ),
    pick(
      "Free interactive practice tests in Arabic and English — model exams for preparatory and secondary grades plus practical English quizzes. No account needed, open to all ages.",
      "اختبارات تدريبية تفاعلية مجانية بالعربية والإنجليزية: نماذج امتحانات للمرحلة الإعدادية والثانوية، وتدريبات إنجليزية عملية. بدون حساب ومتاحة للجميع من كل الأعمار.",
    ),
  );

  const availableSkills = useMemo(
    () =>
      PRACTICE_SKILL_ORDER.filter((item) =>
        PRACTICE_TESTS.some((test) =>
          test.questions.some((question) => question.skill === item),
        ),
      ),
    [],
  );

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = useMemo(() => {
    return PRACTICE_TESTS.filter((test) => {
      if (stage !== "all" && test.stage !== stage) return false;
      if (
        skill !== "all" &&
        !test.questions.some((question) => question.skill === skill)
      ) {
        return false;
      }
      if (!normalizedQuery) return true;
      const haystack = [
        test.titleAr,
        test.titleEn,
        test.levelAr,
        test.levelEn,
        test.summaryAr,
        test.summaryEn,
        test.sourceAr,
        ...testSkills(test).flatMap((item) => [
          PRACTICE_SKILL_LABELS[item].ar,
          PRACTICE_SKILL_LABELS[item].en,
        ]),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [stage, skill, normalizedQuery]);

  const totalQuestions = totalPracticeQuestions();
  const filtering = stage !== "all" || skill !== "all" || normalizedQuery !== "";
  const resetFilters = () => {
    setStage("all");
    setSkill("all");
    setQuery("");
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: pick(
      "Free practice tests | Bayyina Academy",
      "اختبارات مجانية | أكاديمية بيّنة",
    ),
    description: pick(
      "Free interactive practice tests in Arabic and English for every age and stage, with instant correction and model answers.",
      "اختبارات تدريبية مجانية بالعربية والإنجليزية لكل الأعمار والمراحل، مع تصحيح فوري وإجابات نموذجية.",
    ),
    inLanguage: lang === "ar" ? "ar" : "en",
    isAccessibleForFree: true,
    hasPart: PRACTICE_TESTS.map((test) => ({
      "@type": "Quiz",
      name: pick(test.titleEn, test.titleAr),
      url: `${SITE}/practice/${test.slug}`,
      educationalLevel: pick(test.levelEn, test.levelAr),
      isAccessibleForFree: true,
    })),
  };

  const steps = [
    {
      icon: GraduationCap,
      title: pick("Pick a level or a skill", "اختر المرحلة أو المهارة"),
      body: pick(
        "Every test states its level and the skills it covers: reading, grammar, spelling, rhetoric, writing, vocabulary or everyday expressions.",
        "كل اختبار موضّح عليه مستواه والمهارات التي يغطيها: القراءة، والنحو، والإملاء، والبلاغة، والتعبير، والمفردات، والتعبيرات اليومية.",
      ),
    },
    {
      icon: Clock,
      title: pick("Answer at your own pace", "أجب على مهلتك"),
      body: pick(
        "Move between questions freely. Multiple-choice questions are marked the moment you finish; written questions are for self-review.",
        "تنقّل بين الأسئلة بحرية. تُصحَّح أسئلة الاختيار تلقائيًا فور الإنهاء، والأسئلة المقالية تُعرض بإجاباتها النموذجية للمراجعة الذاتية.",
      ),
    },
    {
      icon: Trophy,
      title: pick("Read the explained review", "راجع الإجابات المشروحة"),
      body: pick(
        "See your score, a breakdown by skill, the correct answer and why it is right. Your best score stays on your device only.",
        "شاهد نتيجتك، وتحليلًا حسب المهارة، والإجابة الصحيحة وسببها. وتبقى أفضل نتيجة على جهازك وحده.",
      ),
    },
  ];

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="nq-hero nq-dots relative overflow-hidden text-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:py-20 xl:max-w-7xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-wide uppercase backdrop-blur">
            <Sparkles className="size-3 text-nq-yellow" aria-hidden />
            {pick(
              "Free · no account · all ages",
              "مجاني · بدون حساب · لكل الأعمار",
            )}
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
            {pick(
              "Test yourself for free — practice for every stage and every age",
              "اختبر نفسك مجانًا — تدريب لكل المراحل وكل الأعمار",
            )}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
            {pick(
              "Real exam models and practical English drills, divided by stage and by skill. Open directly in your browser, with instant correction, explained answers and model answers for written questions. Everyone is welcome — no sign-up and no age limit.",
              "نماذج امتحانات حقيقية وتدريبات إنجليزية عملية، مقسّمة حسب المرحلة وحسب المهارة. تفتح مباشرة في المتصفح، بتصحيح فوري وإجابات مشروحة ونماذج إجابة للأسئلة المقالية. الجميع مرحّب به — بلا تسجيل وبلا حد للعمر.",
            )}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/70">
            <span className="inline-flex items-center gap-1.5">
              <BookOpenCheck className="size-4 text-nq-turquoise" aria-hidden />
              {pick(
                `${PRACTICE_TESTS.length} full tests`,
                `${PRACTICE_TESTS.length} اختبارًا كاملًا`,
              )}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Target className="size-4 text-nq-yellow" aria-hidden />
              {pick(
                `${totalQuestions} questions`,
                `${totalQuestions} سؤالًا`,
              )}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheck className="size-4 text-nq-coral" aria-hidden />
              {pick(
                "Instant result + explained review",
                "نتيجة فورية + مراجعة مشروحة",
              )}
            </span>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#tests"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-nq-navy shadow-[0_18px_40px_-22px_rgb(0_0_0/0.7)] transition-transform hover:-translate-y-0.5"
            >
              {pick("Browse the tests", "تصفّح الاختبارات")}
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
            </a>
            <Link
              to="/guide"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-bold text-white backdrop-blur transition-colors hover:bg-white/20"
            >
              <BookOpenCheck className="size-4" aria-hidden />
              {pick("Learning guide", "دليل التعلّم")}
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-14 xl:max-w-7xl">
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.title} className="nq-card p-5">
              <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                <step.icon className="size-5" aria-hidden />
              </span>
              <h2 className="mt-3 text-sm font-extrabold">{step.title}</h2>
              <p className="mt-1.5 text-xs leading-6 text-muted-foreground">
                {step.body}
              </p>
            </div>
          ))}
        </div>

        <AdSlot className="mx-auto mt-10 w-full max-w-3xl" />

        <section id="tests" className="mt-12 scroll-mt-28">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border/60 pb-4">
            <div>
              <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
                {pick("All practice tests", "كل الاختبارات المتاحة")}
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {pick(
                  "Choose by stage, narrow down by skill, or search for a topic.",
                  "اختر حسب المرحلة، أو ضيّق النتائج حسب المهارة، أو ابحث عن موضوع معيّن.",
                )}
              </p>
            </div>
            <span className="chip gap-1.5">
              <CheckCircle2 className="size-3.5 text-emerald-500" aria-hidden />
              {pick(
                `${filtered.length} of ${PRACTICE_TESTS.length} tests`,
                `${filtered.length} من ${PRACTICE_TESTS.length} اختبارًا`,
              )}
            </span>
          </div>

          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label={pick("Stage", "المرحلة")}>
            <button
              type="button"
              onClick={() => setStage("all")}
              className={cn(
                "rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors",
                stage === "all"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              {pick("All stages", "كل المراحل")}
            </button>
            {PRACTICE_STAGE_ORDER.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setStage(item)}
                className={cn(
                  "rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors",
                  stage === item
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                {pick(PRACTICE_STAGE_LABELS[item].en, PRACTICE_STAGE_LABELS[item].ar)}
                <span className="ms-1.5 opacity-70">
                  ({PRACTICE_TESTS.filter((test) => test.stage === item).length})
                </span>
              </button>
            ))}
          </div>

          <div className="mt-4 grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <label className="relative block">
              <span className="sr-only">{pick("Search tests", "ابحث في الاختبارات")}</span>
              <Search
                className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={pick(
                  "Search: grammar, reading, phrasal verbs, Thanaweya…",
                  "ابحث: نحو، قراءة، أفعال مركّبة، ثانوية عامة…",
                )}
                className="h-10 w-full rounded-xl border border-border bg-card ps-9 pe-3 text-sm outline-none placeholder:text-muted-foreground/70 focus:border-primary/50"
              />
            </label>
            {filtering ? (
              <button
                type="button"
                onClick={resetFilters}
                className="justify-self-start rounded-xl border border-border px-3.5 py-2 text-xs font-bold text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              >
                {pick("Clear filters", "مسح عوامل التصفية")}
              </button>
            ) : null}
          </div>

          <div className="mt-5">
            <p className="text-[11px] font-bold tracking-wide text-muted-foreground uppercase">
              {pick("Filter by skill", "تصفية حسب المهارة")}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSkill("all")}
                className={cn(
                  "rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors",
                  skill === "all"
                    ? "border-primary/50 bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                {pick("All skills", "كل المهارات")}
              </button>
              {availableSkills.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSkill(item)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors",
                    skill === item
                      ? "border-primary/50 bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground",
                  )}
                >
                  {pick(PRACTICE_SKILL_LABELS[item].en, PRACTICE_SKILL_LABELS[item].ar)}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="nq-card mt-8 p-8 text-center">
              <Languages className="mx-auto size-8 text-primary" aria-hidden />
              <h3 className="mt-3 text-base font-extrabold">
                {pick("No test matches these filters", "لا يوجد اختبار يطابق هذه التصفية")}
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {pick(
                  "Try a different stage or skill, or clear the filters to see every test.",
                  "جرّب مرحلة أو مهارة أخرى، أو امسح عوامل التصفية لعرض كل الاختبارات.",
                )}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
              >
                {pick("Show all tests", "اعرض كل الاختبارات")}
              </button>
            </div>
          ) : (
            <div className="mt-8 space-y-12">
              {PRACTICE_STAGE_ORDER.map((stageKey) => {
                const tests = filtered.filter((test) => test.stage === stageKey);
                if (!tests.length) return null;
                const label = PRACTICE_STAGE_LABELS[stageKey];
                return (
                  <section key={stageKey} id={stageKey} className="scroll-mt-28">
                    <div className="flex flex-wrap items-end justify-between gap-2 border-b border-border/60 pb-3">
                      <div>
                        <h3 className="text-xl font-black tracking-tight sm:text-2xl">
                          {pick(label.en, label.ar)}
                        </h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {pick(label.hintEn, label.hintAr)}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {pick(
                          `${tests.length} test${tests.length === 1 ? "" : "s"}`,
                          `${tests.length} اختبار`,
                        )}
                      </span>
                    </div>
                    <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {tests.map((test) => (
                        <PracticeCard key={test.slug} test={test} />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          )}
        </section>

        <AdSlot unit="multiplex" className="mx-auto mt-12 w-full max-w-3xl" />

        <section className="nq-card mt-8 flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-extrabold">
              {pick("Want to understand your results?", "تريد أن تفهم نتيجتك أكثر؟")}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {pick(
                "Our free learning guide explains how to revise, how to use exam time, and how to read your mistakes.",
                "دليل التعلّم المجاني يشرح لك كيف تراجع، وكيف تستثمر وقت الاختبار، وكيف تستفيد من أخطائك.",
              )}
            </p>
          </div>
          <Link
            to="/guide"
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
          >
            {pick("Read the guide", "اقرأ الدليل")}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
          </Link>
        </section>
      </div>
    </SiteShell>
  );
}
