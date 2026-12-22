// Okno pomocy z maskotką z rolek: gotowe pytania i odpowiedzi. Bez AI, bez cookies, bez pola do pisania.
// Treść ma się zgadzać z index.html (ceny, sprawozdanie za 2026, brak daty startu) – zmieniasz tam, popraw i tutaj.
(function () {
  var G = document.getElementById("zapisy") ? "" : "./?utm_source=pomoc"; // na podstronach kotwice prowadzą na stronę główną, ze źródłem jak inne linki do zapisów

  var PYTANIA = {
    musi: {
      p: "Czy mój salon musi być w BDO?",
      o: ["Prawdopodobnie tak, jeśli po zabiegach zostają igły, ostrza albo materiały z krwią. To odpady medyczne.",
        "Bez nich salon fryzjerski lub kosmetyczny zwykle jest zwolniony z wpisu. Wyjątek to opakowania z resztkami niebezpiecznej chemii.",
        "To wskazówka, nie porada prawna."],
      link: [G + "#sprawdz", "Sprawdź swój salon w 30 sekund"],
      dalej: ["sprawozdanie", "ile"]
    },
    ile: {
      p: "Ile to kosztuje?",
      o: ["Dziś nic, bo aplikacja jest w testach i jeszcze jej nie sprzedajemy.",
        "Plan po starcie to 39 zł miesięcznie, a dla pierwszych 50 salonów z listy 29 zł na stałe. Pierwszy miesiąc gratis, bez karty i bez umowy na rok."],
      link: [G + "#cena-t", "Zobacz cały cennik"],
      dalej: ["start", "zapis"]
    },
    start: {
      p: "Kiedy startuje aplikacja?",
      o: ["Daty jeszcze nie podajemy, aplikacja jest w testach.",
        "Salony z listy startowej dostaną e-mail przed startem, razem z ostatecznymi warunkami."],
      dalej: ["zapis", "ile"]
    },
    sprawozdanie: {
      p: "Czy zrobicie za mnie sprawozdanie?",
      o: ["Za 2026 rok nie. Złożysz je samodzielnie w BDO do 15 marca 2027, z naszym darmowym poradnikiem.",
        "Aplikacja ma je przygotowywać od sprawozdania za 2027 rok. Tę część jeszcze testujemy."],
      link: ["./sprawozdanie-bdo-krok-po-kroku.html", "Otwórz poradnik krok po kroku"],
      dalej: ["musi", "start"]
    },
    klucz: {
      p: "Skąd wziąć klucz API?",
      o: ["Tworzysz go na swoim koncie w BDO, w menu „API”. To kilka minut, a hasła do BDO nikomu nie podajesz.",
        "Dziś go nie potrzebujesz, przyda się po starcie. Nie wysyłaj klucza mailem ani na komunikatorze, także nam."],
      link: ["./klucz-api.html", "Zobacz instrukcję ze zrzutami"],
      dalej: ["dane", "start"]
    },
    dane: {
      p: "Czy moje dane są bezpieczne?",
      o: ["Nie podajesz nam loginu ani hasła do BDO. Po starcie aplikacja połączy się Twoim kluczem API. Przechowujemy go zaszyfrowany, a Ty w każdej chwili możesz go usunąć w BDO.",
        "Przy zapisie na listę podajesz imię, e-mail, rodzaj salonu i to, czy masz wpis do BDO. Zapisujemy też, skąd trafiasz na stronę, i wynik testu, jeśli go zrobisz. Adresu nie przekazujemy innym firmom."],
      link: [G + "#dane", "Kto przetwarza Twoje dane"],
      dalej: ["klucz", "czlowiek"]
    },
    zapis: {
      p: "Jak się zapisać?",
      o: ["Kliknij „Zapisz salon” na dole tego okna i wypełnij krótki formularz: imię, e-mail, rodzaj salonu i czy masz wpis do BDO.",
        "Zapis jest bezpłatny i do niczego nie zobowiązuje. Napiszemy przed startem, bez newslettera."],
      dalej: ["ile", "dane"]
    },
    czlowiek: {
      p: "Chcę napisać do człowieka",
      o: ["Napisz do Marcina, który tworzy Salonowe BDO. Odpisuje osobiście."],
      link: ["mailto:kontakt@salonowebdo.pl", "kontakt@salonowebdo.pl"],
      dalej: ["musi", "ile"]
    }
  };

  // rysunek jak w rolkach, oczy trochę większe, żeby źrenice miały miejsce na ruch za kursorem
  var MASKOTKA = '<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="#c8285e"/><circle cx="70" cy="62" r="34" fill="#fff" fill-opacity=".12"/>' +
    '<g class="oczy"><ellipse cx="70" cy="74" rx="17" ry="21" fill="#fff"/><ellipse cx="126" cy="74" rx="17" ry="21" fill="#fff"/>' +
    '<g class="zrenice"><circle cx="70" cy="74" r="8" fill="#1d2b2c"/><circle cx="126" cy="74" r="8" fill="#1d2b2c"/></g></g>' +
    '<path d="M58 118 L88 146 L144 104" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var CSS = `
    :host { position: fixed; right: 16px; bottom: 22px; z-index: 20; font-size: 16px; line-height: 1.5; color: var(--ink); }
    * { box-sizing: border-box; }
    button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; text-align: left; -webkit-tap-highlight-color: transparent; }
    :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; border-radius: 4px; }
    svg { display: block; width: 100%; height: 100%; }
    .oczy { transform-box: view-box; transform-origin: 100px 80px; }

    .kulka { position: relative; display: block; width: 60px; height: 60px; border-radius: 50%; box-shadow: 0 12px 22px -8px rgba(29, 43, 44, .6); }
    .kulka:focus-visible { outline-color: var(--ink); outline-offset: 3px; border-radius: 50%; box-shadow: 0 0 0 3px #fff; }
    .kulka span { position: absolute; left: 50%; bottom: -10px; translate: -50% 0; padding: 0 9px; border-radius: 999px; background: #fff; font-size: 12px; font-weight: 700; line-height: 19px; box-shadow: 0 2px 6px rgba(29, 43, 44, .25); }
    :host(.otwarte) .kulka { visibility: hidden; opacity: 0; }

    .okno { position: fixed; right: 16px; bottom: 16px; width: min(372px, calc(100vw - 32px)); max-height: min(690px, calc(100vh - 110px)); max-height: min(690px, calc(100dvh - 56px));
      display: flex; flex-direction: column; background: #fff; border: 1px solid var(--line); border-radius: 22px; box-shadow: 0 34px 70px -28px rgba(29, 43, 44, .55), 0 6px 18px -8px rgba(29, 43, 44, .25);
      transform-origin: calc(100% - 30px) calc(100% - 30px); visibility: hidden; opacity: 0; }
    .okno:focus { outline: none; }
    :host(.otwarte) .okno { visibility: visible; opacity: 1; transform: none; }
    .glowa { position: relative; padding: 14px 46px 14px 98px; }
    .glowa svg { position: absolute; left: 18px; top: -28px; width: 68px; height: 68px; filter: drop-shadow(0 8px 8px rgba(29, 43, 44, .28)); }
    h2 { margin: 0; font-size: 20px; line-height: 1.2; font-weight: 800; letter-spacing: -.02em; }
    .glowa p { margin: 4px 0 0; font-size: 14px; line-height: 1.4; color: var(--ink-soft); }
    .zamknij { position: absolute; right: 6px; top: 6px; width: 44px; height: 44px; display: grid; place-items: center; }
    .zamknij i { width: 16px; height: 2.5px; border-radius: 2px; background: currentColor; grid-area: 1 / 1; rotate: 45deg; }
    .zamknij i + i { rotate: -45deg; }

    .srodek { position: relative; flex: 1; overflow-y: auto; overscroll-behavior: contain; padding: 0 20px 6px; }
    ul { list-style: none; margin: 0; padding: 0; }
    li { border-top: 1px solid var(--line); }
    li button { display: block; width: 100%; min-height: 46px; padding: 10px 0; font-weight: 600; }
    li button:focus-visible { outline-offset: -3px; }
    .wszystkie { color: var(--ink-soft); font-weight: 500; }
    .pyt { width: fit-content; max-width: 92%; margin: 14px 0 12px auto; text-wrap: balance; padding: 8px 14px; border-radius: 16px 16px 4px 16px; background: var(--ink); color: #fff; font-weight: 600; }
    .odp { margin: 0 0 16px; outline: none; }
    .odp p { margin: 0 0 8px; text-wrap: pretty; }
    .odp a { display: inline-block; padding: 6px 0; font-weight: 700; color: var(--ink); text-decoration-thickness: 1.5px; text-underline-offset: 3px; }

    .stopka { padding: 12px 20px 16px; border-top: 1px solid var(--line); }
    .zapis { display: flex; align-items: center; justify-content: center; min-height: 48px; border-radius: 999px; background: var(--accent); color: #fff; font-weight: 700; text-decoration: none; }
    .zapis:focus-visible { border-radius: 999px; }
    @media (hover: hover) {
      li button:hover, .odp a:hover, .zamknij:hover { color: var(--accent); }
      .zapis:hover { background: #b01f50; }
    }

    /* wąski ekran: maskotka schodzi z drogi, gdy pod nią jest formularz albo ważny przycisk */
    @media (max-width: 1279px) { :host(.ustap) .kulka:not(:focus-visible) { visibility: hidden; opacity: 0; } }
    @media print { :host { display: none; } }

    @media (prefers-reduced-motion: no-preference) {
      .kulka { transition: transform 160ms cubic-bezier(.23, 1, .32, 1), opacity 160ms, visibility 0s; }
      .kulka:active, .zapis:active { transform: scale(.95); }
      :host(.otwarte) .kulka, :host(.ustap) .kulka:not(:focus-visible) { transform: scale(.8); }
      :host(.ustap) .kulka:not(:focus-visible) { transition-delay: 0s, 0s, 160ms; }
      .okno { transform: scale(.9) translateY(10px); transition: transform 220ms cubic-bezier(.23, 1, .32, 1), opacity 160ms, visibility 0s 220ms; }
      :host(.otwarte) .okno { transition-delay: 0s; } /* widoczne od pierwszej klatki, inaczej fokus nie wejdzie */
      .zapis { transition: transform 120ms cubic-bezier(.23, 1, .32, 1); }
      .zrenice, .oczy { transition: transform 70ms ease-out, translate 70ms ease-out; }
      .srodek { scroll-behavior: smooth; }
      .pyt, .odp { animation: wejdz 220ms cubic-bezier(.23, 1, .32, 1) both; }
      .odp { animation-delay: 60ms; }
    }
    @keyframes wejdz { from { opacity: 0; transform: translateY(8px); } }
  `;

  // shadow DOM: style podstron (każda ma trochę inne przyciski i listy) nie psują okna
  var host = document.createElement("aside");
  host.setAttribute("aria-label", "Pomoc");
  var cien = host.attachShadow({ mode: "open" });
  cien.innerHTML = "<style>" + CSS + "</style>" +
    '<button class="kulka" type="button" aria-label="Pomoc, gotowe odpowiedzi" aria-haspopup="dialog" aria-expanded="false">' + MASKOTKA + '<span aria-hidden="true">Pomoc</span></button>' +
    '<div class="okno" role="dialog" aria-labelledby="t" aria-describedby="d" tabindex="-1">' +
    '<div class="glowa">' + MASKOTKA + '<h2 id="t">W czym pomóc?</h2><p id="d">Kliknij pytanie, a pokażę gotową odpowiedź. To nie AI ani rozmowa na żywo.</p>' +
    '<button class="zamknij" type="button" aria-label="Zamknij pomoc"><i></i><i></i></button></div>' +
    '<div class="srodek"></div>' +
    '<div class="stopka"><a class="zapis" href="' + G + '#zapisy">Zapisz salon</a></div></div>';

  var kulka = cien.querySelector(".kulka"), okno = cien.querySelector(".okno"), srodek = cien.querySelector(".srodek"), buzia = cien.querySelector(".glowa svg");
  var ul = document.createElement("ul");
  srodek.append(ul);
  lista(Object.keys(PYTANIA));

  function zmierz(nazwa, dane) { if (window.posthog) posthog.capture(nazwa, dane); }
  var spokojnie = matchMedia("(prefers-reduced-motion: reduce)");
  function mrugnij() {
    if (spokojnie.matches) return;
    buzia.querySelector(".oczy").animate({ transform: ["none", "scaleY(.12)", "none"] }, { duration: 200, delay: 180 });
  }
  function spojrz(svg, cx, cy) { // źrenice i lekko całe oczy w stronę punktu, tym mocniej, im jest dalej
    var m = svg.getBoundingClientRect(), x = cx - m.left - m.width / 2, y = cy - m.top - m.height * .37, n = Math.hypot(x, y) + 90;
    svg.querySelector(".zrenice").style.transform = "translate(" + x / n * 10 + "px," + y / n * 14 + "px)";
    svg.querySelector(".oczy").style.translate = x / n * 12 + "px " + y / n * (y < 0 ? 12 : 2) + "px"; // w dół mniej, bo tam jest uśmiech
  }
  function patrz(el) {
    var r = el.getBoundingClientRect();
    spojrz(buzia, r.left + r.width / 2, r.top + r.height / 2);
  }
  function lista(ids) {
    ul.innerHTML = ids.map(function (id) { return '<li><button type="button" data-id="' + id + '">' + PYTANIA[id].p + "</button></li>"; }).join("");
    if (ids.length < Object.keys(PYTANIA).length) ul.insertAdjacentHTML("beforeend", '<li><button type="button" class="wszystkie">Wszystkie pytania</button></li>');
    srodek.append(ul);
  }
  function odpowiedz(id) {
    var q = PYTANIA[id], pyt = document.createElement("p"), odp = document.createElement("div");
    pyt.className = "pyt";
    pyt.textContent = q.p;
    odp.className = "odp";
    odp.tabIndex = -1;
    odp.innerHTML = "<p>" + q.o.join("</p><p>").replace(/e-mail/g, "<nobr>$&</nobr>") + "</p>" + (q.link ? '<a href="' + q.link[0] + '">' + q.link[1] + "</a>" : "");
    srodek.append(pyt, odp);
    lista(q.dalej);
    odp.focus({ preventScroll: true }); // czytnik ekranu czyta odpowiedź, a Tab idzie dalej od niej
    srodek.scrollTop = pyt.offsetTop - 8;
    patrz(odp);
    mrugnij();
    zmierz("pomoc_pytanie", { pytanie: q.p });
  }
  function rozwin(hash) { // <details> nie otwiera się samo od kotwicy
    var el = document.getElementById(hash.slice(1));
    if (el && "open" in el) el.open = true;
  }
  function otworz() {
    host.classList.add("otwarte");
    kulka.setAttribute("aria-expanded", "true");
    okno.focus({ preventScroll: true });
    mrugnij();
  }
  function zamknij(fokus) {
    host.classList.remove("otwarte");
    kulka.setAttribute("aria-expanded", "false");
    if (fokus) kulka.focus({ preventScroll: true });
  }

  kulka.addEventListener("click", otworz);
  cien.querySelector(".zamknij").addEventListener("click", function () { zamknij(true); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && host.classList.contains("otwarte")) zamknij(document.activeElement === host);
  });
  srodek.addEventListener("focusin", function (e) { var b = e.target.closest("li button"); if (b) patrz(b); });
  document.addEventListener("pointermove", function (e) { // oczy za kursorem; na dotyku kursora nie ma
    if (e.pointerType === "mouse" && !spokojnie.matches) spojrz(host.classList.contains("otwarte") ? buzia : kulka.firstChild, e.clientX, e.clientY);
  }, { passive: true });
  okno.addEventListener("click", function (e) {
    var b = e.target.closest("li button"), a = e.target.closest("a");
    if (b && b.dataset.id) odpowiedz(b.dataset.id);
    else if (b) { lista(Object.keys(PYTANIA)); ul.querySelector("button").focus({ preventScroll: true }); srodek.scrollTop = ul.offsetTop - 8; }
    if (!a) return;
    // kliknięcia w shadow DOM nie docierają do pomiaru na stronie, więc te same zdarzenia wysyłamy stąd
    if (a.hash === "#zapisy") zmierz("klik_zapis", { miejsce: "pomoc" });
    else if (a.protocol === "mailto:") zmierz("klik_kontakt", { miejsce: "pomoc" });
    if (a.hash) { rozwin(a.hash); zamknij(); }
  });

  var pod = new Set();
  var io = new IntersectionObserver(function (wpisy) {
    wpisy.forEach(function (w) { if (w.isIntersecting) pod.add(w.target); else pod.delete(w.target); });
    host.classList.toggle("ustap", pod.size > 0);
    if (pod.size && matchMedia("(max-width: 1279px)").matches) zamknij();
  }, { rootMargin: "-88% 0px 0px 0px" });
  document.querySelectorAll("form, button, a.btn, a.cta").forEach(function (el) { io.observe(el); });

  document.body.append(host);
  rozwin(location.hash);
})();
