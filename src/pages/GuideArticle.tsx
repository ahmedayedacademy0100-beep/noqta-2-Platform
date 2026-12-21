import { AdSlot } from "@/components/app/AdSlot";
import { ProseBlocks } from "@/components/landing/Prose";
import { SiteShell } from "@/components/landing/SiteShell";
import {
  CATEGORY_LABELS,
  GUIDE_ARTICLES,
  findGuideArticle,
} from "@/content/guide";
import { useI18n } from "@/i18n";
import { usePageMeta } from "@/lib/page-meta";
import { ArrowLeft, ArrowRight, Clock, Info } from "lucide-react";
import { Fragment } from "react";
import { Link, useParams } from "react-router";

export default function GuideArticle() {
  const { slug } = useParams();
  const article = findGuideArticle(slug);
  const { pick, lang, formatDate } = useI18n();

  usePageMeta(
    article
      ? pick(`${article.titleEn} | Bayyina Academy`, `${article.titleAr} | أكاديمية بيّنة`)
      : pick("Article not found | Bayyina Academy", "المقال غير موجود | أكاديمية بيّنة"),
    article ? pick(article.excerptEn, article.excerptAr) : undefined,
  );

  if (!article) {
    return (
      <SiteShell>
        <div className="mx-auto w-full max-w-3xl px-4 py-20 text-center sm:px-6">
          <h1 className="text-2xl font-black">
            {pick("This article does not exist", "هذا المقال غير موجود")}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {pick(
              "It may have moved. The full guide is one click away.",
              "قد يكون قد انتقل. الدليل الكامل على بعد نقرة.",
            )}
          </p>
          <Link
            to="/guide"
            className="mt-6 inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
          >
            {pick("Back to the guide", "العودة إلى الدليل")}
            <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden />
          </Link>
        </div>
      </SiteShell>
    );
  }

  const category = CATEGORY_LABELS[article.category];
  const related = GUIDE_ARTICLES.filter(
    (item) => item.category === article.category && item.slug !== article.slug,
  ).slice(0, 2);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: pick(article.titleEn, article.titleAr),
    description: pick(article.excerptEn, article.excerptAr),
    dateModified: article.updated,
    inLanguage: lang === "ar" ? "ar" : "en",
    author: { "@type": "Organization", name: "Bayyina Academy" },
    publisher: { "@type": "Organization", name: "Bayyina Academy" },
  };

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
        <Link
          to="/guide"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
        >
          <ArrowLeft className="size-3.5 rtl:rotate-180" aria-hidden />
          {pick("Learning guide", "دليل التعلّم")}
        </Link>

        <p className="mt-5 text-[11px] font-bold tracking-wide uppercase text-primary">
          {pick(category.en, category.ar)}
        </p>
        <h1 className="mt-2 text-3xl leading-tight font-black tracking-tight sm:text-4xl">
          {pick(article.titleEn, article.titleAr)}
        </h1>
        <p className="mt-3 text-base leading-8 text-muted-foreground">
          {pick(article.excerptEn, article.excerptAr)}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-border/60 py-3 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5" aria-hidden />
            {pick(`${article.minutes} min read`, `${article.minutes} دقائق قراءة`)}
          </span>
          <span>
            {pick("Updated", "آخر تحديث")}{" "}
            {formatDate(new Date(`${article.updated}T12:00:00`).getTime())}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Info className="size-3.5" aria-hidden />
            {pick("Free to read", "متاح للقراءة مجانًا")}
          </span>
        </div>

        <div className="mt-8 space-y-9">
          {article.sections.map((section, index) => (
            <Fragment key={section.headingEn}>
              <section id={`section-${index + 1}`}>
                <h2 className="text-xl font-extrabold tracking-tight">
                  {pick(section.headingEn, section.headingAr)}
                </h2>
                <div className="mt-3">
                  <ProseBlocks blocks={section.blocks} />
                </div>
              </section>
              {/* In-article unit after the second section of a long article. */}
              {index === 1 && article.sections.length > 2 ? (
                <AdSlot unit="in-article" className="w-full" />
              ) : null}
            </Fragment>
          ))}
        </div>

        <AdSlot className="my-10 w-full" />

        <div className="rounded-2xl border border-border/60 bg-secondary/40 p-5">
          <h2 className="text-base font-extrabold">
            {pick("Put it into practice", "طبّقه عمليًا")}
          </h2>
          <p className="mt-1.5 text-sm leading-7 text-muted-foreground">
            {pick(
              "Sign in to see your assessments, homework and results — and to ask your teacher about anything this article raised.",
              "سجّل الدخول لترى اختباراتك وواجباتك ونتائجك، ولتسأل معلمك عن أي شيء أثاره هذا المقال.",
            )}
          </p>
          <Link
            to="/auth"
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
          >
            {pick("Open the portal", "دخول البوابة")}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
          </Link>
        </div>

        {related.length ? (
          <section className="mt-10">
            <h2 className="text-sm font-bold tracking-wide uppercase text-muted-foreground">
              {pick("More on this topic", "المزيد في هذا الموضوع")}
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/guide/${item.slug}`}
                  className="nq-card group p-4 transition-transform hover:-translate-y-0.5"
                >
                  <p className="text-sm font-extrabold group-hover:text-primary">
                    {pick(item.titleEn, item.titleAr)}
                  </p>
                  <p className="mt-1 line-clamp-3 text-xs leading-6 text-muted-foreground">
                    {pick(item.excerptEn, item.excerptAr)}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </article>
    </SiteShell>
  );
}
