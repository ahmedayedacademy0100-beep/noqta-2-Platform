import logo from "@/assets/logo.svg";
import { LanguageToggle, ThemeToggle } from "@/components/app/AppShell";
import { Button } from "@/components/ui/button";
import { api } from "@/convex/_generated/api";
import { openCookieSettings } from "@/lib/consent";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";
import { useQuery } from "convex/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link, NavLink } from "react-router";

/**
 * Public shell for the readable part of the site: the guide, About, FAQ, Terms,
 * Privacy and Contact. It carries the full navigation and footer so every
 * public page is reachable from every other one — both for readers and for the
 * crawler that reviews the site.
 */
const NAV = [
  { to: "/", labelEn: "Home", labelAr: "الرئيسية", end: true },
  { to: "/practice", labelEn: "Free tests", labelAr: "اختبارات مجانية" },
  { to: "/games", labelEn: "Free games", labelAr: "ألعاب مجانية" },
  { to: "/guide", labelEn: "Learning guide", labelAr: "دليل التعلّم" },
  { to: "/faq", labelEn: "FAQ", labelAr: "الأسئلة الشائعة" },
  { to: "/contact", labelEn: "Contact", labelAr: "اتصل بنا" },
];

export function SiteShell({
  children,
  wide = false,
}: {
  children: React.ReactNode;
  wide?: boolean;
}) {
  const { pick, t } = useI18n();
  const status = useQuery(api.profiles.platformStatus);
  const settings = status?.settings;
  const schoolName = settings
    ? pick(settings.schoolNameEn, settings.schoolNameAr)
    : t("app.name");
  const tagline = settings ? pick(settings.taglineEn ?? "", settings.taglineAr ?? "") : "";
  const year = new Date().getFullYear();

  return (
    <div className="nq-safe-x flex min-h-dvh flex-col overflow-x-clip bg-background">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-6xl items-center gap-4 px-4 py-3 sm:px-6 xl:max-w-7xl">
          <Link
            to="/"
            aria-label={schoolName}
            className="flex min-w-0 items-center gap-2.5 rounded-xl transition-opacity hover:opacity-85"
          >
            <img
              src={settings?.logoUrl ?? logo}
              alt={schoolName}
              width={174}
              height={192}
              className="h-9 w-auto shrink-0 object-contain"
            />
            <span className="min-w-0">
              <span className="block truncate text-sm font-extrabold">
                {schoolName}
              </span>
              <span className="hidden truncate text-[11px] text-muted-foreground sm:block">
                {tagline || t("app.tagline")}
              </span>
            </span>
          </Link>

          <nav className="ms-4 hidden items-center gap-1 md:flex">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    "rounded-lg px-3 py-2 text-sm font-semibold transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                  )
                }
              >
                {pick(item.labelEn, item.labelAr)}
              </NavLink>
            ))}
          </nav>

          <div className="ms-auto flex items-center gap-2">
            <LanguageToggle compact />
            <ThemeToggle />
            <Button asChild size="sm" variant="outline" className="hidden sm:inline-flex">
              <Link to="/auth">{pick("Sign in", "تسجيل الدخول")}</Link>
            </Button>
            <Button asChild size="sm" className="gap-1.5">
              <Link to="/auth">
                {pick("Open portal", "دخول البوابة")}
                <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden />
              </Link>
            </Button>
          </div>
        </div>

        {/* Phones keep the same destinations on a scrollable second row. */}
        <div className="border-t border-border/50 md:hidden">
          <nav className="mx-auto flex w-full max-w-6xl items-center gap-1 overflow-x-auto px-3 py-1.5">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    "shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground",
                  )
                }
              >
                {pick(item.labelEn, item.labelAr)}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border/60 bg-secondary/30 px-4 pt-10 pb-8 sm:px-6">
        <div className="mx-auto w-full max-w-6xl xl:max-w-7xl">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="nq-gradient grid size-8 place-items-center rounded-xl text-white">
                  <Sparkles className="size-4" aria-hidden />
                </span>
                <span className="text-sm font-extrabold">{schoolName}</span>
              </div>
              <p className="text-xs leading-6 text-muted-foreground">
                {pick(
                  "A bilingual assessment, homework, learning-games and free public practice-tests platform for learners of all ages, their teachers and their schools.",
                  "منصة ثنائية اللغة للاختبارات والواجبات والألعاب التعليمية والاختبارات التدريبية المجانية للجميع من كل الأعمار، ولمعلميهم ومدارسهم.",
                )}
              </p>
            </div>

            <FooterColumn
              title={pick("Platform", "المنصة")}
              links={[
                { to: "/", label: pick("Home", "الرئيسية") },
                { to: "/practice", label: pick("Free practice tests", "اختبارات مجانية") },
                { to: "/games", label: pick("Free learning games", "ألعاب تعليمية مجانية") },
                { to: "/guide", label: pick("Learning guide", "دليل التعلّم") },
                { to: "/about", label: pick("About us", "من نحن") },
                { to: "/auth", label: pick("Sign in", "تسجيل الدخول") },
              ]}
            />

            <FooterColumn
              title={pick("Help", "المساعدة")}
              links={[
                { to: "/faq", label: pick("Frequently asked questions", "الأسئلة الشائعة") },
                { to: "/contact", label: pick("Contact us", "اتصل بنا") },
                {
                  to: "/guide/study-plan-week",
                  label: pick("Plan your week", "خطّط أسبوعك"),
                },
                {
                  to: "/guide/homework-routine",
                  label: pick("Homework routine", "روتين الواجب"),
                },
              ]}
            />

            <FooterColumn
              title={pick("Legal", "قانوني")}
              links={[
                { to: "/privacy", label: pick("Privacy policy", "سياسة الخصوصية") },
                { to: "/terms", label: pick("Terms of use", "شروط الاستخدام") },
                { to: "/privacy#ads", label: pick("Advertising & cookies", "الإعلانات وملفات الارتباط") },
                {
                  label: pick("Cookie settings", "إعدادات الكوكيز"),
                  onClick: openCookieSettings,
                },
              ]}
            />
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-border/50 pt-5 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <span>
              © {year} {schoolName}.{" "}
              {pick("All rights reserved.", "جميع الحقوق محفوظة.")}
            </span>
            <span>
              {pick(
                "Ads on public pages keep the platform free for schools.",
                "الإعلانات في الصفحات العامة تُبقي المنصة مجانية للمدارس.",
              )}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { to?: string; label: string; onClick?: () => void }[];
}) {
  return (
    <div>
      <p className="text-xs font-bold tracking-wide uppercase text-foreground/80">
        {title}
      </p>
      <ul className="mt-3 space-y-2">
        {links.map((link) => (
          <li key={(link.to ?? "action") + link.label}>
            {link.to ? (
              <Link
                to={link.to}
                className="text-xs text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ) : (
              <button
                type="button"
                onClick={link.onClick}
                className="text-start text-xs text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
