// Sets <html data-motion="full|reduce"> before the app boots. See lib/motion.ts.
(function () {
  var d = document.documentElement, o = null;
  try { o = sessionStorage.getItem("motion"); } catch (e) {}
  var p = new URLSearchParams(location.search).get("motion");
  if (p === "full" || p === "reduce") { o = p; try { sessionStorage.setItem("motion", p); } catch (e) {} }
  d.dataset.motion = o === "full" || o === "reduce" ? o : matchMedia("(prefers-reduced-motion: reduce)").matches ? "reduce" : "full";
})();
