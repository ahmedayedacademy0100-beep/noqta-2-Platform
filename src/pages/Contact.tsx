import { AdSlot } from "@/components/app/AdSlot";
import { SiteShell } from "@/components/landing/SiteShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { api } from "@/convex/_generated/api";
import { useI18n } from "@/i18n";
import { describeError } from "@/lib/errors";
import { usePageMeta } from "@/lib/page-meta";
import { useMutation } from "convex/react";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  GraduationCap,
  Loader2,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

type Channel = {
  icon: typeof Mail;
  audienceEn: string;
  audienceAr: string;
  bodyEn: string;
  bodyAr: string;
  actionEn?: string;
  actionAr?: string;
  to?: string;
};

const CHANNELS: Channel[] = [
  {
    icon: GraduationCap,
    audienceEn: "Students",
    audienceAr: "الطلاب",
    bodyEn:
      "Ask your class teacher first: they know your class, the deadlines and the work you submitted. Inside the portal, the class contact button opens a direct conversation with your class; if it opens without a number, your teacher or the school office can give you the right one.",
    bodyAr:
      "اسأل معلم صفك أولًا؛ فهو يعرف صفك والمواعيد والعمل الذي سلّمته. وداخل البوابة يفتح زر تواصل الصف محادثة مباشرة مع صفك؛ وإن لم يفتح رقمًا فمعلمك أو مكتب المدرسة يمنحك الرقم الصحيح.",
    actionEn: "Open the portal",
    actionAr: "دخول البوابة",
    to: "/auth",
  },
  {
    icon: Users,
    audienceEn: "Parents and guardians",
    audienceAr: "أولياء الأمور",
    bodyEn:
      "Contact the school office or your child's class teacher. They can discuss attendance, results, homework and the account itself. For a change of name, class or email, the school administrator makes the change; families do not need a separate account.",
    bodyAr:
      "تواصل مع مكتب المدرسة أو معلم صف ابنك. يمكنهما مناقشة الحضور والنتائج والواجبات والحساب نفسه. ولتغيير الاسم أو الصف أو البريد تقوم إدارة المدرسة بالتعديل؛ ولا تحتاج الأسرة إلى حساب منفصل.",
    actionEn: "Read the FAQ",
    actionAr: "اقرأ الأسئلة الشائعة",
    to: "/faq",
  },
  {
    icon: MessageCircle,
    audienceEn: "Teachers and school staff",
    audienceAr: "المعلمون وعاملو المدرسة",
    bodyEn:
      "Your school administrator manages accounts, classes and settings, and can reach the platform team for anything that needs a change on our side. Include the class name, the assessment or page, and what you expected to happen.",
    bodyAr:
      "يدير مدير مدرستك الحسابات والصفوف والإعدادات، ويستطيع الوصول إلى فريق المنصة لأي أمر يحتاج تعديلًا من جهتنا. أرفق اسم الصف، والاختبار أو الصفحة، وما كنت تتوقع حدوثه.",
    actionEn: "Open the portal",
    actionAr: "دخول البوابة",
    to: "/auth",
  },
  {
    icon: ShieldCheck,
    audienceEn: "Privacy and data requests",
    audienceAr: "طلبات الخصوصية والبيانات",
    bodyEn:
      "Requests to access, correct or delete personal data go through your school administrator, because the school owns the academic record. They forward the request to the platform team, and you receive an answer through the school. Details of what is stored, and why, are on the privacy page.",
    bodyAr:
      "طلبات الاطلاع على البيانات الشخصية أو تصحيحها أو حذفها تمر عبر إدارة مدرستك، لأن المدرسة مالكة السجل الأكاديمي. وتحوّل الإدارة الطلب إلى فريق المنصة، ويصلك الرد عبر المدرسة. وتفاصيل ما يُحفظ ولماذا في صفحة الخصوصية.",
    actionEn: "Privacy policy",
    actionAr: "سياسة الخصوصية",
    to: "/privacy",
  },
];

const TOPICS = [
  { value: "general", en: "General question", ar: "سؤال عام" },
  {
    value: "content",
    en: "Report a mistake in a test or an article",
    ar: "الإبلاغ عن خطأ في اختبار أو مقال",
  },
  {
    value: "ad",
    en: "Report an inappropriate ad",
    ar: "الإبلاغ عن إعلان غير مناسب",
  },
  { value: "technical", en: "Technical problem", ar: "مشكلة تقنية" },
  { value: "account", en: "Account or sign-in", ar: "الحساب أو تسجيل الدخول" },
  {
    value: "privacy",
    en: "Privacy or data request",
    ar: "طلب خصوصية أو بيانات",
  },
] as const;

type Topic = (typeof TOPICS)[number]["value"];

export default function Contact() {
  const { pick, t, lang } = useI18n();
  const submitMessage = useMutation(api.profiles.submitContactMessage);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<Topic>("general");
  const [message, setMessage] = useState("");
  const [formState, setFormState] = useState<"idle" | "busy" | "sent" | "error">("idle");
  const [formError, setFormError] = useState<unknown>(null);

  usePageMeta(
    pick("Contact us | Bayyina Academy", "اتصل بنا | أكاديمية بيّنة"),
    pick(
      "Send a message to the Bayyina Academy team about accounts, results, privacy, a technical problem, an ad or a mistake in a practice test. Students, families, teachers and schools can all reach the right person.",
      "أرسل رسالة إلى فريق أكاديمية بيّنة بخصوص الحسابات أو النتائج أو الخصوصية أو مشكلة تقنية أو إعلان أو خطأ في اختبار تدريبي. الطلاب والأسر والمعلمون والمدارس يصلون جميعًا إلى الشخص المناسب.",
    ),
  );

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormState("busy");
    setFormError(null);
    try {
      await submitMessage({
        name,
        email: email.trim() || undefined,
        topic,
        message,
        language: lang === "ar" ? "ar" : "en",
      });
      setFormState("sent");
      setName("");
      setEmail("");
      setTopic("general");
      setMessage("");
    } catch (cause) {
      setFormError(cause);
      setFormState("error");
    }
  };

  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
          {pick("Contact us", "اتصل بنا")}
        </h1>
        <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
          {pick(
            "Bayyina Academy is run with each school, so the fastest route is almost always through your school. For questions about the free practice tests, the free games, the learning guide, ads on the public pages or a technical problem, send the form below — it reaches the platform team directly.",
            "تُدار أكاديمية بيّنة مع كل مدرسة، لذا فإن الطريق الأسرع هو مدرستك في معظم الحالات. وللأسئلة عن الاختبارات المجانية أو الألعاب المجانية أو دليل التعلّم أو الإعلانات في الصفحات العامة أو أي مشكلة تقنية، استخدم النموذج بالأسفل — فهو يصل إلى فريق المنصة مباشرة.",
          )}
        </p>

        <section id="message" className="mt-8 scroll-mt-24 rounded-2xl border border-border/60 bg-card p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-extrabold">
            <Send className="size-4 text-primary" aria-hidden />
            {pick("Send a message to the platform team", "أرسل رسالة إلى فريق المنصة")}
          </h2>
          <p className="mt-1.5 text-xs leading-6 text-muted-foreground">
            {pick(
              "Your message is stored on the platform and read by the platform administrator only. Do not include passwords, exam answers or another person's personal data.",
              "تُحفظ رسالتك في المنصة ولا يقرأها إلا مسؤول المنصة. لا تكتب فيها كلمات المرور أو إجابات اختبارات أو بيانات شخص آخر.",
            )}
          </p>

          {formState === "sent" ? (
            <div className="mt-5 rounded-2xl border border-emerald-400/50 bg-emerald-500/10 p-4">
              <p className="flex items-center gap-2 text-sm font-extrabold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="size-4" aria-hidden />
                {pick("Your message was sent", "تم إرسال رسالتك")}
              </p>
              <p className="mt-1.5 text-xs leading-6 text-muted-foreground">
                {pick(
                  "The platform team received it. If you entered an email address, the reply goes there; otherwise the team follows up through the school.",
                  "استلمها فريق المنصة. إن أدخلت بريدًا إلكترونيًا يصلك الرد عليه، وإلا يتابع الفريق الأمر عبر المدرسة.",
                )}
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-3"
                onClick={() => setFormState("idle")}
              >
                {pick("Send another message", "أرسل رسالة أخرى")}
              </Button>
            </div>
          ) : (
            <form className="mt-5 space-y-4" onSubmit={onSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-bold text-muted-foreground">
                  {pick("Your name", "اسمك")}
                  <Input
                    className="mt-1.5"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                    minLength={2}
                    maxLength={80}
                    autoComplete="name"
                    placeholder={pick("Name", "الاسم")}
                  />
                </label>
                <label className="block text-xs font-bold text-muted-foreground">
                  {pick("Email (optional)", "البريد الإلكتروني (اختياري)")}
                  <Input
                    className="mt-1.5"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    maxLength={120}
                    autoComplete="email"
                    dir="ltr"
                    placeholder="name@example.com"
                  />
                </label>
              </div>

              <label className="block text-xs font-bold text-muted-foreground">
                {pick("Topic", "الموضوع")}
                <select
                  value={topic}
                  onChange={(event) => setTopic(event.target.value as Topic)}
                  className="mt-1.5 h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:bg-input/30"
                >
                  {TOPICS.map((item) => (
                    <option key={item.value} value={item.value}>
                      {pick(item.en, item.ar)}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-xs font-bold text-muted-foreground">
                {pick("Message", "الرسالة")}
                <Textarea
                  className="mt-1.5 min-h-32"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  required
                  minLength={10}
                  maxLength={3000}
                  placeholder={pick(
                    "Tell us what happened, on which page or test, and what you expected. A screenshot without passwords helps.",
                    "اشرح ما حدث، وفي أي صفحة أو اختبار، وما كنت تتوقع. ولقطة شاشة بدون كلمات مرور تساعد.",
                  )}
                />
              </label>
              <p className="text-[11px] text-muted-foreground">
                {pick(
                  `${message.length}/3000`,
                  `${message.length}/3000`,
                )}
              </p>

              {formState === "error" && formError ? (
                <p role="alert" className="text-sm text-destructive">
                  {describeError(formError, t, lang)}
                </p>
              ) : null}

              <Button type="submit" className="gap-2" disabled={formState === "busy"}>
                {formState === "busy" ? (
                  <Loader2 className="size-4 animate-spin" aria-hidden />
                ) : (
                  <Send className="size-4" aria-hidden />
                )}
                {pick("Send the message", "إرسال الرسالة")}
              </Button>
            </form>
          )}
        </section>

        <h2 className="mt-10 text-lg font-extrabold tracking-tight">
          {pick("Other ways to get help", "طرق أخرى للحصول على المساعدة")}
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {CHANNELS.map((channel) => (
            <div key={channel.audienceEn} className="nq-card flex flex-col p-5">
              <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                <channel.icon className="size-5" aria-hidden />
              </span>
              <h3 className="mt-3 text-sm font-extrabold">
                {pick(channel.audienceEn, channel.audienceAr)}
              </h3>
              <p className="mt-2 flex-1 text-xs leading-6 text-muted-foreground">
                {pick(channel.bodyEn, channel.bodyAr)}
              </p>
              {channel.to ? (
                <Link
                  to={channel.to}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                >
                  {pick(channel.actionEn ?? "", channel.actionAr ?? "")}
                  <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden />
                </Link>
              ) : null}
            </div>
          ))}
        </div>

        <section className="mt-10 space-y-3 rounded-2xl border border-border/60 bg-secondary/40 p-5">
          <h2 className="flex items-center gap-2 text-base font-extrabold">
            <Mail className="size-4 text-primary" aria-hidden />
            {pick("Writing a message that gets solved", "رسالة تصل إلى حل")}
          </h2>
          <p className="text-sm leading-7 text-muted-foreground">
            {pick(
              "Include your name, your class (if any), the page or assessment involved, what you did, what happened, and what you expected. A screenshot of the screen (without your password) shortens the conversation considerably.",
              "أرفق اسمك وصفك (إن وجد) والصفحة أو الاختبار المعني وما فعلته وما حدث وما كنت تتوقع. ولقطة شاشة (بدون كلمة المرور) تقصّر المحادثة كثيرًا.",
            )}
          </p>
          <p className="flex items-start gap-2 text-xs leading-6 text-muted-foreground">
            <Clock3 className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden />
            {pick(
              "Messages are answered on school days, usually within two working days. Urgent access problems on an exam day are handled first.",
              "يُرد على الرسائل في أيام الدراسة، عادة خلال يومَي عمل. وتُعالَج أولًا مشكلات الدخول العاجلة في يوم اختبار.",
            )}
          </p>
          <p className="text-xs leading-6 text-muted-foreground">
            {pick(
              "School records stay with the school that owns them, so account changes for a school class still go through your school administrator. The form above is for the platform team, reports and public-page questions.",
              "تبقى سجلات المدرسة مع المدرسة التي تملكها، لذا فإن تعديلات حسابات الصفوف تمر عبر إدارة مدرستك. أما النموذج أعلاه فللتواصل مع فريق المنصة والبلاغات وأسئلة الصفحات العامة.",
            )}
          </p>
        </section>

        <section className="mt-8 rounded-2xl border border-border/60 p-5">
          <h2 className="text-base font-extrabold">
            {pick("Reporting an inappropriate ad", "الإبلاغ عن إعلان غير مناسب")}
          </h2>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            {pick(
              "Use the small menu on the ad itself to report it to Google, then tell us here (choose “Report an inappropriate ad”) so the report can be followed up. Ads are never shown inside a live assessment, on the exam screen or while a practice test is in progress.",
              "استخدم القائمة الصغيرة على الإعلان نفسه للإبلاغ إلى جوجل، ثم أبلغنا هنا (اختر «الإبلاغ عن إعلان غير مناسب») لمتابعة البلاغ. ولا تظهر الإعلانات داخل اختبار جارٍ أو في شاشة الاختبار أو أثناء أداء اختبار تدريبي.",
            )}
          </p>
        </section>

        <AdSlot className="mt-10 w-full" />

        <p className="mt-8 text-center text-xs text-muted-foreground">
          {pick("Bayyina Academy", "أكاديمية بيّنة")} ·{" "}
          <Link to="/about" className="font-semibold text-primary hover:underline">
            {pick("About the platform", "عن المنصة")}
          </Link>
        </p>
      </div>
    </SiteShell>
  );
}
