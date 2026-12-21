// PostHog na poradnikach i generatorach (serwery w UE, bez cookies, bez nagrywania). Strona główna ma własny kod w index.html.
// Wysyłamy tylko wejścia i kliknięcia, nigdy treści wpisanych w formularz.
(function () {
  !function (t, e) { var p, r; e.__SV || (window.posthog = e, e._i = [], e.init = function (i, s, a) { function g(t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))) } } (p = t.createElement("script")).type = "text/javascript", p.crossOrigin = "anonymous", p.async = !0, p.src = s.api_host.replace(".i.posthog.com", "-assets.i.posthog.com") + "/static/array.js", (r = t.getElementsByTagName("script")[0]).parentNode.insertBefore(p, r); var u = e; void 0 !== a ? u = e[a] = [] : a = "posthog", g(u, "capture"), e._i.push([i, s, a]) }, e.__SV = 1) }(document, window.posthog || []);
  posthog.init("phc_CngKD7nBHZqjDaJZBfknjSXim6qkmxdenogwFQDVc6jW", {
    api_host: "https://eu.i.posthog.com",
    persistence: "memory",            // nic nie zapisujemy w przeglądarce, więc bez banera zgody
    person_profiles: "identified_only",
    autocapture: false,
    capture_pageview: true,
    capture_pageleave: true,
    disable_session_recording: true,
    disable_surveys: true,
    advanced_disable_feature_flags: true,
    // generatory wpisują nazwę salonu do tytułu strony, więc tytułu nie wysyłamy
    before_send: function (e) { if (e && e.properties) delete e.properties.title; return e; }
  });
  document.addEventListener("click", function (e) {
    var el = e.target.closest && e.target.closest("a[href], button");
    if (!el) return;
    var h = el.getAttribute("href") || "";
    if (/#zapisy$/.test(h)) posthog.capture("klik_zapis", { miejsce: "podstrona" });
    else if (/#sprawdz$/.test(h)) posthog.capture("klik_test");
    else if (h.indexOf("mailto:") === 0) posthog.capture("klik_kontakt", { miejsce: "podstrona" });
    else if (el.id === "g-druk") posthog.capture("klik_druk");
  });
  var gen = document.getElementById("gen");
  if (gen) gen.addEventListener("submit", function () { posthog.capture("klik_pokaz_dokument"); });
})();
