/**
 * Native AdMob banner for the packaged app.
 *
 * Renders nothing in a browser (AdSense handles web traffic); inside the app
 * shell it asks the native layer for the banner unit. It follows the same
 * admin switch as AdSense, so turning ads off in Settings silences both, and
 * super admins never see ads.
 */
import { api } from "@/convex/_generated/api";
import { useProfile } from "@/hooks/use-profile";
import {
  hideAdMobBanner,
  isAdMobAvailable,
  setAdMobAllowed,
  showAdMobBanner,
} from "@/lib/admob";
import { useQuery } from "convex/react";
import { useEffect } from "react";

export function AdMobBanner() {
  const { isAdmin } = useProfile();
  const status = useQuery(api.profiles.platformStatus);
  const adsEnabled = status?.settings?.adsEnabled ?? false;
  const active = adsEnabled && !isAdmin && isAdMobAvailable();

  useEffect(() => {
    setAdMobAllowed(active);
  }, [active]);

  useEffect(() => {
    if (!active) return;
    showAdMobBanner();
    return () => hideAdMobBanner();
  }, [active]);

  return null;
}
