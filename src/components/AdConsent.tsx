"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import {
  ADS_SECTION_ID,
  CONSENT_CHANGE_EVENT,
  CONSENT_KEY,
  CONSENT_OPEN_EVENT,
  adsAllowedOn,
  type AdChoice,
} from "@/lib/ads";

type AdsWindow = Window & { adsbygoogle?: unknown[] & { pauseAdRequests?: number } };

// The loader is already in <head> (AdHead), set up by adsConfigScript for the
// choice and route of the first page load. Auto ads cannot be re-set on the
// fly, so a change between personalised and non-personalised reloads the page,
// as does moving from an ad route onto a no-ads route.
let firstLoad: { personalised: boolean; allowed: boolean } | null = null;

function readChoice(): AdChoice | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function subscribe(cb: () => void) {
  window.addEventListener(CONSENT_CHANGE_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(CONSENT_CHANGE_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function subscribeNever() {
  return () => {};
}

function saveChoice(choice: AdChoice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // Storage blocked: the choice lasts until the tab closes, nothing loads.
  }
  window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
}

/** Footer link: reopens the banner so the choice can be changed. */
export function AdConsentLink({ className }: { className?: string }) {
  const t = useTranslations("Consent");
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}
    >
      {t("manage")}
    </button>
  );
}

export function AdConsent() {
  const t = useTranslations("Consent");
  const pathname = usePathname();
  const hydrated = useSyncExternalStore(subscribeNever, () => true, () => false);
  const choice = useSyncExternalStore(subscribe, readChoice, () => null);
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const open = () => setReopened(true);
    window.addEventListener(CONSENT_OPEN_EVENT, open);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, open);
  }, []);

  const allowed = adsAllowedOn(pathname);

  useEffect(() => {
    const personalised = choice === "granted";
    if (!firstLoad) {
      firstLoad = { personalised, allowed };
      return;
    }
    if (firstLoad.personalised !== personalised || (firstLoad.allowed && !allowed)) {
      window.location.reload();
      return;
    }
    if (!firstLoad.allowed && allowed) {
      // Arrived on an ad route by client navigation: let ads be requested.
      const w = window as AdsWindow;
      if (w.adsbygoogle) w.adsbygoogle.pauseAdRequests = 0;
      firstLoad.allowed = true;
    }
  }, [choice, allowed]);

  // Pre-choice banner only where ads can load, so it never covers cart/checkout/
  // product pages; the footer link reopens it anywhere.
  if (!hydrated || !(reopened || (!choice && allowed))) return null;

  function decide(c: AdChoice) {
    setReopened(false);
    saveChoice(c);
  }

  return (
    <div
      role="dialog"
      aria-label={t("title")}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-forest/20 bg-cream px-4 py-4 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] sm:px-6"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
        <div className="flex-1 text-sm text-ink/80">
          <p className="font-display font-semibold text-forest">{t("title")}</p>
          <p className="mt-1">
            {t("body")}{" "}
            <Link href={`/privacy#${ADS_SECTION_ID}`} className="font-medium text-rust underline underline-offset-2">
              {t("learnMore")}
            </Link>
          </p>
          {choice && (
            <p className="mt-1 text-xs text-ink/60">
              {t("current", { choice: t(choice === "granted" ? "accepted" : "declined") })}
            </p>
          )}
        </div>
        <div className="flex gap-3">
          {(["denied", "granted"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => decide(c)}
              className="flex-1 rounded-full border border-forest bg-forest px-6 py-2 text-sm font-semibold text-cream transition hover:bg-forest/90 sm:flex-none"
            >
              {t(c === "granted" ? "accept" : "decline")}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
