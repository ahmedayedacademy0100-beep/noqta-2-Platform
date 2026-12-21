import { SiteShell } from "@/components/landing/SiteShell";
import { Button } from "@/components/ui/button";
import { useProfile } from "@/hooks/use-profile";
import { useI18n } from "@/i18n";
import { usePageMeta } from "@/lib/page-meta";
import {
  ArrowRight,
  BookOpenCheck,
  Compass,
  FileQuestion,
  Home,
  Mail,
} from "lucide-react";
import { Link } from "react-router";

const PUBLIC_LINKS = [
  {
    to: "/",
    icon: Home,
    labelEn: "Home",
    labelAr: "الرئيسية",
    hintEn: "What Bayyina Academy offers",
    hintAr: "ما تقدّمه أكاديمية بيّنة",
  },
  {
    to: "/practice",
    icon: BookOpenCheck,
    labelEn: "Free practice tests",
    labelAr: "اختبارات مجانية",
    hintEn: "Arabic and English tests, no account needed",
    hintAr: "اختبارات عربية وإنجليزية بدون حساب",
  },
  {
    to: "/guide",
    icon: FileQuestion,
    labelEn: "Learning guide",
    labelAr: "دليل التعلّم",
    hintEn: "Study, exam and teaching articles",
    hintAr: "مقالات للدراسة والاختبار والتدريس",
  },
  {
    to: "/contact",
    icon: Mail,
    labelEn: "Contact us",
    labelAr: "اتصل بنا",
    hintEn: "Send a message to the platform team",
    hintAr: "أرسل رسالة إلى فريق المنصة",
  },
];

export default function NotFound() {
  const { t, pick } = useI18n();
  const { profile } = useProfile();
  usePageMeta(
    pick("Page not found | Bayyina Academy", "الصفحة غير موجودة | أكاديمية بيّنة"),
    pick(
      "This page does not exist. Use the links to reach the free practice tests, the learning guide or the home page.",
      "هذه الصفحة غير موجودة. استخدم الروابط للوصول إلى الاختبارات المجانية أو دليل التعلّم أو الصفحة الرئيسية.",
    ),
  );

  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-2xl px-4 py-16 sm:px-6">
        <div className="surface w-full p-8 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-muted text-muted-foreground">
            <Compass className="size-5" aria-hidden />
          </span>
          <h1 className="mt-4 text-2xl font-black tracking-tight">{t("notfound.title")}</h1>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">{t("notfound.body")}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Button asChild className="gap-1.5">
              <Link to="/">
                <Home className="size-4" aria-hidden />
                {pick("Back to home", "العودة إلى الرئيسية")}
              </Link>
            </Button>
            <Button asChild variant="outline" className="gap-1.5">
              <Link to="/practice">
                <BookOpenCheck className="size-4" aria-hidden />
                {pick("Free practice tests", "اختبارات مجانية")}
              </Link>
            </Button>
            {profile ? (
              <Button asChild variant="ghost">
                <Link to="/dashboard">{t("forbidden.cta")}</Link>
              </Button>
            ) : (
              <Button asChild variant="ghost">
                <Link to="/auth">{t("auth.signin.button")}</Link>
              </Button>
            )}
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {PUBLIC_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="nq-card group flex items-start gap-3 p-4 transition-transform hover:-translate-y-0.5"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <item.icon className="size-4" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2 text-sm font-extrabold group-hover:text-primary">
                  {pick(item.labelEn, item.labelAr)}
                  <ArrowRight className="size-3.5 shrink-0 rtl:rotate-180" aria-hidden />
                </span>
                <span className="mt-0.5 block text-xs leading-6 text-muted-foreground">
                  {pick(item.hintEn, item.hintAr)}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </SiteShell>
  );
}
