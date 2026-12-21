/**
 * Google AdMob bridge.
 *
 * AdMob is a native SDK: it cannot load inside a browser tab. The platform is a
 * web app that also runs inside a WebView shell (Android/iOS). The shell
 * injects one of the bridges below, and this module drives it — the web build
 * simply finds no bridge and does nothing (AdSense handles browser traffic).
 *
 * Native contract (both shapes are supported):
 *   window.BayyinaAdMob.showBanner(unitId)
 *   window.BayyinaAdMob.hideBanner()
 *   window.BayyinaAdMob.showInterstitial(unitId)
 * or, on iOS:
 *   window.webkit.messageHandlers.admob.postMessage({ action, unitId })
 *
 * The Android manifest still needs the AdMob app id:
 *   <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID"
 *              android:value="ca-app-pub-6637584758083478~5795751455" />
 */

export const ADMOB_IDS = {
  appId: "ca-app-pub-6637584758083478~5795751455",
  bannerUnitId: "ca-app-pub-6637584758083478/1698217631",
  interstitialUnitId: "ca-app-pub-6637584758083478/9193564274",
} as const;

type PostMessage = (payload: Record<string, unknown>) => void;

type NativeAdMob = {
  showBanner?: (unitId: string) => void;
  hideBanner?: () => void;
  showInterstitial?: (unitId: string) => void;
};

declare global {
  interface Window {
    BayyinaAdMob?: NativeAdMob;
    webkit?: {
      messageHandlers?: {
        admob?: { postMessage?: PostMessage };
      };
    };
  }
}

/** The host shell's bridge, or null in a normal browser. */
function bridge(): NativeAdMob | null {
  if (typeof window === "undefined") return null;
  const direct = window.BayyinaAdMob;
  if (direct && typeof direct === "object") return direct;
  const handler = window.webkit?.messageHandlers?.admob?.postMessage;
  if (typeof handler === "function") {
    return {
      showBanner: (unitId) => handler({ action: "showBanner", unitId }),
      hideBanner: () => handler({ action: "hideBanner" }),
      showInterstitial: (unitId) => handler({ action: "showInterstitial", unitId }),
    };
  }
  return null;
}

/** True only inside the packaged app, so web pages stay untouched. */
export function isAdMobAvailable(): boolean {
  return bridge() !== null;
}

export function showAdMobBanner(): void {
  try {
    bridge()?.showBanner?.(ADMOB_IDS.bannerUnitId);
  } catch {
    // A broken bridge must never break the page.
  }
}

export function hideAdMobBanner(): void {
  try {
    bridge()?.hideBanner?.();
  } catch {
    // Ignore.
  }
}

/** Mirrors the admin "ads" switch of platform settings. */
let adsAllowed = true;

export function setAdMobAllowed(value: boolean): void {
  adsAllowed = value;
}

const INTERSTITIAL_STAMP = "bayyina.admob.interstitial";

/**
 * Shows an interstitial at a natural break (never while a question screen or a
 * live assessment is open). Capped to one every few minutes per session, which
 * is what keeps the app inside Google's ad-placement policy.
 */
export function showAdMobInterstitial(options: { minGapMs?: number } = {}): boolean {
  if (!adsAllowed) return false;
  const native = bridge();
  if (!native?.showInterstitial) return false;
  const minGapMs = options.minGapMs ?? 3 * 60 * 1000;
  try {
    const last = Number(window.sessionStorage.getItem(INTERSTITIAL_STAMP) ?? "0");
    if (Number.isFinite(last) && Date.now() - last < minGapMs) return false;
    window.sessionStorage.setItem(INTERSTITIAL_STAMP, String(Date.now()));
  } catch {
    // Storage blocked: still show, the cap is best effort.
  }
  try {
    native.showInterstitial(ADMOB_IDS.interstitialUnitId);
    return true;
  } catch {
    return false;
  }
}
