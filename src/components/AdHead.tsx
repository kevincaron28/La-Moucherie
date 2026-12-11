import { ADSENSE_SRC } from "@/lib/ads";

/**
 * The AdSense loader as a plain tag in the server HTML. React hoists an async
 * <script src> into <head>, so Google's reviewer finds the code without
 * clicking the consent banner (a choice made 11 Dec 2026, after the code that
 * only loaded on a click looked like "no ad code"). The settings it reads
 * (non-personalised until Accept, paused on no-ads routes) are set first by
 * the inline script in the root layout (adsConfigScript in src/lib/ads.ts).
 *
 * Render it on public content pages only, never on cart, checkout, payment,
 * order, account, sign-in or admin pages.
 */
export function AdHead() {
  return <script async src={ADSENSE_SRC} crossOrigin="anonymous" />;
}
