import { SiteShell } from "@/components/landing/SiteShell";
import { PracticeRunner } from "@/components/practice/PracticeRunner";
import { findPracticeTest } from "@/content/practice";
import { useI18n } from "@/i18n";
import { usePageMeta } from "@/lib/page-meta";
import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router";

export default function PracticeTestPage() {
  const { slug } = useParams();
  const test = findPracticeTest(slug);
  const { pick, lang } = useI18n();

  usePageMeta(
    test
      ? pick(
          `${test.titleEn} | Free practice test | Bayyina Academy`,
          `${test.titleAr} | اختبار مجاني | أكاديمية بيّنة`,
        )
      : pick("Test not found | Bayyina Academy", "الاختبار غير موجود | أكاديمية بيّنة"),
    test ? pick(test.summaryEn, test.summaryAr) : undefined,
  );

  if (!test) {
    return (
      <SiteShell>
        <div className="mx-auto w-full max-w-3xl px-4 py-20 text-center sm:px-6">
          <h1 className="text-2xl font-black">
            {pick("This test does not exist", "هذا الاختبار غير موجود")}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {pick(
              "It may have moved. All free practice tests are one click away.",
              "قد يكون قد انتقل. كل الاختبارات المجانية على بعد نقرة واحدة.",
            )}
          </p>
          <Link
            to="/practice"
            className="mt-6 inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
          >
            {pick("All free tests", "كل الاختبارات المجانية")}
            <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden />
          </Link>
        </div>
      </SiteShell>
    );
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Quiz",
    name: pick(test.titleEn, test.titleAr),
    description: pick(test.summaryEn, test.summaryAr),
    educationalLevel: pick(test.levelEn, test.levelAr),
    inLanguage: lang === "ar" ? "ar" : "en",
    isAccessibleForFree: true,
    learningResourceType: "Practice test",
    author: { "@type": "Organization", name: "Bayyina Academy" },
    publisher: { "@type": "Organization", name: "Bayyina Academy" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PracticeRunner key={test.slug} test={test} />
    </>
  );
}
