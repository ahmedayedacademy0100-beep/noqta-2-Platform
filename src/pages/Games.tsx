import { AdSlot } from "@/components/app/AdSlot";
import { SiteShell } from "@/components/landing/SiteShell";
import { MemoryGame, SprintGame } from "@/components/landing/MiniGames";
import { DailyChallengeGame } from "@/components/student/DailyChallengeGame";
import { SituationsGame } from "@/components/student/SituationsGame";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { usePageMeta } from "@/lib/page-meta";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  Brain,
  CalendarCheck,
  Gauge,
  Languages,
  Play,
  Sparkles,
  Timer,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

type GameId = "situations" | "daily" | "memory" | "sprint";

const SITE = "https://www.qatret-zahra.shop";

/**
 * Free public learning games. Every game runs completely in the browser: no
 * account, no sign-in and no age limit. Ad units sit after the games and after
 * the page content, never inside a game that is being played.
 */
export default function Games() {
  const { pick, lang } = useI18n();
  const [active, setActive] = useState<GameId | null>(null);

  usePageMeta(
    pick(
      "Free learning games for every age | Bayyina Academy",
      "ألعاب تعليمية مجانية لكل الأعمار | أكاديمية بيّنة",
    ),
    pick(
      "Play free bilingual learning games in your browser: real-life English situations, a daily challenge, a memory game and a 45-second speed quiz. No account needed and open to all ages.",
      "العب ألعابًا تعليمية مجانية ثنائية اللغة في متصفحك: مواقف إنجليزية من الحياة اليومية، وتحدٍّ يومي، ولعبة ذاكرة، واختبار سرعة في ٤٥ ثانية. بدون حساب ومتاحة لكل الأعمار.",
    ),
  );

  const games: {
    id: GameId;
    title: string;
    body: string;
    icon: typeof Brain;
    gradient: string;
    category: string;
    meta: string;
  }[] = [
    {
      id: "situations",
      title: pick("Real-life situations", "مواقف من الحياة"),
      body: pick(
        "Pick a situation — at a restaurant, the airport, a clinic or a shop — hear each English phrase, then answer a short meaning quiz built from the same phrases.",
        "اختر موقفًا — في مطعم أو مطار أو عيادة أو متجر — واستمع إلى كل جملة إنجليزية، ثم أجب عن اختبار معانٍ قصير مبني على الجمل نفسها.",
      ),
      icon: Languages,
      gradient: "from-nq-blue via-[#4C7DFF] to-nq-violet",
      category: pick("Language", "اللغة"),
      meta: pick("6 situations · 24 phrases", "٦ مواقف · ٢٤ جملة"),
    },
    {
      id: "daily",
      title: pick("Daily challenge", "تحدّي اليوم"),
      body: pick(
        "Five quick questions that change every day for everyone. Come back tomorrow for a new set and keep your streak of practice.",
        "خمسة أسئلة سريعة تتغير كل يوم للجميع. عُد غدًا لمجموعة جديدة وحافظ على عادة التدريب.",
      ),
      icon: CalendarCheck,
      gradient: "from-nq-yellow via-[#F7A928] to-nq-coral",
      category: pick("Daily", "يومي"),
      meta: pick("5 questions · new set daily", "٥ أسئلة · تتغير كل يوم"),
    },
    {
      id: "memory",
      title: pick("Memory match", "لعبة الذاكرة"),
      body: pick(
        "Flip the cards and match each Arabic word with its English partner. A calm way to grow vocabulary in a few minutes.",
        "اقلب البطاقات وطابق كل كلمة عربية مع مقابلها الإنجليزي. طريقة هادئة لتوسيع المفردات في دقائق.",
      ),
      icon: Brain,
      gradient: "from-nq-violet via-[#5B63F0] to-nq-blue",
      category: pick("Memory", "الذاكرة"),
      meta: pick("6 pairs · 12 cards", "٦ أزواج · ١٢ بطاقة"),
    },
    {
      id: "sprint",
      title: pick("Speed sprint", "سباق السرعة"),
      body: pick(
        "45 seconds, mixed questions in Arabic and English. Answer as many as you can before the timer runs out.",
        "٤٥ ثانية وأسئلة متنوعة بالعربية والإنجليزية. أجب عن أكبر عدد قبل انتهاء الوقت.",
      ),
      icon: Zap,
      gradient: "from-nq-turquoise via-nq-blue to-nq-violet",
      category: pick("Speed", "السرعة"),
      meta: pick("45 seconds · mixed subjects", "٤٥ ثانية · مواد متنوعة"),
    },
  ];

  const activeGame = games.find((game) => game.id === active) ?? null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: pick(
      "Free learning games | Bayyina Academy",
      "ألعاب تعليمية مجانية | أكاديمية بيّنة",
    ),
    description: pick(
      "Free browser learning games for all ages: English situations, daily challenge, memory match and speed sprint.",
      "ألعاب تعليمية مجانية في المتصفح لكل الأعمار: مواقف إنجليزية، وتحدٍّ يومي، ولعبة ذاكرة، وسباق سرعة.",
    ),
    url: `${SITE}/games`,
    inLanguage: lang === "ar" ? "ar" : "en",
    isAccessibleForFree: true,
    hasPart: games.map((game) => ({
      "@type": "Game",
      name: game.title,
      description: game.body,
      url: `${SITE}/games#${game.id}`,
      isAccessibleForFree: true,
    })),
  };

  const reasons = [
    {
      title: pick("No account, no sign-in", "بلا حساب وبلا تسجيل دخول"),
      body: pick(
        "Every game runs in your browser right away. Nothing is saved to the school portal, and your best sprint score stays on your device only.",
        "كل لعبة تعمل في متصفحك فورًا. لا يُحفظ شيء في بوابة المدرسة، وتبقى أفضل نتيجة في سباق السرعة على جهازك وحده.",
      ),
    },
    {
      title: pick("For every age", "لكل الأعمار"),
      body: pick(
        "Learners, parents, teachers and anyone practising Arabic or English can play. The phrases are chosen to be useful in daily life.",
        "يستطيع المتعلمون وأولياء الأمور والمعلمون وكل من يتدرب على العربية أو الإنجليزية اللعب. والجمل مختارة لتكون مفيدة في الحياة اليومية.",
      ),
    },
    {
      title: pick("Five minutes that add up", "خمس دقائق تُحتسب"),
      body: pick(
        "Short games are easy to repeat. A daily challenge and a quick memory round are a light way to keep vocabulary fresh between study sessions.",
        "الألعاب القصيرة يسهل تكرارها. تحدّي يومي وجولة سريعة في لعبة الذاكرة طريقة خفيفة لإبقاء المفردات حيّة بين جلسات الدراسة.",
      ),
    },
  ];

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="nq-hero nq-dots relative overflow-hidden text-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:py-20 xl:max-w-7xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-wide uppercase backdrop-blur">
            <Sparkles className="size-3" aria-hidden />
            {pick("Free learning games", "ألعاب تعليمية مجانية")}
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
            {pick("Learn through play — free for everyone", "تعلّم باللعب — مجانًا للجميع")}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
            {pick(
              "Four short games in Arabic and English that run in your browser: real-life situations, a daily challenge, a memory match and a 45-second speed sprint. No account, no sign-in, no age limit.",
              "أربع ألعاب قصيرة بالعربية والإنجليزية تعمل في متصفحك: مواقف من الحياة اليومية، وتحدٍّ يومي، ولعبة ذاكرة، وسباق سرعة في ٤٥ ثانية. بلا حساب ولا تسجيل دخول ولا حد للعمر.",
            )}
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 xl:max-w-7xl">
        <div className="grid gap-4 sm:grid-cols-2">
          {games.map((game) => (
            <article
              key={game.id}
              id={game.id}
              className="nq-card flex scroll-mt-28 flex-col overflow-hidden p-0"
            >
              <div
                className={cn(
                  "nq-sparkle-field relative grid h-32 place-items-center bg-gradient-to-br",
                  game.gradient,
                )}
              >
                <span className="relative grid size-16 place-items-center rounded-2xl border border-white/30 bg-white/15 text-white shadow-[0_20px_40px_-20px_rgb(0_0_0/0.7)] backdrop-blur-sm">
                  <game.icon className="size-8" aria-hidden />
                </span>
                <span className="absolute end-3 top-3 rounded-full border border-white/25 bg-white/15 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur">
                  {game.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <div>
                  <h2 className="text-base font-black">{game.title}</h2>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{game.body}</p>
                </div>
                <p className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                  <Timer className="size-3" aria-hidden />
                  {game.meta}
                </p>
                <Button
                  className="mt-auto w-full justify-between gap-2"
                  aria-expanded={active === game.id}
                  onClick={() => setActive(active === game.id ? null : game.id)}
                >
                  {active === game.id
                    ? pick("Close the game", "إغلاق اللعبة")
                    : pick("Play now", "العب الآن")}
                  {active === game.id ? (
                    <X className="size-4" aria-hidden />
                  ) : (
                    <Play className="size-4" aria-hidden />
                  )}
                </Button>
              </div>
            </article>
          ))}
        </div>

        {activeGame ? (
          <section
            id="play"
            className="nq-card mt-6 scroll-mt-28 p-5 sm:p-6"
            aria-live="polite"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold tracking-wide text-primary uppercase">
                  {activeGame.category}
                </p>
                <h2 className="text-lg font-black">{activeGame.title}</h2>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5"
                onClick={() => setActive(null)}
              >
                <X className="size-3.5" aria-hidden />
                {pick("Close", "إغلاق")}
              </Button>
            </div>
            {active === "situations" ? <SituationsGame /> : null}
            {active === "daily" ? <DailyChallengeGame /> : null}
            {active === "memory" ? <MemoryGame /> : null}
            {active === "sprint" ? <SprintGame /> : null}
          </section>
        ) : (
          <p className="mt-6 text-center text-xs text-muted-foreground">
            {pick(
              "Choose a game above and it opens right here on this page.",
              "اختر لعبة بالأعلى وستفتح هنا في هذه الصفحة مباشرة.",
            )}
          </p>
        )}

        <AdSlot className="mx-auto mt-10 w-full max-w-3xl" />

        <section className="mt-12">
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
            {pick("Why learning games work", "لماذا تفيد الألعاب التعليمية")}
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {reasons.map((reason) => (
              <div key={reason.title} className="nq-card p-5">
                <Gauge className="size-4 text-primary" aria-hidden />
                <h3 className="mt-2 text-sm font-extrabold">{reason.title}</h3>
                <p className="mt-1.5 text-sm leading-7 text-muted-foreground">{reason.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm leading-7 text-muted-foreground">
            {pick(
              "Looking for a longer challenge? Try one of the free practice tests with instant marking and model answers.",
              "تبحث عن تحدٍّ أطول؟ جرّب أحد الاختبارات التدريبية المجانية بتصحيح فوري وإجابات نموذجية.",
            )}
          </p>
          <Link
            to="/practice"
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
          >
            {pick("Browse the free practice tests", "تصفّح الاختبارات التدريبية المجانية")}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
          </Link>
        </section>

        <AdSlot unit="multiplex" className="mx-auto mt-12 w-full max-w-3xl" />
      </div>
    </SiteShell>
  );
}
