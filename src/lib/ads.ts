export const ADSENSE_CLIENT = "ca-pub-6948243189424271";
export const ADSENSE_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;

export const CONSENT_KEY = "lm-ad-consent";
export const CONSENT_CHANGE_EVENT = "lm-consent-change";
export const CONSENT_OPEN_EVENT = "lm-consent-open";

/** Anchor of the advertising section on /privacy (the banner's "Learn more"). */
export const ADS_SECTION_ID = "advertising-and-cookies";

export type AdChoice = "granted" | "denied";

/**
 * Pages with several hundred words of original text only (hatch guide, fishing
 * guides). The home page, catalogue and listings never load ads. An allowlist, so a new route never gets ads
 * by accident. Paths are locale-less (next-intl's usePathname strips /fr, /en).
 * Everything else — product pages, cart, checkout, orders, account, sign-in,
 * admin, forms, community submissions — never loads the ad script.
 */
const AD_ROUTES: RegExp[] = [
  /^\/hatches$/,
  /^\/hatches\/[^/]+$/,
  /^\/guides$/,
  /^\/guides\/[^/]+$/,
];

export function adsAllowedOn(pathname: string): boolean {
  const p = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  return AD_ROUTES.some((re) => re.test(p));
}

/**
 * Inline script for the root layout's <head>, run before the AdSense loader
 * (src/components/AdHead.tsx). Ads are non-personalised until the visitor
 * accepts, and no ad is requested outside AD_ROUTES (pauseAdRequests): the
 * loader is on every public page so the AdSense reviewer finds it, but ads
 * still only show on the long-text pages.
 */
export function adsConfigScript(): string {
  const routes = JSON.stringify(AD_ROUTES.map((re) => re.source));
  return `(function(){try{var q=window.adsbygoogle=window.adsbygoogle||[];var c=null;try{c=localStorage.getItem(${JSON.stringify(CONSENT_KEY)})}catch(e){}if(c!=="granted")q.requestNonPersonalizedAds=1;var p=location.pathname.replace(/^\\/(fr|en)(?=\\/|$)/,"")||"/";if(p.length>1)p=p.replace(/\\/$/,"");var ok=${routes}.some(function(r){return new RegExp(r).test(p)});if(!ok)q.pauseAdRequests=1}catch(e){}})();`;
}
