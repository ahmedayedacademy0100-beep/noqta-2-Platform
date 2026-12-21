/**
 * Google AdSense / Funding Choices consent helpers.
 *
 * The consent message itself is configured in the AdSense dashboard
 * (Privacy & messaging → GDPR). When it is active, Google exposes
 * `window.googlefc`; this helper reopens the visitor's choices. If no consent
 * message is active yet, the visitor is sent to the advertising section of the
 * privacy policy instead.
 */
type GoogleFc = {
  showRevocationMessage?: () => void;
};

declare global {
  interface Window {
    googlefc?: GoogleFc;
  }
}

export function hasGoogleConsent(): boolean {
  return (
    typeof window !== "undefined" &&
    window.googlefc !== undefined &&
    typeof window.googlefc.showRevocationMessage === "function"
  );
}

export function openCookieSettings(): void {
  if (typeof window === "undefined") return;
  if (hasGoogleConsent()) {
    try {
      window.googlefc?.showRevocationMessage?.();
      return;
    } catch {
      // Fall through to the privacy page below.
    }
  }
  window.location.assign("/privacy#ads");
}
