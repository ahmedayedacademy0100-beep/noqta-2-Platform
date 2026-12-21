import { ProseBlocks } from "@/components/landing/Prose";
import { SiteShell } from "@/components/landing/SiteShell";
import type { GuideBlock } from "@/content/guide";
import { useI18n } from "@/i18n";
import { usePageMeta } from "@/lib/page-meta";
import { Link } from "react-router";

type Term = { headingEn: string; headingAr: string; blocks: GuideBlock[] };

const TERMS: Term[] = [
  {
    headingEn: "1. Who these terms are between",
    headingAr: "١. بين من تنطبق هذه الشروط",
    blocks: [
      {
        kind: "p",
        en: "These terms govern the use of the Bayyina Academy platform at this domain: the public pages (home, learning guide, free practice tests, about, FAQ, contact, privacy and these terms) and the signed-in portal used by students, teachers and school administrators. By using the site, attempting a practice test or signing in, you accept them. The public pages and the free practice tests are open to everyone, of every age. If you use the portal on behalf of a school, you confirm that the school has authorised you to do so.",
        ar: "تنظّم هذه الشروط استخدام منصة أكاديمية بيّنة على هذا النطاق: الصفحات العامة (الرئيسية، دليل التعلّم، الاختبارات التدريبية المجانية، من نحن، الأسئلة الشائعة، الاتصال، الخصوصية، وهذه الشروط) والبوابة التي يستخدمها الطلاب والمعلمون ومديرو المدارس بعد الدخول. وباستخدامك الموقع أو أدائك اختبارًا تدريبيًا أو تسجيل الدخول فإنك تقبلها. والصفحات العامة والاختبارات التدريبية المجانية متاحة للجميع من كل الأعمار. وإذا كنت تستخدم البوابة نيابة عن مدرسة فأنت تؤكد أن المدرسة أذنت لك بذلك.",
      },
    ],
  },
  {
    headingEn: "2. Accounts",
    headingAr: "٢. الحسابات",
    blocks: [
      {
        kind: "list",
        en: [
          "Accounts are created by a school administrator or by a teacher with that permission. You may not create an account for another person or impersonate someone.",
          "You are responsible for keeping your password confidential and for activity carried out through your account.",
          "The name, email, class and role on an account must be accurate, because results and reports are attributed to them.",
          "Tell your school administrator immediately if you believe your account has been used without your permission.",
        ],
        ar: [
          "تُنشأ الحسابات من مدير المدرسة أو من معلم يملك هذه الصلاحية. ولا يجوز أن تنشئ حسابًا لشخص آخر أو تنتحل شخصية أحد.",
          "أنت مسؤول عن الحفاظ على سرية كلمة المرور وعن النشاط الذي يجري عبر حسابك.",
          "يجب أن يكون الاسم والبريد والصف والدور في الحساب صحيحة، لأن النتائج والتقارير تُنسب إليها.",
          "أبلغ إدارة مدرستك فورًا إذا اعتقدت أن حسابك استُخدم دون إذنك.",
        ],
      },
    ],
  },
  {
    headingEn: "3. Acceptable use",
    headingAr: "٣. الاستخدام المقبول",
    blocks: [
      {
        kind: "p",
        en: "Use the platform for learning and teaching. Do not attempt to access another account's data, probe or overload the service, upload malicious files, scrape the site automatically, or use it to harass anyone. Posting or submitting unlawful, hateful or harmful content is prohibited and may be removed and reported.",
        ar: "استخدم المنصة للتعلّم والتعليم. ولا تحاول الوصول إلى بيانات حساب آخر، ولا اختبار الخدمة أو إثقالها، ولا رفع ملفات ضارة، ولا استخراج الموقع آليًا، ولا استخدامه للإساءة إلى أحد. ويُحظر نشر أو تسليم محتوى غير قانوني أو ينطوي على كراهية أو ضرر، وقد يُحذف ويُبلَّغ عنه.",
      },
    ],
  },
  {
    headingEn: "4. Academic integrity",
    headingAr: "٤. النزاهة الأكاديمية",
    blocks: [
      {
        kind: "list",
        en: [
          "Assessments are individual unless the teacher explicitly sets group work. Sharing questions, answers or screenshots during a live assessment is a breach of these terms and of school policy.",
          "Attempting to bypass the timer, submit on behalf of another student, or tamper with a result is prohibited.",
          "The platform records attempts and submissions. Schools may review these records when integrity is in question, and grades remain the school's decision.",
        ],
        ar: [
          "الاختبارات فردية إلا إذا حدّد المعلم عملًا جماعيًا صراحةً. ومشاركة الأسئلة أو الإجابات أو لقطات الشاشة أثناء اختبار جارٍ مخالفة لهذه الشروط ولسياسة المدرسة.",
          "يُحظر محاولة تجاوز المؤقت، أو التسليم نيابة عن طالب آخر، أو التلاعب بنتيجة.",
          "تسجّل المنصة المحاولات والتسليمات، ويمكن للمدارس مراجعة هذه السجلات عند الشك في النزاهة، وتبقى الدرجات قرار المدرسة.",
        ],
      },
    ],
  },
  {
    headingEn: "5. Free public practice tests",
    headingAr: "٥. الاختبارات التدريبية المجانية للعامة",
    blocks: [
      {
        kind: "p",
        en: "The practice tests are free, need no account and are open to everyone, of every age. They are provided for self-study and revision only: they are not official school assessments, they do not replace the work your teacher sets, and the result you see is for your own guidance.",
        ar: "الاختبارات التدريبية مجانية، ولا تحتاج إلى حساب، ومتاحة للجميع من كل الأعمار. وهي مقدّمة للمراجعة الذاتية فقط: ليست اختبارات مدرسية رسمية، ولا تُغني عن العمل الذي يحدده معلمك، والنتيجة التي تراها لإرشادك أنت.",
      },
      {
        kind: "list",
        en: [
          "Answer the questions honestly. Do not use the tests to cheat on school work, and do not copy questions or answers into another service or website.",
          "Multiple-choice questions are marked automatically in your browser; written questions are reviewed by you against the model answer shown after you finish.",
          "Your answers stay in your browser, and only your best score is stored on your device. Clearing your browser data removes it.",
          "We may add, change or remove a practice test at any time, and we do our best to keep the questions and model answers accurate.",
          "The free learning games on the games page are provided for practice in the same spirit: free, open to all ages, with no account needed. They are for self-study and do not count toward any school grade.",
        ],
        ar: [
          "أجب عن الأسئلة بأمانة. ولا تستخدم الاختبارات للغش في الأعمال المدرسية، ولا تنقل الأسئلة أو الإجابات إلى خدمة أو موقع آخر.",
          "تُصحَّح أسئلة الاختيار من متعدد تلقائيًا في متصفحك، أما الأسئلة المقالية فتراجعها أنت مقارنةً بالإجابة النموذجية التي تظهر بعد الإنهاء.",
          "تبقى إجاباتك في متصفحك، ولا تُحفظ إلا أفضل نتيجة على جهازك. ومسح بيانات المتصفح يزيلها.",
          "قد نضيف اختبارًا تدريبيًا أو نغيّره أو نحذفه في أي وقت، ونبذل جهدنا في أن تبقى الأسئلة والإجابات النموذجية دقيقة.",
          "الألعاب التعليمية المجانية في صفحة الألعاب مقدَّمة للتدريب بالروح نفسها: مجانية ومتاحة لكل الأعمار وبدون حساب. وهي للمراجعة الذاتية ولا تُحسب في أي درجة مدرسية.",
        ],
      },
    ],
  },
  {
    headingEn: "6. Content and ownership",
    headingAr: "٦. المحتوى والملكية",
    blocks: [
      {
        kind: "p",
        en: "Questions, assessments, feedback and records created by teachers and students belong to the school and to their authors. The platform's own software and design, the articles in the learning guide and the public practice tests (their questions, model answers and explanations) belong to Bayyina Academy; you may read them, quote briefly with attribution, and link to them, but not republish them wholesale or present them as your own. Content you submit must be yours or used with permission.",
        ar: "الأسئلة والاختبارات والتغذية الراجعة والسجلات التي ينشئها المعلمون والطلاب ملك لمدرستهم ولمؤلفيها. أما برمجيات المنصة وتصميمها ومقالات دليل التعلّم والاختبارات التدريبية العامة (أسئلتها وإجاباتها النموذجية وشروحها) فملك لأكاديمية بيّنة؛ يمكنك قراءتها واقتباس فقرات قصيرة مع ذكر المصدر والربط بها، لكن لا يجوز إعادة نشرها كاملة أو تقديمها على أنها لك. والمحتوى الذي تسلّمه يجب أن يكون لك أو مستخدمًا بإذن.",
      },
    ],
  },
  {
    headingEn: "7. Advertising and external links",
    headingAr: "٧. الإعلانات والروابط الخارجية",
    blocks: [
      {
        kind: "p",
        en: "Public pages may display advertising served by Google AdSense. Ads are selected by Google, not by the school; the platform does not sell advertising space directly and does not share student answers or practice-test answers with advertisers. Advertisements never appear inside a live assessment or on the exam screen, and never while a practice test is in progress — the practice pages carry an ad only on the test list, the intro and the result screen, and the games page carries ads only after the games and below the page content. External links are provided for convenience and their content is not under our control.",
        ar: "قد تعرض الصفحات العامة إعلانات تقدمها Google AdSense. وتُختار الإعلانات من جوجل لا من المدرسة؛ والمنصة لا تبيع مساحات إعلانية مباشرة ولا تشارك إجابات الطلاب أو إجابات الاختبارات التدريبية مع المعلنين. ولا تظهر الإعلانات داخل اختبار جارٍ أو في شاشة الاختبار، ولا أثناء أداء اختبار تدريبي — فصفحات الاختبارات التدريبية تحمل إعلانًا في قائمة الاختبارات وفي المقدمة وفي شاشة النتيجة فقط، وصفحة الألعاب تحمل إعلانات بعد الألعاب وأسفل محتوى الصفحة فقط. والروابط الخارجية مقدمة للتسهيل ومحتواها خارج نطاق سيطرتنا.",
      },
    ],
  },
  {
    headingEn: "8. Privacy",
    headingAr: "٨. الخصوصية",
    blocks: [
      {
        kind: "p",
        en: "Personal data is handled as described in the privacy policy, which forms part of these terms. In short: each school sees only its own records, data is not sold, and deletion requests go through the school administrator.",
        ar: "تُعالَج البيانات الشخصية كما هو موضح في سياسة الخصوصية، وهي جزء من هذه الشروط. وباختصار: كل مدرسة ترى سجلاتها وحدها، ولا تُباع البيانات، وطلبات الحذف تمر عبر إدارة المدرسة.",
      },
    ],
  },
  {
    headingEn: "9. Availability and changes",
    headingAr: "٩. التوفر والتغييرات",
    blocks: [
      {
        kind: "p",
        en: "We aim to keep the platform available during school hours, but maintenance, updates and failures outside our control can interrupt it. Features may change as the platform develops. Material changes to these terms will be reflected on this page with a new date, and continued use after a change means acceptance of it.",
        ar: "نهدف إلى إبقاء المنصة متاحة خلال ساعات الدراسة، لكن الصيانة والتحديثات والأعطال الخارجة عن سيطرتنا قد تقطعها. وقد تتغير الميزات مع تطوّر المنصة. وتُعرض التغييرات الجوهرية على هذه الشروط في هذه الصفحة بتاريخ جديد، ويعني استمرار الاستخدام بعد التغيير قبوله.",
      },
    ],
  },
  {
    headingEn: "10. Suspension and termination",
    headingAr: "١٠. التعليق والإنهاء",
    blocks: [
      {
        kind: "p",
        en: "A school administrator may suspend or delete an account, for example when a student leaves the school. Access may also be suspended for a breach of these terms. Where an account is deleted, its learning records are removed as described in the privacy policy, except records the school must keep.",
        ar: "يمكن لمدير المدرسة تعليق حساب أو حذفه، مثلًا عند انتقال الطالب من المدرسة. ويمكن أيضًا تعليق الوصول عند مخالفة هذه الشروط. وعند حذف الحساب تُزال سجلاته التعليمية كما هو موضح في سياسة الخصوصية، إلا ما تُلزم المدرسة بالاحتفاظ به.",
      },
    ],
  },
  {
    headingEn: "11. Contact",
    headingAr: "١١. التواصل",
    blocks: [
      {
        kind: "p",
        en: "Questions about these terms go to your school administrator first, who can reach the platform team. The contact page explains the available routes and what to include in your message.",
        ar: "تذهب الأسئلة عن هذه الشروط إلى إدارة مدرستك أولًا، وهي تستطيع الوصول إلى فريق المنصة. وتشرح صفحة الاتصال الطرق المتاحة وما يجب أن تتضمنه رسالتك.",
      },
    ],
  },
];

export default function Terms() {
  const { pick } = useI18n();
  usePageMeta(
    pick("Terms of use | Bayyina Academy", "شروط الاستخدام | أكاديمية بيّنة"),
    pick(
      "The terms that govern accounts, acceptable use, academic integrity, content ownership and advertising on the Bayyina Academy platform.",
      "الشروط التي تنظّم الحسابات والاستخدام المقبول والنزاهة الأكاديمية وملكية المحتوى والإعلانات في منصة أكاديمية بيّنة.",
    ),
  );

  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
          {pick("Terms of use", "شروط الاستخدام")}
        </h1>
        {/* Scope includes the free public practice tests at /practice. */}
        <p className="mt-2 text-sm text-muted-foreground">
          {pick("Last updated: December 2026", "آخر تحديث: ديسمبر ٢٠٢٦")}
        </p>
        <p className="mt-6 text-sm leading-7 text-muted-foreground">
          {pick(
            "These terms are written to be read, not to be survived. They cover the public pages and the signed-in portal, and they sit alongside the privacy policy and your school's own rules.",
            "كُتبت هذه الشروط لتُقرأ لا لتُتحمّل. وهي تشمل الصفحات العامة والبوابة بعد الدخول، وتأتي إلى جانب سياسة الخصوصية وقواعد مدرستك.",
          )}
        </p>

        <div className="mt-10 space-y-8">
          {TERMS.map((term) => (
            <section key={term.headingEn}>
              <h2 className="text-lg font-extrabold">{pick(term.headingEn, term.headingAr)}</h2>
              <div className="mt-2">
                <ProseBlocks blocks={term.blocks} />
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-2 text-sm">
          <Link
            to="/privacy"
            className="rounded-xl border border-border px-4 py-2 font-bold hover:border-primary/40 hover:text-primary"
          >
            {pick("Privacy policy", "سياسة الخصوصية")}
          </Link>
          <Link
            to="/contact"
            className="rounded-xl border border-border px-4 py-2 font-bold hover:border-primary/40 hover:text-primary"
          >
            {pick("Contact us", "اتصل بنا")}
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
