import { AdSlot } from "@/components/app/AdSlot";
import { ProseBlocks } from "@/components/landing/Prose";
import { SiteShell } from "@/components/landing/SiteShell";
import type { GuideBlock } from "@/content/guide";
import { useI18n } from "@/i18n";
import { usePageMeta } from "@/lib/page-meta";
import {
  ArrowRight,
  BadgeCheck,
  BookOpenCheck,
  ChartLine,
  Gamepad2,
  GraduationCap,
  Languages,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Fragment } from "react";
import { Link } from "react-router";

type AboutSection = {
  headingEn: string;
  headingAr: string;
  blocks: GuideBlock[];
};

const SECTIONS: AboutSection[] = [
  {
    headingEn: "What Bayyina Academy is",
    headingAr: "ما هي أكاديمية بيّنة",
    blocks: [
      {
        kind: "p",
        en: "Bayyina Academy is a bilingual Arabic–English learning platform for learners of all ages, and for the teachers and administrators who work with them. It brings the daily work of a class into one place: assessments, homework, marking, results, progress and educational games — and it opens part of its content to the public as free practice tests for everyone, of every age.",
        ar: "أكاديمية بيّنة منصة تعليمية ثنائية اللغة (عربية–إنجليزية) للمتعلمين من كل الأعمار، ولمعلميهم وإدارات مدارسهم. تجمع العمل اليومي للصف في مكان واحد: الاختبارات، والواجبات، والتصحيح، والنتائج، والتقدّم، والألعاب التعليمية — وتفتح جزءًا من محتواها للعامة في صورة اختبارات تدريبية مجانية للجميع من كل الأعمار.",
      },
      {
        kind: "p",
        en: "The platform is used by a school rather than by anonymous visitors. A student sees the classes they are enrolled in, the assessments their teachers published, and their own results. A teacher sees the classes they teach, the question bank they built, and the submissions waiting to be marked. An administrator sees the school as a whole. Nothing about one school's data is visible to another.",
        ar: "تُستخدم المنصة من قِبل مدرسة، لا من قِبل زوّار مجهولين. يرى الطالب الصفوف المسجّل فيها والاختبارات التي نشرها معلموه ونتائجه هو. ويرى المعلم الصفوف التي يدرّسها وبنك الأسئلة الذي بناه والتسليمات التي تنتظر التصحيح. ويرى مدير المدرسة المدرسة ككل. ولا شيء من بيانات مدرسة يظهر لمدرسة أخرى.",
      },
      {
        kind: "p",
        en: "The public pages you are reading exist because a school platform should be understandable before anyone signs in: what it does, how it handles student data, what it costs, and who to ask when something is unclear.",
        ar: "الصفحات العامة التي تقرؤها الآن موجودة لأن منصة مدرسية يجب أن تكون مفهومة قبل تسجيل الدخول: ماذا تفعل، وكيف تتعامل مع بيانات الطلاب، وكم تكلّف، ومن تسأل عندما يلتبس شيء.",
      },
    ],
  },
  {
    headingEn: "Free practice tests, open to all ages",
    headingAr: "اختبارات تدريبية مجانية للجميع من كل الأعمار",
    blocks: [
      {
        kind: "p",
        en: "Part of the public site is a free practice-test library that anyone can use without an account and without an age limit: exam models for Arabic (reading, grammar, spelling, rhetoric and writing), and practical English drills on vocabulary, phrasal verbs, idioms and professional expressions. Each test opens in the browser, is corrected instantly where the question is multiple-choice, and ends with a full review that explains every answer. Scores stay in the visitor's own browser; nothing is sent to the school.",
        ar: "جزء من الموقع العام مكتبة اختبارات تدريبية مجانية يستطيع أي شخص استخدامها بلا حساب وبلا حد للعمر: نماذج امتحانات للغة العربية (القراءة والنحو والإملاء والبلاغة والتعبير)، وتدريبات إنجليزية عملية في المفردات والأفعال المركّبة والتعبيرات الشائعة والتعبيرات المهنية. يُفتح كل اختبار في المتصفح، ويُصحَّح فورًا حيث تكون الأسئلة اختيارًا من متعدد، وينتهي بمراجعة كاملة تشرح كل إجابة. وتبقى النتائج في متصفح الزائر نفسه ولا يُرسل شيء إلى المدرسة.",
      },
      {
        kind: "p",
        en: "The practice tests are for self-study only. They do not replace the official assessments a teacher publishes to a class inside the portal.",
        ar: "الاختبارات التدريبية للمراجعة الذاتية فقط، ولا تُغني عن الاختبارات الرسمية التي ينشرها المعلم لصفه داخل البوابة.",
      },
    ],
  },
  {
    headingEn: "The problem it was built for",
    headingAr: "المشكلة التي بُنيت من أجلها",
    blocks: [
      {
        kind: "p",
        en: "A paper quiz produces one number per student and a stack of paper for the teacher. By the time it is marked, the class has moved on, and the information that mattered — which question was misunderstood, by whom, and why — has been flattened into a percentage. Digital quizzes often repeat the same mistake: they replace the paper but keep the single score.",
        ar: "الاختبار الورقي يُنتج رقمًا واحدًا لكل طالب وكومة أوراق للمعلم. وعندما يُصحّح يكون الصف قد انتقل إلى غيره، وتكون المعلومة المهمة — أي سؤال أُسيء فهمه، ومن أخطأ فيه، ولماذا — قد اختُصرت في نسبة مئوية. والاختبارات الرقمية كثيرًا ما تكرر الخطأ نفسه: تستبدل الورق وتُبقي الدرجة الواحدة.",
      },
      {
        kind: "p",
        en: "Bayyina keeps the answer each student chose, the time they took, and the attempts they made, so the teacher can ask a better question than \"who passed?\" — namely, \"what do I teach tomorrow?\" The same data lets a student see progress across weeks instead of a single grade that arrives too late to change anything.",
        ar: "تحتفظ بيّنة بالإجابة التي اختارها كل طالب، والوقت الذي استغرقه، والمحاولات التي قدّمها، ليستطيع المعلم أن يسأل سؤالًا أفضل من «من نجح؟»، وهو: «ماذا أُدرّس غدًا؟». والبيانات نفسها تتيح للطالب أن يرى تقدّمه عبر أسابيع بدل درجة واحدة تصل متأخرة عن أن تغيّر شيئًا.",
      },
      {
        kind: "note",
        en: "An assessment is only useful if it changes the next lesson.",
        ar: "التقييم لا يفيد إلا إذا غيّر الدرس التالي.",
      },
    ],
  },
  {
    headingEn: "How a lesson moves through the platform",
    headingAr: "كيف يمرّ الدرس عبر المنصة",
    blocks: [
      {
        kind: "list",
        en: [
          "The teacher builds an assessment from the question bank or writes new questions, chooses question types (multiple choice, true/false, short answer, essay), sets marks and a duration, and publishes it to one or more classes.",
          "The student opens it from their own dashboard, answers inside a focused exam screen without the sidebar or games, and submits. Draft answers are kept while the attempt is open.",
          "Objective questions are marked instantly. Written answers go to a marking queue where the teacher reads, scores and writes feedback; the student is notified when the result is ready.",
          "Results become reports: the class average, the success rate per question, the most-chosen wrong option, and the list of students who need regrouping. The teacher also sees each student's history across assessments.",
        ],
        ar: [
          "يبني المعلم الاختبار من بنك الأسئلة أو يكتب أسئلة جديدة، ويختار أنواع الأسئلة (اختيار من متعدد، صواب/خطأ، إجابة قصيرة، مقالي)، ويحدد الدرجات والمدة، وينشره على صف أو أكثر.",
          "يفتح الطالب الاختبار من لوحته، ويجيب في شاشة اختبار مركّزة بلا قائمة جانبية ولا ألعاب، ثم يسلّم. وتُحفظ الإجابات المؤقتة ما دامت المحاولة مفتوحة.",
          "تُصحّح الأسئلة الموضوعية فورًا، وتذهب الإجابات المكتوبة إلى قائمة تصحيح يقرأها المعلم ويمنحها درجات ويكتب تغذية راجعة، ويُشعر الطالب عند جهوز النتيجة.",
          "تتحول النتائج إلى تقارير: متوسط الصف، ونسبة النجاح لكل سؤال، والخيار الخاطئ الأكثر اختيارًا، وقائمة الطلاب الذين يحتاجون إعادة تجميع. ويرى المعلم أيضًا سجل كل طالب عبر الاختبارات.",
        ],
      },
    ],
  },
  {
    headingEn: "What is inside",
    headingAr: "ما يوجد داخل المنصة",
    blocks: [
      {
        kind: "list",
        en: [
          "Timed assessments with automatic and manual marking, a pass threshold, and a per-question breakdown.",
          "Homework with due dates, a submission space, and a clear status for the student.",
          "A reusable question bank with difficulty and topic tags.",
          "Class and student reports: averages, distributions, item-level analysis and progress over time.",
          "Educational games tied to class content: memory pairs, a speed round, situation-based phrase building, daily sentence practice, sentence ordering, odd-one-out, fill-in-the-blank, word scramble, number patterns and word sorting.",
          "Free public practice tests in Arabic and English, open to everyone of every age without an account, with instant results and explained answers.",
          "Points, streaks and achievements that reward practice rather than only correct answers.",
          "Arabic and English throughout, with a right-to-left layout when Arabic is selected, and a light/dark theme.",
          "Notifications for new assessments, marked work and class announcements.",
        ],
        ar: [
          "اختبارات موقوتة بتصحيح آلي ويدوي، وحد أدنى للنجاح، وتفصيل لكل سؤال.",
          "واجبات بمواعيد تسليم ومساحة تسليم وحالة واضحة للطالب.",
          "بنك أسئلة قابل لإعادة الاستخدام مع وسم الصعوبة والموضوع.",
          "تقارير للصف والطالب: المتوسطات والتوزيعات وتحليل مستوى السؤال والتقدّم عبر الوقت.",
          "ألعاب تعليمية مرتبطة بمحتوى الصف: أزواج الذاكرة، وجولة السرعة، وبناء العبارات حسب الموقف، وتدريب الجملة اليومية، وترتيب الجملة، والكلمة الشاذة، وأكمل الفراغ، وترتيب الحروف، وتالي الأعداد، وتصنيف الكلمة.",
          "اختبارات تدريبية مجانية بالعربية والإنجليزية، متاحة للجميع من كل الأعمار بلا حساب، بنتائج فورية وإجابات مشروحة.",
          "نقاط وسلاسل وإنجازات تكافئ التدريب لا الإجابات الصحيحة فقط.",
          "العربية والإنجليزية في كل الشاشات، مع تخطيط من اليمين إلى اليسار عند اختيار العربية، ومظهر فاتح وداكن.",
          "إشعارات بالاختبارات الجديدة والأعمال المصححة وإعلانات الصف.",
        ],
      },
    ],
  },
  {
    headingEn: "Principles we hold to",
    headingAr: "مبادئ نلتزم بها",
    blocks: [
      {
        kind: "list",
        en: [
          "Student data belongs to the school. Teachers see their own classes, administrators see their own school, and nobody sees another school's records.",
          "No personal data is sold, and student answers are never used to target advertising.",
          "Academic integrity is designed in: answers and marking guides are not exposed to students, attempts are recorded, and the exam screen removes the usual distractions.",
          "The platform works on the phones students actually carry, not only on desktop computers.",
          "Every screen is usable in Arabic and English, because a student should not have to translate to learn.",
        ],
        ar: [
          "بيانات الطالب ملك مدرسته. يرى المعلم صفوفه، ويرى المدير مدرسته، ولا أحد يرى سجلات مدرسة أخرى.",
          "لا تُباع البيانات الشخصية، ولا تُستخدم إجابات الطلاب لتوجيه الإعلانات.",
          "النزاهة الأكاديمية جزء من التصميم: لا تُعرض الإجابات وأدلة التصحيح على الطلاب، وتُسجَّل المحاولات، وتُزيل شاشة الاختبار المشتتات المعتادة.",
          "تعمل المنصة على الهواتف التي يحملها الطلاب فعلًا، لا على الحواسيب المكتبية فقط.",
          "كل شاشة صالحة بالعربية والإنجليزية، لأن الطالب لا يجب أن يترجم ليتعلّم.",
        ],
      },
    ],
  },
  {
    headingEn: "Why the public site carries ads",
    headingAr: "لماذا تحمل الصفحات العامة إعلانات",
    blocks: [
      {
        kind: "p",
        en: "Hosting, storage and maintenance have a cost, and the school does not want to pass it on to families. Public pages therefore carry Google AdSense units, which is also why this site publishes a privacy policy that names Google's cookies and an ads.txt file that declares the authorised seller. Advertisements never appear inside a live assessment, never on the exam screen, and never for the platform administrator. Ad personalisation can be turned off in Google Ads Settings.",
        ar: "للاستضافة والتخزين والصيانة كلفة، ولا تريد المدرسة تحميلها للأسر. لذلك تحمل الصفحات العامة وحدات Google AdSense، ولهذا ينشر الموقع سياسة خصوصية تسمّي ملفات تعريف الارتباط الخاصة بجوجل وملف ads.txt يعلن البائع المعتمد. ولا تظهر الإعلانات أبدًا داخل اختبار جارٍ، ولا في شاشة الاختبار، ولا لحساب مدير المنصة. ويمكن إيقاف تخصيص الإعلانات من إعدادات إعلانات Google.",
      },
      {
        kind: "p",
        en: "If you see an ad that is inappropriate for a school audience, report it from the ad itself (the small menu on the unit) or through the contact page. Reported ads are blocked at the account level.",
        ar: "إذا رأيت إعلانًا غير مناسب لجمهور مدرسي، فأبلغ عنه من الإعلان نفسه (القائمة الصغيرة على الوحدة) أو عبر صفحة الاتصال. تُحجب الإعلانات المُبلَّغ عنها على مستوى الحساب.",
      },
    ],
  },
];

const PILLARS = [
  {
    icon: BookOpenCheck,
    titleEn: "Assessments that teach",
    titleAr: "اختبارات تُعلّم",
    bodyEn: "Question-level results, not just a score.",
    bodyAr: "نتائج على مستوى السؤال، لا درجة فقط.",
  },
  {
    icon: BadgeCheck,
    titleEn: "Marking with feedback",
    titleAr: "تصحيح مع تغذية راجعة",
    bodyEn: "Written answers marked by a person, with a comment.",
    bodyAr: "إجابات مكتوبة يصححها إنسان مع تعليق.",
  },
  {
    icon: ChartLine,
    titleEn: "Progress you can see",
    titleAr: "تقدّم تراه بعينك",
    bodyEn: "Weeks of work, not a single grade.",
    bodyAr: "أسابيع من العمل، لا درجة واحدة.",
  },
  {
    icon: Gamepad2,
    titleEn: "Practice as play",
    titleAr: "تدريب على شكل لعب",
    bodyEn: "Ten games tied to class content.",
    bodyAr: "عشر ألعاب مرتبطة بمحتوى الصف.",
  },
  {
    icon: Languages,
    titleEn: "Truly bilingual",
    titleAr: "ثنائية اللغة فعلًا",
    bodyEn: "Arabic and English on every screen.",
    bodyAr: "العربية والإنجليزية في كل شاشة.",
  },
  {
    icon: ShieldCheck,
    titleEn: "Private by design",
    titleAr: "خصوصية في التصميم",
    bodyEn: "Each school sees only its own data.",
    bodyAr: "كل مدرسة ترى بياناتها وحدها.",
  },
];

export default function About() {
  const { pick } = useI18n();
  usePageMeta(
    pick("About Bayyina Academy", "عن أكاديمية بيّنة"),
    pick(
      "Bayyina Academy is a bilingual assessment, homework, learning-games and free practice-tests platform for learners of all ages, their teachers and their schools.",
      "أكاديمية بيّنة منصة ثنائية اللغة للاختبارات والواجبات والألعاب التعليمية والاختبارات التدريبية المجانية للمتعلمين من كل الأعمار ومعلميهم ومدارسهم.",
    ),
  );

  return (
    <SiteShell>
      <section className="nq-hero nq-dots relative overflow-hidden text-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:py-20 xl:max-w-7xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-wide uppercase backdrop-blur">
            <Sparkles className="size-3" aria-hidden />
            {pick("About", "من نحن")}
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
            {pick(
              "A school platform that remembers what a class actually got wrong",
              "منصة مدرسية تتذكر ما أخطأ فيه الصف فعلًا",
            )}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
            {pick(
              "Bayyina Academy supports the daily cycle of teaching: set the work, submit it, mark it, understand the result, adjust. This page explains who it serves, how it works and what it refuses to do with student data.",
              "تدعم أكاديمية بيّنة دورة التدريس اليومية: ضع العمل، وسلّمه، وصحّحه، وافهم النتيجة، وعدّل. تشرح هذه الصفحة من تخدم، وكيف تعمل، وما ترفض فعله ببيانات الطلاب.",
            )}
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 xl:max-w-7xl">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((pillar) => (
            <div key={pillar.titleEn} className="nq-card p-5">
              <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                <pillar.icon className="size-5" aria-hidden />
              </span>
              <h2 className="mt-3 text-sm font-extrabold">
                {pick(pillar.titleEn, pillar.titleAr)}
              </h2>
              <p className="mt-1 text-xs leading-6 text-muted-foreground">
                {pick(pillar.bodyEn, pillar.bodyAr)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_260px]">
          <div className="max-w-3xl space-y-10">
            {SECTIONS.map((section, sectionIndex) => (
              <Fragment key={section.headingEn}>
                <section>
                  <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                    {pick(section.headingEn, section.headingAr)}
                  </h2>
                  <div className="mt-3">
                    <ProseBlocks blocks={section.blocks} />
                  </div>
                </section>
                {/* One unit deep inside the long-form content column. */}
                {sectionIndex === 2 ? <AdSlot className="w-full" /> : null}
              </Fragment>
            ))}
          </div>

          <aside className="space-y-4">
            <div className="nq-card p-5">
              <h2 className="flex items-center gap-2 text-sm font-extrabold">
                <Users className="size-4 text-primary" aria-hidden />
                {pick("Who it is for", "لمن هذه المنصة")}
              </h2>
              <ul className="mt-3 space-y-2 text-xs leading-6 text-muted-foreground">
                <li>· {pick("Learners of all ages — students, parents and self-learners", "المتعلمون من كل الأعمار — طلاب وأولياء أمور ومتعلمون ذاتيًا")}</li>
                <li>· {pick("Subject teachers", "معلمو المواد")}</li>
                <li>· {pick("School administrators", "إدارات المدارس")}</li>
              </ul>
            </div>
            <div className="nq-card p-5">
              <h2 className="flex items-center gap-2 text-sm font-extrabold">
                <GraduationCap className="size-4 text-primary" aria-hidden />
                {pick("Starting with a school", "البدء مع مدرسة")}
              </h2>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                {pick(
                  "Accounts are created through a school administrator, and students join with the invitation their school gives them.",
                  "تُنشأ الحسابات عبر مدير المدرسة، وينضم الطلاب برمز الدعوة الذي تمنحهم إياه مدرستهم.",
                )}
              </p>
              <Link
                to="/contact"
                className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
              >
                {pick("Talk to us", "تواصل معنا")}
                <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden />
              </Link>
            </div>
          </aside>
        </div>

        <AdSlot className="mx-auto mt-10 w-full max-w-3xl" />

        <section className="nq-card mt-12 flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-extrabold">
              {pick("Read the guide", "اقرأ الدليل")}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {pick(
                "Practical articles on study, exams, marking and homework.",
                "مقالات عملية عن الدراسة والاختبارات والتصحيح والواجب.",
              )}
            </p>
          </div>
          <Link
            to="/guide"
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
          >
            {pick("Learning guide", "دليل التعلّم")}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
          </Link>
        </section>
      </div>
    </SiteShell>
  );
}
