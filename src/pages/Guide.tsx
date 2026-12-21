import { AdSlot } from "@/components/app/AdSlot";
import { SiteShell } from "@/components/landing/SiteShell";
import {
  CATEGORY_LABELS,
  GUIDE_ARTICLES,
  type GuideCategory,
} from "@/content/guide";
import { useI18n } from "@/i18n";
import { usePageMeta } from "@/lib/page-meta";
import { ArrowRight, BookOpenCheck, Clock } from "lucide-react";
import { Fragment } from "react";
import { Link } from "react-router";

const ORDER: GuideCategory[] = ["study", "exams", "teachers", "families"];

export default function Guide() {
  const { pick, formatDate } = useI18n();
  usePageMeta(
    pick("Learning guide | Bayyina Academy", "دليل التعلّم | أكاديمية بيّنة"),
    pick(
      "Original, practical articles on study technique, exam strategy, teaching with assessment data and homework routines at home.",
      "مقالات أصلية وعملية عن تقنيات الدراسة واستراتيجيات الاختبار والتدريس ببيانات التقييم وروتين الواجب في البيت.",
    ),
  );

  return (
    <SiteShell>
      <section className="nq-hero nq-dots relative overflow-hidden text-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:py-20 xl:max-w-7xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-wide uppercase backdrop-blur">
            <BookOpenCheck className="size-3" aria-hidden />
            {pick("Learning guide", "دليل التعلّم")}
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
            {pick(
              "Study better, not longer",
              "ادرس بذكاء، لا لوقت أطول",
            )}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
            {pick(
              "Practical articles written for our students, teachers and families: how memory works, how to use exam time, how to read a class's results, and how to make homework a calm part of the evening. No account needed.",
              "مقالات عملية كُتبت لطلابنا ومعلمينا وأسرهم: كيف تعمل الذاكرة، وكيف تستثمر وقت الاختبار، وكيف تقرأ نتائج الصف، وكيف يصبح الواجب جزءًا هادئًا من المساء. لا تحتاج حسابًا للقراءة.",
            )}
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 xl:max-w-7xl">
        <nav aria-label={pick("Categories", "التصنيفات")} className="flex flex-wrap gap-2">
          {ORDER.map((category) => (
            <a
              key={category}
              href={`#${category}`}
              className="chip hover:border-primary/40 hover:text-primary"
            >
              {pick(CATEGORY_LABELS[category].en, CATEGORY_LABELS[category].ar)}
            </a>
          ))}
        </nav>

        <div className="mt-10 space-y-12">
          {ORDER.map((category, categoryIndex) => {
            const articles = GUIDE_ARTICLES.filter(
              (article) => article.category === category,
            );
            if (!articles.length) return null;
            const label = CATEGORY_LABELS[category];
            return (
              <Fragment key={category}>
              <section id={category} className="scroll-mt-28">
                <div className="flex flex-wrap items-end justify-between gap-2 border-b border-border/60 pb-3">
                  <div>
                    <h2 className="text-xl font-black tracking-tight sm:text-2xl">
                      {pick(label.en, label.ar)}
                    </h2>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {pick(label.hintEn, label.hintAr)}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {pick(
                      `${articles.length} article${articles.length === 1 ? "" : "s"}`,
                      `${articles.length} مقال`,
                    )}
                  </span>
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {articles.map((article) => (
                    <Link
                      key={article.slug}
                      to={`/guide/${article.slug}`}
                      className="nq-card group flex h-full flex-col p-5 transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <h3 className="text-base font-extrabold group-hover:text-primary">
                        {pick(article.titleEn, article.titleAr)}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-7 text-muted-foreground">
                        {pick(article.excerptEn, article.excerptAr)}
                      </p>
                      <div className="mt-4 flex items-center justify-between text-[11px] text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="size-3.5" aria-hidden />
                          {pick(
                            `${article.minutes} min read`,
                            `${article.minutes} دقائق قراءة`,
                          )}
                        </span>
                        <span>
                          {pick("Updated", "آخر تحديث")}{" "}
                          {formatDate(
                            new Date(`${article.updated}T12:00:00`).getTime(),
                          )}
                        </span>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                        {pick("Read the article", "اقرأ المقال")}
                        <ArrowRight
                          className="size-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
                          aria-hidden
                        />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
              {categoryIndex === 1 ? (
                <AdSlot className="mx-auto w-full max-w-3xl" />
              ) : null}
              </Fragment>
            );
          })}
        </div>

        <AdSlot unit="multiplex" className="mx-auto mt-12 w-full max-w-3xl" />

        <section className="nq-card mt-8 flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-extrabold">
              {pick("Want this in practice?", "تريد تطبيق هذا عمليًا؟")}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {pick(
                "Your school's assessments, homework and games are one sign-in away.",
                "اختبارات مدرستك وواجباتها وألعابها على بعد تسجيل دخول واحد.",
              )}
            </p>
          </div>
          <Link
            to="/auth"
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
          >
            {pick("Sign in", "تسجيل الدخول")}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
          </Link>
        </section>
      </div>
    </SiteShell>
  );
}
