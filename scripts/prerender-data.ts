/**
 * Content for the static HTML shell of every public route.
 *
 * scripts/prerender.mjs bundles this file with esbuild and writes one HTML file
 * per public URL into dist/. Crawlers and the AdSense review bot then receive
 * the real title, description, canonical URL, JSON-LD and readable text before
 * any JavaScript runs. The React app replaces this shell on mount.
 */
import { GUIDE_ARTICLES, findGuideArticle } from "@/content/guide";
import { PRACTICE_TESTS, findPracticeTest, choiceQuestions } from "@/content/practice";

export type PrerenderPage = {
  path: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  bodyHtml: string;
  jsonLd?: Record<string, unknown>;
  type?: "website" | "article";
};

const SITE = "https://www.qatret-zahra.shop";

export function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function p(text: string): string {
  return `<p>${esc(text)}</p>`;
}

function ul(items: string[]): string {
  return `<ul>${items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`;
}

export function loadGuideArticles() {
  return GUIDE_ARTICLES;
}

export function buildPages(): PrerenderPage[] {
  const pages: PrerenderPage[] = [];

  pages.push({
    path: "/practice",
    title: "اختبارات مجانية للجميع من كل الأعمار | أكاديمية بيّنة",
    description:
      "Free interactive practice tests in Arabic and English — model exams for preparatory and secondary grades plus practical English quizzes. No account needed, open to all ages.",
    heading: "اختبارات تدريبية مجانية للجميع",
    intro:
      "اختبارات تفاعلية مجانية بالعربية والإنجليزية: نماذج للمرحلة الإعدادية والثانوية، وتدريبات في الإنجليزية العملية. بدون حساب ومتاحة لكل الأعمار، مع تصحيح فوري وإجابات نموذجية.",
    bodyHtml:
      `<h2>الاختبارات المتاحة (${PRACTICE_TESTS.length} اختبارًا)</h2>` +
      `<ul>${PRACTICE_TESTS.map(
        (test) =>
          `<li><a href="${SITE}/practice/${test.slug}">${esc(test.titleAr)} — ${esc(test.levelAr)}</a>: ${esc(test.summaryAr)} (${test.questions.length} سؤالًا)</li>`,
      ).join("")}</ul>`,
  });

  for (const test of PRACTICE_TESTS) {
    const choices = choiceQuestions(test);
    pages.push({
      path: `/practice/${test.slug}`,
      title: `${test.titleAr} | اختبار مجاني | أكاديمية بيّنة`,
      description: test.summaryAr,
      heading: test.titleAr,
      intro: `${test.summaryAr} — ${test.levelAr}. ${test.questions.length} سؤالًا، منها ${choices.length} اختيار من متعدد يُصحَّح تلقائيًا، بدون حساب ومتاح لكل الأعمار.`,
      bodyHtml:
        `<p>${esc(test.summaryEn)}</p>` +
        `<h2>أسئلة الاختبار</h2><ol>${test.questions
          .map((question) => {
            const options =
              question.kind === "choice"
                ? ul(question.options)
                : `<p><em>سؤال مقالي بإجابة نموذجية تظهر بعد الإنهاء.</em></p>`;
            return `<li>${question.context ? `<p>${esc(question.context)}</p>` : ""}<p>${esc(question.prompt)}</p>${options}</li>`;
          })
          .join("")}</ol>` +
        `<p><a href="${SITE}/practice/${test.slug}">ابدأ الاختبار التفاعلي الآن</a></p>`,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "Quiz",
        name: test.titleAr,
        description: test.summaryAr,
        educationalLevel: test.levelAr,
        inLanguage: "ar",
        isAccessibleForFree: true,
        learningResourceType: "Practice test",
        url: `${SITE}/practice/${test.slug}`,
        author: { "@type": "Organization", name: "Bayyina Academy" },
        publisher: { "@type": "Organization", name: "Bayyina Academy" },
      },
    });
  }

  pages.push({
    path: "/guide",
    title: "دليل التعلّم | أكاديمية بيّنة",
    description:
      "Original, practical articles on study technique, exam strategy, teaching with assessment data and homework routines at home.",
    heading: "ادرس بذكاء، لا لوقت أطول",
    intro:
      "مقالات عملية للطلاب والمعلمين والأسر: كيف تعمل الذاكرة، وكيف تستثمر وقت الاختبار، وكيف تقرأ نتائج الصف، وكيف يصبح الواجب جزءًا هادئًا من المساء. متاحة للقراءة مجانًا لكل الأعمار وبدون حساب.",
    bodyHtml: `<h2>مقالات الدليل (${GUIDE_ARTICLES.length})</h2><ul>${GUIDE_ARTICLES.map(
      (article) =>
        `<li><a href="${SITE}/guide/${article.slug}">${esc(article.titleAr)}</a>: ${esc(article.excerptAr)} (${article.minutes} دقائق قراءة)</li>`,
    ).join("")}</ul>`,
  });

  for (const article of GUIDE_ARTICLES) {
    const sectionsHtml = article.sections
      .map((section) => {
        const blocks = section.blocks
          .map((block) => {
            if (block.kind === "list") return ul(block.ar);
            return p(block.ar);
          })
          .join("");
        return `<h2>${esc(section.headingAr)}</h2>${blocks}`;
      })
      .join("");
    pages.push({
      path: `/guide/${article.slug}`,
      title: `${article.titleAr} | أكاديمية بيّنة`,
      description: article.excerptAr,
      heading: article.titleAr,
      intro: article.excerptAr,
      bodyHtml: `<p>${esc(article.titleEn)}</p>${sectionsHtml}`,
      type: "article",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: article.titleAr,
        description: article.excerptAr,
        dateModified: article.updated,
        inLanguage: "ar",
        url: `${SITE}/guide/${article.slug}`,
        author: { "@type": "Organization", name: "Bayyina Academy" },
        publisher: { "@type": "Organization", name: "Bayyina Academy" },
      },
    });
  }

  pages.push({
    path: "/games",
    title: "ألعاب تعليمية مجانية لكل الأعمار | أكاديمية بيّنة",
    description:
      "Play ten free bilingual learning games in your browser: real-life English situations, a daily challenge, memory match, a 45-second speed quiz, sentence builder, odd one out, fill the gap, word scramble, number patterns and word sort. No account needed and open to all ages.",
    heading: "تعلّم باللعب — مجانًا للجميع",
    intro:
      "عشر ألعاب قصيرة بالعربية والإنجليزية تعمل في متصفحك: مواقف من الحياة اليومية، وتحدٍّ يومي، ولعبة ذاكرة، وسباق سرعة في ٤٥ ثانية، وترتيب الجملة، والكلمة الشاذة، وإكمال الفراغ، وترتيب الحروف، وتالي الأعداد، وتصنيف الكلمة. بلا حساب ولا تسجيل دخول ولا حد للعمر.",
    bodyHtml:
      "<h2>الألعاب المتاحة</h2><ul>" +
      [
        ["مواقف من الحياة", "مواقف يومية باللغة الإنجليزية مع الاستماع لكل جملة واختبار معانٍ قصير."],
        ["تحدّي اليوم", "خمسة أسئلة سريعة تتغير كل يوم للجميع."],
        ["لعبة الذاكرة", "طابق كل كلمة عربية مع مقابلها الإنجليزي عبر قلب البطاقات."],
        ["سباق السرعة", "٤٥ ثانية من الأسئلة المتنوعة بالعربية والإنجليزية."],
        ["رتّب الجملة", "أعد بناء جمل إنجليزية يومية من كلمات مبعثرة."],
        ["الكلمة الشاذة", "اكتشف الكلمة التي لا تنتمي إلى بقية المجموعة."],
        ["أكمل الفراغ", "اختر الكلمة الناقصة التي تجعل الجملة صحيحة نحويًا."],
        ["ترتيب الحروف", "رتّب الحروف لتكوين الكلمة الإنجليزية التي تطابق المعنى العربي."],
        ["تالي الأعداد", "اقرأ متتالية الأعداد واختر العدد الذي يأتي بعدها."],
        ["صنّف الكلمة", "اقرأ الكلمة واختر المجموعة التي تنتمي إليها."],
      ]
        .map(([name, text]) => `<li><strong>${esc(name)}</strong>: ${esc(text)}</li>`)
        .join("") +
      "</ul>",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "ألعاب تعليمية مجانية | أكاديمية بيّنة",
      description: "ألعاب تعليمية مجانية في المتصفح لكل الأعمار.",
      inLanguage: "ar",
      url: `${SITE}/games`,
      isAccessibleForFree: true,
    },
  });

  const simplePages: PrerenderPage[] = [
    {
      path: "/about",
      title: "من نحن | أكاديمية بيّنة",
      description:
        "Bayyina Academy is a bilingual Arabic/English platform for assessments, homework, learning games and free public practice tests, open to learners of every age, their teachers and their schools.",
      heading: "من نحن",
      intro:
        "أكاديمية بيّنة منصة تعليمية ثنائية اللغة (العربية والإنجليزية) للاختبارات والواجبات والألعاب التعليمية والاختبارات التدريبية المجانية، مفتوحة للمتعلمين من كل الأعمار ولمعلميهم ومدارسهم.",
    },
    {
      path: "/faq",
      title: "الأسئلة الشائعة | أكاديمية بيّنة",
      description:
        "Answers about the free practice tests, free games, accounts, assessments, homework, results, privacy and advertising on the Bayyina Academy platform.",
      heading: "الأسئلة الشائعة",
      intro:
        "إجابات قصيرة ومباشرة عن الاختبارات التدريبية المجانية والألعاب المجانية والحسابات والاختبارات والواجبات والنتائج والخصوصية والإعلانات في منصة أكاديمية بيّنة.",
    },
    {
      path: "/contact",
      title: "اتصل بنا | أكاديمية بيّنة",
      description:
        "Send a message to the Bayyina Academy team about accounts, results, privacy, a technical problem, an ad or a mistake in a practice test.",
      heading: "اتصل بنا",
      intro:
        "أرسل رسالة إلى فريق أكاديمية بيّنة بخصوص الحسابات أو النتائج أو الخصوصية أو مشكلة تقنية أو إعلان أو خطأ في اختبار تدريبي. نموذج التواصل متاح في هذه الصفحة لكل الأعمار وبدون حساب.",
    },
    {
      path: "/privacy",
      title: "سياسة الخصوصية | أكاديمية بيّنة",
      description:
        "What the platform stores, how long it keeps it, what free practice tests and games keep in your browser, contact-form messages, and the cookies used by Google AdSense on public pages.",
      heading: "سياسة الخصوصية",
      intro:
        "ما تحفظه المنصة، ومدة الاحتفاظ به، وما تحفظه الاختبارات والألعاب المجانية في متصفحك، ورسائل نموذج التواصل، وملفات تعريف الارتباط التي تستخدمها Google AdSense في الصفحات العامة.",
    },
    {
      path: "/terms",
      title: "شروط الاستخدام | أكاديمية بيّنة",
      description:
        "The terms that govern accounts, acceptable use, academic integrity, content ownership, advertising and the free public practice tests and games on the Bayyina Academy platform.",
      heading: "شروط الاستخدام",
      intro:
        "الشروط التي تنظّم الحسابات والاستخدام المقبول والنزاهة الأكاديمية وملكية المحتوى والإعلانات والاختبارات والألعاب المجانية العامة في منصة أكاديمية بيّنة.",
    },
  ];

  for (const page of simplePages) {
    pages.push({
      ...page,
      bodyHtml: `<nav aria-label="روابط عامة"><ul>${[
        ["/practice", "اختبارات تدريبية مجانية"],
        ["/games", "ألعاب تعليمية مجانية"],
        ["/guide", "دليل التعلّم"],
        ["/", "الصفحة الرئيسية"],
      ]
        .map(([href, label]) => `<li><a href="${SITE}${href}">${esc(label)}</a></li>`)
        .join("")}</ul></nav>`,
    });
  }

  return pages;
}

export { findGuideArticle, findPracticeTest };
