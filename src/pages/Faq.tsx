import { AdSlot } from "@/components/app/AdSlot";
import { SiteShell } from "@/components/landing/SiteShell";
import { useI18n } from "@/i18n";
import { usePageMeta } from "@/lib/page-meta";
import { ArrowRight, ChevronDown, HelpCircle } from "lucide-react";
import { Fragment } from "react";
import { Link } from "react-router";

type FaqItem = { qEn: string; qAr: string; aEn: string; aAr: string };

const GROUPS: { titleEn: string; titleAr: string; items: FaqItem[] }[] = [
  {
    titleEn: "Free practice tests",
    titleAr: "الاختبارات التدريبية المجانية",
    items: [
      {
        qEn: "Are the practice tests free and open to everyone?",
        qAr: "هل الاختبارات التدريبية مجانية ومتاحة للجميع؟",
        aEn: "Yes. Every test on the practice-tests page is free, needs no account and no sign-in, and has no age limit — students, parents, teachers and self-learners of every age can use it. Choose a test by stage or by skill and start right away.",
        aAr: "نعم. كل اختبار في صفحة الاختبارات التدريبية مجاني، ولا يحتاج حسابًا ولا تسجيل دخول، وبلا حد للعمر — يستطيع الطلاب وأولياء الأمور والمعلمون والمتعلمون ذاتيًا من كل الأعمار استخدامه. اختر اختبارًا حسب المرحلة أو المهارة وابدأ فورًا.",
      },
      {
        qEn: "How are the practice tests corrected?",
        qAr: "كيف تُصحَّح الاختبارات التدريبية؟",
        aEn: "Multiple-choice questions are marked instantly in your browser when you finish, and you get a percentage plus a breakdown by skill. Written questions show a model answer in the review so you can compare it with what you wrote. Your answers are not sent to the school, and only your best score is saved on your own device.",
        aAr: "تُصحَّح أسئلة الاختيار من متعدد فورًا في متصفحك عند الإنهاء، فتحصل على نسبة مئوية وتحليل حسب المهارة. أما الأسئلة المقالية فتعرض إجابة نموذجية في المراجعة لتقارنها بما كتبته. ولا تُرسل إجاباتك إلى المدرسة، ولا تُحفظ إلا أفضل نتيجة على جهازك.",
      },
      {
        qEn: "Do the practice tests replace school exams?",
        qAr: "هل تُغني الاختبارات التدريبية عن اختبارات المدرسة؟",
        aEn: "No. They are for self-study and revision: they do not count toward any grade and do not replace the official assessments your teacher publishes to your class inside the portal. Those official assessments still appear on your dashboard when you sign in.",
        aAr: "لا. فهي للمراجعة الذاتية: لا تُحسب في أي درجة ولا تُغني عن الاختبارات الرسمية التي ينشرها معلمك لصفك داخل البوابة. وتظل تلك الاختبارات الرسمية ظاهرة في لوحتك عند تسجيل الدخول.",
      },
      {
        qEn: "Why do I see ads on the practice-test pages?",
        qAr: "لماذا أرى إعلانات في صفحات الاختبارات التدريبية؟",
        aEn: "Ads on the test list and on the result screen cover hosting costs so the tests stay free for everyone. No ad appears while a test is in progress — the questions, the answer choices and the timer are never mixed with advertising.",
        aAr: "الإعلانات في قائمة الاختبارات وفي شاشة النتيجة تغطي تكاليف الاستضافة لتبقى الاختبارات مجانية للجميع. ولا يظهر أي إعلان أثناء أداء الاختبار — فالأسئلة والخيارات والمؤقت لا تختلط بالإعلانات أبدًا.",
      },
      {
        qEn: "Are there free games I can play without an account?",
        qAr: "هل توجد ألعاب مجانية ألعبها بدون حساب؟",
        aEn: "Yes. The free games page has ten short bilingual games — real-life situations, a daily challenge, a memory match, a 45-second speed sprint, sentence builder, odd one out, fill the gap, word scramble, number patterns and word sort. All of them run in your browser for every age, with no account and no sign-in, and your scores stay on your device.",
        aAr: "نعم. صفحة الألعاب المجانية فيها عشر ألعاب قصيرة ثنائية اللغة — مواقف من الحياة اليومية، وتحدٍّ يومي، ولعبة ذاكرة، وسباق سرعة في ٤٥ ثانية، وترتيب الجملة، والكلمة الشاذة، وأكمل الفراغ، وترتيب الحروف، وتالي الأعداد، وتصنيف الكلمة. كلها تعمل في متصفحك ولكل الأعمار، بلا حساب ولا تسجيل دخول، وتبقى نتائجك على جهازك.",
      },
    ],
  },
  {
    titleEn: "Accounts and access",
    titleAr: "الحسابات والدخول",
    items: [
      {
        qEn: "How do I get an account?",
        qAr: "كيف أحصل على حساب؟",
        aEn: "Student and teacher accounts are created by your school's administrator, or by a teacher who was given that permission. When your account exists, you receive the school's invitation code and sign in from the sign-in page. You cannot create a school account on your own, because every account belongs to a specific school and class.",
        aAr: "تُنشئ إدارة مدرستك حسابات الطلاب والمعلمين، أو ينشئها معلم مُنح هذه الصلاحية. وعندما يوجد حسابك تستلم رمز دعوة مدرستك وتسجّل الدخول من صفحة الدخول. لا يمكنك إنشاء حساب مدرسة بنفسك، لأن كل حساب ينتمي إلى مدرسة وصف محددين.",
      },
      {
        qEn: "I forgot my password. What now?",
        qAr: "نسيت كلمة المرور. ماذا أفعل؟",
        aEn: "Ask your school administrator to reset it from the users screen; they can issue a new temporary password without seeing your old one. For your own security, do not share your password with classmates, and change it after signing in if the school gave you a temporary one.",
        aAr: "اطلب من إدارة مدرستك إعادة تعيينها من شاشة المستخدمين؛ يمكنها إصدار كلمة مرور مؤقتة جديدة دون رؤية القديمة. ولأمانك لا تشارك كلمة المرور مع زملائك، وغيّرها بعد الدخول إذا منحتك المدرسة كلمة مؤقتة.",
      },
      {
        qEn: "Can I use the platform on my phone?",
        qAr: "هل أستطيع استخدام المنصة على هاتفي؟",
        aEn: "Yes. Every screen is built for a phone first: the student navigation becomes a tab bar at the bottom, tables scroll, and the exam screen fills the width. You can also add the site to your home screen from the browser menu for quicker access.",
        aAr: "نعم. كل شاشة مبنية للهاتف أولًا: تتحول قائمة الطالب إلى شريط تبويبات في الأسفل، وتُمرَّر الجداول، وتملأ شاشة الاختبار العرض. ويمكنك أيضًا إضافة الموقع إلى الشاشة الرئيسية من قائمة المتصفح لوصول أسرع.",
      },
      {
        qEn: "Which languages are available?",
        qAr: "ما اللغات المتاحة؟",
        aEn: "Arabic and English, on every screen. The switch is in the header, and choosing Arabic flips the whole layout to right-to-left. Your choice is remembered on your account and on the device.",
        aAr: "العربية والإنجليزية في كل الشاشات. المفتاح في الشريط العلوي، واختيار العربية يقلب التخطيط كله إلى اليمين-إلى-اليسار. ويُحفظ اختيارك في حسابك وعلى الجهاز.",
      },
    ],
  },
  {
    titleEn: "Assessments, homework and results",
    titleAr: "الاختبارات والواجبات والنتائج",
    items: [
      {
        qEn: "How is my grade calculated?",
        qAr: "كيف تُحسب درجتي؟",
        aEn: "Each question carries the marks its teacher set. Objective questions are marked instantly; written answers are marked by the teacher. Your percentage is the marks you earned divided by the total marks of the assessment, and the pass threshold is set per assessment or by the school's default.",
        aAr: "لكل سؤال الدرجة التي حددها معلمه. تُصحّح الأسئلة الموضوعية فورًا، ويصحّح المعلم الإجابات المكتوبة. ونسبتك هي الدرجات التي حصلت عليها مقسومة على الدرجة الكلية للاختبار، وحد النجاح يُحدَّد لكل اختبار أو وفق الافتراضي في المدرسة.",
      },
      {
        qEn: "Why can't I see my result immediately?",
        qAr: "لماذا لا أرى نتيجتي فورًا؟",
        aEn: "If the assessment contains written answers, it waits in the teacher's marking queue. You will see a notification when it is marked. Assessments made only of objective questions show the result as soon as you submit, unless the teacher chose to release results later.",
        aAr: "إذا كان الاختبار يحتوي إجابات مكتوبة فهو ينتظر في قائمة تصحيح المعلم، وستصلك إشعار عند التصحيح. أما الاختبارات الموضوعية فقط فتُظهر النتيجة فور التسليم، إلا إذا اختار المعلم تأجيل إظهار النتائج.",
      },
      {
        qEn: "Can I retake an assessment?",
        qAr: "هل يمكنني إعادة الاختبار؟",
        aEn: "Only if the teacher allowed more than one attempt. The number of attempts is visible on the assessment card before you start, and each attempt is recorded separately so the teacher can see your progress rather than only your last score.",
        aAr: "فقط إذا سمح المعلم بأكثر من محاولة. وعدد المحاولات ظاهر على بطاقة الاختبار قبل أن تبدأ، وكل محاولة تُسجَّل منفصلة ليرى المعلم تقدّمك لا درجتك الأخيرة فقط.",
      },
      {
        qEn: "What happens to my answers while I am writing?",
        qAr: "ماذا يحدث لإجاباتي وأنا أكتب؟",
        aEn: "Draft answers are saved while the attempt is open, so a lost connection or an accidental reload does not erase your work. The timer is enforced by the server, so it cannot be extended by changing the device clock.",
        aAr: "تُحفظ الإجابات المؤقتة ما دامت المحاولة مفتوحة، فلا يمحو انقطاع الاتصال أو إعادة التحميل العرضي عملك. ويُفرض الوقت من الخادم، فلا يمكن تمديده بتغيير ساعة الجهاز.",
      },
      {
        qEn: "How do I submit homework?",
        qAr: "كيف أسلّم الواجب؟",
        aEn: "Open the homework page, open the task, write your answer or attach the requested work, and submit before the due date. Submitted work shows as submitted, and marked work shows the grade and any comment. Late submissions are accepted only if the teacher allowed them.",
        aAr: "افتح صفحة الواجبات، ثم المهمة، واكتب إجابتك أو أرفق العمل المطلوب، وسلّم قبل الموعد. يظهر العمل المسلَّم كمسلَّم، ويظهر المصحح بالدرجة وأي تعليق. ولا يُقبل التسليم المتأخر إلا إذا سمح به المعلم.",
      },
      {
        qEn: "Why do I see points and streaks?",
        qAr: "لماذا أرى نقاطًا وسلاسل؟",
        aEn: "Points reward consistent practice — finishing work, playing the class games, returning on consecutive days — not only high marks. They are meant to keep a habit going, and they never change an academic grade.",
        aAr: "تكافئ النقاط الانتظام في التدريب — إكمال العمل، ولعب ألعاب الصف، والعودة في أيام متتالية — لا الدرجات العالية فقط. والهدف إدامة العادة، وهي لا تغيّر أي درجة أكاديمية.",
      },
    ],
  },
  {
    titleEn: "Privacy and advertising",
    titleAr: "الخصوصية والإعلانات",
    items: [
      {
        qEn: "Who can see my data?",
        qAr: "من يستطيع رؤية بياناتي؟",
        aEn: "Your teachers see the classes they teach; your school's administrator sees the school; the platform administrator manages accounts and settings. Another school cannot see your records. The full detail is in the privacy policy.",
        aAr: "يرى معلموك الصفوف التي يدرّسونها، ويرى مدير مدرستك مدرسته، ويدير مدير المنصة الحسابات والإعدادات. ولا تستطيع مدرسة أخرى رؤية سجلاتك. والتفصيل الكامل في سياسة الخصوصية.",
      },
      {
        qEn: "Why are there ads on the site?",
        qAr: "لماذا توجد إعلانات على الموقع؟",
        aEn: "Ads on public pages (including the practice-test list and result screen) cover hosting and maintenance so schools and families do not have to. They never appear inside a live assessment, on the exam screen or during a practice test, and student answers are never used to target them. Ad personalisation can be disabled in Google Ads Settings, and you can opt out of some third-party cookies at aboutads.info/choices.",
        aAr: "تغطي إعلانات الصفحات العامة (ومنها قائمة الاختبارات التدريبية وشاشة النتيجة) تكاليف الاستضافة والصيانة حتى لا تتحملها المدارس والأسر. ولا تظهر أبدًا داخل اختبار جارٍ أو في شاشة الاختبار أو أثناء اختبار تدريبي، ولا تُستخدم إجابات الطلاب لتوجيهها. ويمكن إيقاف تخصيص الإعلانات من إعدادات إعلانات Google، وإلغاء بعض ملفات تعريف الارتباط لمورّدين خارجيين من aboutads.info/choices.",
      },
      {
        qEn: "How do I delete my account or correct my data?",
        qAr: "كيف أحذف حسابي أو أصحّح بياناتي؟",
        aEn: "Ask your school administrator: they can correct your name, class or email, and delete the account with its learning records. Some results may be retained where the school is required to keep academic records.",
        aAr: "اطلب من إدارة مدرستك: يمكنها تصحيح اسمك أو صفك أو بريدك، وحذف الحساب مع سجلاته التعليمية. وقد تُحفظ بعض النتائج حيث تُلزم المدرسة بالاحتفاظ بالسجلات الأكاديمية.",
      },
      {
        qEn: "Is my work protected from copying?",
        qAr: "هل عملي محمي من النسخ؟",
        aEn: "The platform deters casual copying during assessments and removes the usual distractions, but no web page can stop a photograph of a screen. What it does guarantee is a record: attempts and submissions are stored, so the school can review what happened.",
        aAr: "تحدّ المنصة من النسخ العابر أثناء الاختبارات وتزيل المشتتات المعتادة، لكن لا صفحة ويب تستطيع منع تصوير الشاشة. ما تكفله هو السجل: تُحفظ المحاولات والتسليمات، فتستطيع المدرسة مراجعة ما حدث.",
      },
    ],
  },
];

export default function Faq() {
  const { pick } = useI18n();
  usePageMeta(
    pick("Frequently asked questions | Bayyina Academy", "الأسئلة الشائعة | أكاديمية بيّنة"),
    pick(
      "Answers about the free practice tests, accounts, assessments, homework, results, privacy and advertising on the Bayyina Academy platform.",
      "إجابات عن الاختبارات التدريبية المجانية والحسابات والاختبارات والواجبات والنتائج والخصوصية والإعلانات في منصة أكاديمية بيّنة.",
    ),
  );

  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-[11px] font-bold tracking-wide text-primary uppercase">
          <HelpCircle className="size-3" aria-hidden />
          {pick("Help centre", "مركز المساعدة")}
        </span>
        <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
          {pick("Frequently asked questions", "الأسئلة الشائعة")}
        </h1>
        <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
          {pick(
            "Short, direct answers to what students, teachers and families ask most — including how the free practice tests work. If your question is not here, the contact page explains who to ask.",
            "إجابات قصيرة ومباشرة عن أكثر ما يسأل عنه الطلاب والمعلمون والأسر — ومنها كيفية عمل الاختبارات التدريبية المجانية. وإن لم يكن سؤالك هنا، فصفحة الاتصال تشرح من تسأل.",
          )}
        </p>

        <div className="mt-10 space-y-10">
          {GROUPS.map((group, groupIndex) => (
            <Fragment key={group.titleEn}>
              <section>
                <h2 className="text-lg font-extrabold tracking-tight">
                  {pick(group.titleEn, group.titleAr)}
                </h2>
                <div className="mt-3 divide-y divide-border/60 rounded-2xl border border-border/60 bg-card">
                  {group.items.map((item) => (
                    <details key={item.qEn} className="group px-4 py-3 sm:px-5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold">
                        <span>{pick(item.qEn, item.qAr)}</span>
                        <ChevronDown
                          className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                          aria-hidden
                        />
                      </summary>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">
                        {pick(item.aEn, item.aAr)}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
              {/* One unit after the first two groups, far below the intro. */}
              {groupIndex === 1 ? <AdSlot className="w-full" /> : null}
            </Fragment>
          ))}
        </div>

        <AdSlot className="mt-10 w-full" />

        <div className="mt-8 rounded-2xl border border-border/60 bg-secondary/40 p-5">
          <h2 className="text-base font-extrabold">
            {pick("Still stuck?", "ما زال السؤال قائمًا؟")}
          </h2>
          <p className="mt-1.5 text-sm leading-7 text-muted-foreground">
            {pick(
              "Start with your class teacher — they know your class, your deadlines and your work. The contact page lists the other routes.",
              "ابدأ بمعلم صفك؛ فهو يعرف صفك ومواعيدك وعملك. وتذكر صفحة الاتصال بقية الطرق.",
            )}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
            >
              {pick("Contact us", "اتصل بنا")}
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
            </Link>
            <Link
              to="/privacy"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border px-4 py-2 text-sm font-bold"
            >
              {pick("Privacy policy", "سياسة الخصوصية")}
            </Link>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
