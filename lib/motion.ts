/**
 * Motion preference. public/motion-init.js (loaded before hydration from the root layout) sets
 * <html data-motion="full|reduce">: it follows the OS "reduce motion" setting unless the visitor
 * opted in (MotionToggle, or ?motion=full / ?motion=reduce in the URL, kept for the browser session).
 * CSS reads the attribute; scripts read it through isReduced().
 */
export const MOTION_KEY = "motion";

export const isReduced = () => {
  if (typeof document === "undefined") return false;
  const mode = document.documentElement.dataset.motion;
  return mode ? mode === "reduce" : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};
