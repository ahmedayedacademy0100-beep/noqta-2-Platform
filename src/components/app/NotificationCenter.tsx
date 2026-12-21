import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";
import { useMutation, useQuery } from "convex/react";
import {
  Bell,
  BellRing,
  CheckCheck,
  ExternalLink,
  Loader2,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";

/** Preference for desktop alerts; kept per browser, not on the account. */
const ALERTS_KEY = "nq.notification.alerts";
/** Ids already popped in this browser session, so a remount cannot repeat them. */
const announced = new Set<string>();

function alertsPreferred(): boolean {
  try {
    return window.localStorage.getItem(ALERTS_KEY) === "1";
  } catch {
    return false;
  }
}

type Row = {
  _id: Id<"notifications">;
  type: string;
  titleEn: string;
  titleAr: string;
  bodyEn?: string;
  bodyAr?: string;
  link?: string;
  readAt?: number;
  createdAt: number;
};

/**
 * The bell in the top bar. Clicking it opens the latest notifications instead
 * of leaving the screen, and every notification that arrives while the tab is
 * open pops up as a toast. Desktop alerts are opt-in and need the browser's
 * permission, so they are switched on explicitly (never behind the user's back).
 */
export function NotificationCenter() {
  const { t, pick, lang, formatDate } = useI18n();
  const navigate = useNavigate();
  const data = useQuery(api.notifications.list, { limit: 8 });
  const markAllRead = useMutation(api.notifications.markAllRead);
  const markRead = useMutation(api.notifications.markRead);
  const [open, setOpen] = useState(false);
  const [alertsOn, setAlertsOn] = useState(alertsPreferred);
  const [alertsBusy, setAlertsBusy] = useState(false);
  const seeded = useRef(false);

  const unread = data?.unread ?? 0;

  const typeLabel = (type: string) => {
    const key = `status.${type}`;
    const label = t(key);
    return label === key ? type : label;
  };

  // Live popups: Convex pushes the new row, and this effect turns each row we
  // have not seen yet into a toast (and a desktop alert when enabled).
  useEffect(() => {
    if (!data) return;
    const rows = data.rows as Row[];
    if (!seeded.current) {
      seeded.current = true;
      for (const row of rows) announced.add(row._id);
      return;
    }
    for (const row of rows) {
      if (announced.has(row._id)) continue;
      announced.add(row._id);
      if (row.readAt) continue;

      const title = pick(row.titleEn, row.titleAr);
      const body = pick(row.bodyEn ?? "", row.bodyAr ?? "");
      toast(title, {
        id: `nq-notification-${row._id}`,
        description: body || typeLabel(row.type),
        icon: <BellRing className="size-4" aria-hidden />,
        duration: 9000,
        action: row.link
          ? {
              label: t("notifications.popup.open"),
              onClick: () => navigate(row.link as string),
            }
          : undefined,
      });

      if (
        alertsOn &&
        typeof Notification !== "undefined" &&
        Notification.permission === "granted"
      ) {
        try {
          const alert = new Notification(title, {
            body: body || typeLabel(row.type),
            tag: `nq-notification-${row._id}`,
            dir: lang === "ar" ? "rtl" : "ltr",
          });
          alert.onclick = () => {
            window.focus();
            if (row.link) navigate(row.link);
            alert.close();
          };
        } catch {
          // A browser can refuse a notification even after granting permission;
          // the in-app toast above already told the user, so ignore it.
        }
      }
    }
  }, [data, alertsOn, lang, navigate, pick, t]);

  const toggleAlerts = async () => {
    if (alertsOn) {
      setAlertsOn(false);
      try {
        window.localStorage.setItem(ALERTS_KEY, "0");
      } catch {
        // Storage is optional; alerts stay off for this session only.
      }
      return;
    }
    if (typeof Notification === "undefined") {
      toast.error(t("notifications.popup.alerts_unsupported"));
      return;
    }
    let permission = Notification.permission;
    if (permission === "default") {
      setAlertsBusy(true);
      try {
        permission = await Notification.requestPermission();
      } catch {
        permission = "denied";
      } finally {
        setAlertsBusy(false);
      }
    }
    if (permission !== "granted") {
      toast.error(t("notifications.popup.alerts_blocked"));
      return;
    }
    setAlertsOn(true);
    try {
      window.localStorage.setItem(ALERTS_KEY, "1");
    } catch {
      // See above: the preference is remembered best-effort.
    }
    toast.success(t("notifications.popup.alerts_on_title"), {
      description: t("notifications.popup.alerts_hint"),
    });
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="relative"
          aria-label={t("nav.notifications")}
        >
          <Bell className="size-4" aria-hidden />
          {unread > 0 ? (
            <span className="nq-gradient absolute -end-1 -top-1 grid min-w-4 place-items-center rounded-full px-1 text-[10px] font-bold text-white ring-2 ring-background">
              {unread > 9 ? "9+" : unread}
            </span>
          ) : null}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[22rem] p-0 sm:w-[24rem]">
        <div className="flex items-center justify-between gap-2 border-b border-border/60 px-4 py-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              {t("notifications.title")}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {unread > 0
                ? t("notifications.unread", { count: unread })
                : t("notifications.empty")}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="gap-1.5 shrink-0 text-xs"
            disabled={unread === 0}
            onClick={() => void markAllRead({})}
          >
            <CheckCheck className="size-3.5" aria-hidden />
            {t("notifications.mark_all")}
          </Button>
        </div>

        {data === undefined ? (
          <div className="grid place-items-center px-4 py-8">
            <Loader2
              className="size-4 animate-spin text-muted-foreground"
              aria-hidden
            />
          </div>
        ) : data.rows.length === 0 ? (
          <div className="px-4 py-8 text-center">
            <BellRing
              className="mx-auto size-6 text-muted-foreground/60"
              aria-hidden
            />
            <p className="mt-2 text-sm text-muted-foreground">
              {t("notifications.empty")}
            </p>
          </div>
        ) : (
          <ul className="max-h-[22rem] divide-y divide-border/60 overflow-y-auto">
            {(data.rows as Row[]).map((row) => {
              const title = pick(row.titleEn, row.titleAr);
              const body = pick(row.bodyEn ?? "", row.bodyAr ?? "");
              const href = row.link ?? "/notifications";
              return (
                <li key={row._id}>
                  <Link
                    to={href}
                    onClick={() => {
                      setOpen(false);
                      if (!row.readAt)
                        void markRead({ notificationId: row._id });
                    }}
                    className="flex items-start gap-2.5 px-4 py-3 transition-colors hover:bg-secondary/60"
                  >
                    <span
                      className={cn(
                        "mt-1.5 size-2 shrink-0 rounded-full",
                        row.readAt ? "bg-border" : "bg-primary",
                      )}
                      aria-hidden
                    />
                    <span className="min-w-0 flex-1">
                      <span
                        className={cn(
                          "block truncate text-sm",
                          row.readAt ? "text-muted-foreground" : "font-semibold",
                        )}
                      >
                        {title}
                      </span>
                      {body ? (
                        <span className="mt-0.5 line-clamp-2 block text-xs text-muted-foreground">
                          {body}
                        </span>
                      ) : null}
                      <span className="mt-1 block text-[11px] text-muted-foreground">
                        {formatDate(row.createdAt, true)} ·{" "}
                        {typeLabel(row.type)}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        <div className="flex items-center justify-between gap-2 border-t border-border/60 px-2 py-2">
          <Button
            variant="ghost"
            size="sm"
            className="gap-1.5 text-xs"
            disabled={alertsBusy}
            aria-pressed={alertsOn}
            onClick={() => void toggleAlerts()}
          >
            {alertsBusy ? (
              <Loader2 className="size-3.5 animate-spin" aria-hidden />
            ) : alertsOn ? (
              <Volume2 className="size-3.5 text-primary" aria-hidden />
            ) : (
              <VolumeX className="size-3.5" aria-hidden />
            )}
            {alertsOn
              ? t("notifications.popup.alerts_on")
              : t("notifications.popup.alerts_off")}
          </Button>
          <Button variant="ghost" size="sm" className="gap-1.5 text-xs" asChild>
            <Link to="/notifications" onClick={() => setOpen(false)}>
              {t("notifications.popup.view_all")}
              <ExternalLink className="size-3.5" aria-hidden />
            </Link>
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
