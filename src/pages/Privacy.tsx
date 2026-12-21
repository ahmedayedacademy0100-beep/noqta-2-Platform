import { SiteShell } from "@/components/landing/SiteShell";
import { useI18n } from "@/i18n";
import { usePageMeta } from "@/lib/page-meta";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

/**
 * Public privacy policy.
 *
 * AdSense requires a reachable privacy policy that names Google's advertising
 * cookies, and the platform handles student data, so this page is linked from
 * the landing footer rather than buried in the app.
 */
type Section = { en: string; ar: string; bodyEn: string[]; bodyAr: string[] };

const SECTIONS: Section[] = [
  {
    en: "What we collect",
    ar: "ما الذي نجمعه",
    bodyEn: [
      "Account details the school provides or you create: name, email, role, class and language.",
      "Learning activity: answers, submissions, grades, homework, game results, XP and streaks.",
      "Technical data needed to keep the service safe: device type, browser, and connection information used for security and fraud prevention.",
    ],
    bodyAr: [
      "بيانات الحساب التي توفرها المدرسة أو تنشئها أنت: الاسم، البريد الإلكتروني، الدور، الصف، اللغة.",
      "النشاط التعليمي: الإجابات، التسليمات، الدرجات، الواجبات، نتائج الألعاب، نقاط الخبرة والسلاسل.",
      "بيانات تقنية لازمة لحماية الخدمة: نوع الجهاز، المتصفح، ومعلومات الاتصال المستخدمة للأمان ومنع إساءة الاستخدام.",
    ],
  },
  {
    en: "How we use it",
    ar: "كيف نستخدمها",
    bodyEn: [
      "To run assessments, homework, results and learning games, and to show progress to you and your teachers.",
      "To keep accounts secure, detect abuse, and improve the reliability of the platform.",
      "We never sell personal data, and we do not use student answers for advertising.",
    ],
    bodyAr: [
      "لتشغيل الاختبارات والواجبات والنتائج والألعاب التعليمية، وعرض التقدم لك وللمعلمين.",
      "لحماية الحسابات، وكشف إساءة الاستخدام، وتحسين موثوقية المنصة.",
      "لا نبيع البيانات الشخصية، ولا نستخدم إجابات الطلاب لأغراض إعلانية.",
    ],
  },
  {
    en: "Cookies and advertising",
    ar: "ملفات تعريف الارتباط والإعلانات",
    bodyEn: [
      "The platform uses cookies and local storage to keep you signed in and to remember your language and theme.",
      "Google AdSense shows ads on public pages only: the home page, the learning guide and its articles, the practice-test list, intro and result screens, the free games page, the FAQ, About and Contact. Ads never appear inside the signed-in portal, on the exam screen or while a practice test is in progress. When the site is installed as a mobile app, a native Google AdMob banner may appear inside the portal. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this and other websites.",
      "Google's use of advertising cookies lets it and its partners serve ads based on your visits. You can opt out of personalised advertising in Google Ads Settings (google.com/settings/ads) or opt out of some third-party vendors' cookies at aboutads.info/choices.",
      "Advertisements are never shown inside a live assessment, on the exam screen, on super-admin accounts, or while a free practice test is in progress. Practice-test pages carry an ad only on the test list, the intro and the result screen; game pages carry ads only after the games and below the page content.",
    ],
    bodyAr: [
      "تستخدم المنصة ملفات تعريف الارتباط والتخزين المحلي لإبقائك مسجّل الدخول وتذكّر لغتك ومظهرك.",
      "تعرض Google AdSense الإعلانات في الصفحات العامة فقط: الصفحة الرئيسية، ودليل التعلّم ومقالاته، وقائمة الاختبارات التدريبية ومقدمة الاختبار وشاشة النتيجة، وصفحة الألعاب المجانية، والأسئلة الشائعة، ومن نحن، واتصل بنا. ولا تظهر الإعلانات أبدًا داخل البوابة بعد تسجيل الدخول، ولا في شاشة الاختبار، ولا أثناء أداء اختبار تدريبي. وعند تثبيت الموقع كتطبيق جوال قد تظهر لافتة Google AdMob أصلية داخل البوابة. ويستخدم مورّدون خارجيون، ومنهم Google، ملفات تعريف الارتباط لعرض إعلانات بناءً على زياراتك السابقة لهذا الموقع ومواقع أخرى.",
      "يتيح استخدام Google لملفات تعريف الارتباط الإعلانية لها ولشركائها عرض إعلانات بناءً على زياراتك. يمكنك إيقاف الإعلانات المخصّصة من إعدادات إعلانات Google (google.com/settings/ads).",
      "يتيح استخدام Google لملفات تعريف الارتباط الإعلانية لها ولشركائها عرض إعلانات بناءً على زياراتك. يمكنك إيقاف الإعلانات المخصّصة من إعدادات إعلانات Google (google.com/settings/ads) أو إلغاء بعض ملفات تعريف الارتباط لمورّدين خارجيين من aboutads.info/choices.",
      "لا تظهر الإعلانات أبدًا داخل اختبار جارٍ، ولا في شاشة الاختبار، ولا لحساب مدير المنصة، ولا أثناء أداء اختبار تدريبي مجاني. وتظهر الإعلانات في صفحات الاختبارات التدريبية فقط في قائمة الاختبارات وفي المقدمة وفي شاشة النتيجة، وفي صفحة الألعاب تظهر بعد الألعاب وأسفل محتوى الصفحة فقط.",
    ],
  },
  {
    en: "Free public practice tests",
    ar: "الاختبارات التدريبية المجانية للعامة",
    bodyEn: [
      "The practice tests at /practice are open to everyone, of every age, without an account or sign-in.",
      "What you answer in a practice test stays in your browser. Your answers are not sent to or stored on our servers, and no profile is created for you.",
      "Only your best score for each test is kept on your own device, in the browser's local storage (keys starting with nq.practice.best.), so you can see your progress when you come back. You can clear it any time from your browser settings.",
      "The ads shown on the practice-test list and result pages follow the same Google AdSense rules described below.",
    ],
    bodyAr: [
      "الاختبارات التدريبية على /practice متاحة للجميع من كل الأعمار، بلا حساب وبلا تسجيل دخول.",
      "ما تجيب عنه في الاختبار التدريبي يبقى في متصفحك؛ فلا تُرسل إجاباتك إلى خوادمنا ولا تُحفظ فيها، ولا يُنشأ لك ملف شخصي.",
      "لا تُحفظ إلا أفضل نتيجة لكل اختبار على جهازك أنت، في التخزين المحلي للمتصفح (مفاتيح تبدأ بـ nq.practice.best.)، لترى تقدّمك عند عودتك. ويمكنك مسحها في أي وقت من إعدادات متصفحك.",
      "الإعلانات الظاهرة في صفحة قائمة الاختبارات التدريبية وصفحة النتيجة تتبع قواعد Google AdSense نفسها الموضحة أدناه.",
    ],
  },
  {
    en: "Students, families and guardians",
    ar: "الطلاب والأسر وأولياء الأمور",
    bodyEn: [
      "Student accounts inside the school portal are created by the school. Before an account is used, the school confirms that the consent required by its own rules and by applicable local law has been obtained.",
      "Public pages, the learning guide and the free practice tests do not require an account or any personal details.",
      "Teachers see the students in their own classes only; administrators see the school they manage.",
    ],
    bodyAr: [
      "تُنشئ المدرسة حسابات الطلاب داخل بوابة المدرسة. وقبل استخدام الحساب، تؤكد المدرسة الحصول على الموافقة التي تتطلبها قواعدها والقانون المحلي المعمول به.",
      "الصفحات العامة ودليل التعلّم والاختبارات التدريبية المجانية لا تحتاج إلى حساب ولا إلى أي بيانات شخصية.",
      "يرى المعلم طلاب صفوفه فقط، ويرى مدير المنصة المدرسة التي يديرها.",
    ],
  },
  {
    en: "Retention and your rights",
    ar: "الاحتفاظ بالبيانات وحقوقك",
    bodyEn: [
      "Records are kept while the account is active and for the period the school needs for academic records.",
      "You can ask to access, correct or delete your data by contacting your school administrator. Deletion removes the account and its learning records, except where the school must keep results.",
    ],
    bodyAr: [
      "تُحفظ السجلات ما دام الحساب نشطًا وللمدة التي تحتاجها المدرسة للسجلات الأكاديمية.",
      "يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها بالتواصل مع مدير المدرسة. ويؤدي الحذف إلى إزالة الحساب وسجلاته التعليمية، إلا ما يلزم على المدرسة الاحتفاظ به من نتائج.",
    ],
  },
  {
    en: "Free public learning games",
    ar: "الألعاب التعليمية المجانية للعامة",
    bodyEn: [
      "The games at /games are open to everyone, of every age, without an account or sign-in. They run entirely in your browser.",
      "Your game scores and best results are kept in your browser's local storage only. Nothing from the games is sent to or stored on our servers.",
      "Clearing your browser data removes your saved game results and best scores.",
    ],
    bodyAr: [
      "الألعاب في /games متاحة للجميع من كل الأعمار بدون حساب أو تسجيل دخول. وهي تعمل بالكامل في متصفحك.",
      "تُحفظ نتائج الألعاب وأفضل الدرجات في التخزين المحلي لمتصفحك فقط. ولا يُرسل شيء من الألعاب إلى خوادمنا أو يُحفظ فيها.",
      "مسح بيانات المتصفح يزيل نتائج الألعاب وأفضل الدرجات المحفوظة.",
    ],
  },
  {
    en: "Contact-form messages",
    ar: "رسائل نموذج التواصل",
    bodyEn: [
      "When you send the form on the contact page, we store the name, the email address (if you entered one), the topic, the message text, the language and the time of sending.",
      "The message is visible only to the platform administrator. It is used to answer your question or follow up on your report, and it is kept until it is handled and deleted.",
      "Please do not include passwords, exam answers or another person's personal data in the message. For a school account or a school record, contact your school administrator first.",
    ],
    bodyAr: [
      "عند إرسال النموذج في صفحة اتصل بنا نحفظ الاسم، والبريد الإلكتروني (إن أدخلته)، والموضوع، ونص الرسالة، واللغة، ووقت الإرسال.",
      "لا يطّلع على الرسالة إلا مسؤول المنصة. وتُستخدم للرد على سؤالك أو متابعة بلاغك، وتبقى محفوظة إلى أن يُبتّ فيها ثم تُحذف.",
      "من فضلك لا تكتب في الرسالة كلمات المرور أو إجابات اختبارات أو بيانات شخص آخر. ولأي حساب مدرسي أو سجل مدرسي تواصل مع إدارة مدرستك أولًا.",
    ],
  },
];

export default function Privacy() {
  const { pick } = useI18n();
  usePageMeta(
    pick("Privacy policy | Bayyina Academy", "سياسة الخصوصية | أكاديمية بيّنة"),
    pick(
      "What the platform stores, how long it keeps it, what free practice tests and games keep in your browser, contact-form messages, and the cookies used by Google AdSense on public pages.",
      "ما تحفظه المنصة، ومدة الاحتفاظ به، وما تحفظه الاختبارات والألعاب المجانية في متصفحك، ورسائل نموذج التواصل، وملفات تعريف الارتباط التي تستخدمها Google AdSense في الصفحات العامة.",
    ),
  );
  return (
    <SiteShell>
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
      >
        <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden />
        {pick("Back to home", "العودة إلى الرئيسية")}
      </Link>
      <h1 className="mt-6 text-3xl font-black tracking-tight sm:text-4xl">
        {pick("Privacy policy", "سياسة الخصوصية")}
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {pick("Last updated: December 2026", "آخر تحديث: ديسمبر ٢٠٢٦")}
      </p>
      <p className="mt-6 text-sm leading-7 text-muted-foreground">
        {pick(
          "This site runs the school's assessments, homework and learning games, and it offers free public practice tests. This page explains what is stored, why, and the choices students, families and staff have. It also covers the cookies used by Google AdSense, which serves the ads on the public pages.",
          "يشغّل هذا الموقع اختبارات المدرسة وواجباتها وألعابها التعليمية، ويقدّم اختبارات تدريبية مجانية للعامة. توضح هذه الصفحة ما يُحفظ ولماذا، والخيارات المتاحة للطلاب والأسر والعاملين. وتشرح أيضًا ملفات تعريف الارتباط التي تستخدمها Google AdSense لعرض الإعلانات في الصفحات العامة.",
        )}
      </p>

      <div className="mt-10 space-y-8">
        {SECTIONS.map((section) => (
          <section
            key={section.en}
            id={section.en === "Cookies and advertising" ? "ads" : undefined}
            className="scroll-mt-24"
          >
            <h2 className="text-lg font-extrabold">{pick(section.en, section.ar)}</h2>
            <ul className="mt-3 space-y-2">
              {section.bodyEn.map((line, index) => (
                <li
                  key={line}
                  className="flex gap-2 text-sm leading-7 text-muted-foreground"
                >
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{pick(line, section.bodyAr[index] ?? line)}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="mt-10 rounded-2xl border border-border/60 bg-muted/30 p-4 text-sm leading-7 text-muted-foreground">
        {pick(
          "Questions about this policy or your data? Contact your school administrator from the account menu and they will reach the platform team.",
          "لديك سؤال عن هذه السياسة أو عن بياناتك؟ تواصل مع مدير مدرستك من قائمة الحساب وسيصل طلبك إلى فريق المنصة.",
        )}
      </p>
    </div>
    </SiteShell>
  );
}
