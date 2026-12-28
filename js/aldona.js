/* Widoki przeniesione z apki „Bezglutenowa Aldona”: Porady o jedzeniu, Czytam etykiety, Zamiast mąki.
   Dane są w plikach ald-*.js (przestrzeń WIW). Widoki rysują się do kontenera #ald. */
(function () {
  'use strict';
  var WIW = window.WIW;
  function add(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) c.forEach(function (x) { add(el, x); });
    else el.appendChild(c.nodeType ? c : document.createTextNode(c));
  }
  function h(tag, attrs) {
    var el = document.createElement(tag);
    for (var k in (attrs || {})) {
      var v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v);
    }
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function put() { var app = document.getElementById('ald'); app.innerHTML = ''; for (var i = 0; i < arguments.length; i++) add(app, arguments[i]); window.scrollTo(0, 0); }
  function fnum(x) { return String(x >= 10 ? Math.round(x) : x >= 1 ? Math.round(x * 10) / 10 : Math.round(x * 100) / 100).replace('.', ','); }
  function back(href, text) { return h('a', { class: 'btn ghost block lnk', href: href }, '‹ ' + text); }
  function ext(label, href) { return h('a', { class: 'btn block lnk', href: href, target: '_blank', rel: 'noopener' }, label); }
  function link(label, href) { return h('a', { class: 'btn block lnk', href: href }, label); }
  function glutenNote(text) { return h('p', { class: 'glnote' }, h('b', {}, 'Dla osób na diecie bezglutenowej: '), text); }

  /* ===== Czytam etykiety ===== */
  function viewLabels() {
    put(h('h1', {}, 'Czytam etykiety'), h('p', { class: 'muted' }, 'Wszystko, co przydaje się przy półce w sklepie.'),
      h('div', { class: 'qlist' },
        link('Znaczki i daty: co znaczą na opakowaniu', '#/signs'),
        link('Kody z naklejek: owoce, bio i GMO', '#/plu'),
        link('Kody na jajkach: jak żyła kura', '#/eggs'),
        link('Czy to zdrowe? Dodatki do żywności', '#/health')),
      glutenNote('szukaj przekreślonego kłosa i napisu „bezglutenowy” (do 20 mg glutenu na kilogram). Gluten bywa też w sosach, wędlinach i gotowych daniach, więc czytaj skład.'),
      back('#/porady', 'Porady'));
  }
  function viewSigns() {
    put(h('h1', {}, 'Znaczki i daty'), h('p', { class: 'muted' }, 'Dotknij, żeby przeczytać.'),
      WIW.signs.map(function (g) {
        return h('section', { class: 'kcard' }, h('h2', {}, g[0]), g[1].map(function (x) {
          return h('details', { class: 'canrow' }, h('summary', {}, x[0] + ' ' + x[1]), h('p', {}, x[2]));
        }));
      }),
      back('#/labels', 'Czytam etykiety'));
  }
  function viewPlu() {
    var inp = h('input', { class: 'inp pluinp', type: 'text', inputmode: 'numeric', maxlength: '6', placeholder: 'np. 4011', 'aria-label': 'Numer z naklejki' }), out = h('div', { 'aria-live': 'polite' });
    inp.addEventListener('input', function () {
      out.innerHTML = '';
      var r = WIW.plu(inp.value); if (!r) return;
      add(out, h('div', { class: 'plures ' + r.kind }, h('b', {}, r.title), r.sub ? h('span', {}, r.sub) : null, h('p', {}, r.note)));
    });
    function li(a, b) { return h('li', {}, h('b', {}, a + ' '), b); }
    put(h('h1', {}, 'Kody z naklejek i GMO'),
      h('p', { class: 'muted' }, 'Przepisz numer z naklejki na owocu lub warzywie.'), inp, out,
      h('section', { class: 'kcard' }, h('h2', {}, 'Jak czytać numer'), h('ul', {},
        li('4 cyfry (zaczyna się od 3 lub 4):', 'zwykła uprawa.'),
        li('5 cyfr, pierwsza 9:', 'uprawa ekologiczna (bio), bez GMO.'),
        li('5 cyfr, pierwsza 8:', 'dawny pomysł na GMO, nieużywany. Nic nie znaczy.'),
        li('3 cyfry:', 'zwykle kod do wagi w danym sklepie.'))),
      h('section', { class: 'kcard' }, h('h2', {}, 'Jak rozpoznać GMO'),
        h('p', {}, 'W Unii Europejskiej żywność z GMO musi mieć to napisane na etykiecie, np. „genetycznie zmodyfikowany”. Czytaj skład, szczególnie przy soi, kukurydzy i oleju rzepakowym.'),
        h('p', {}, 'Wyjątek: przypadkowa domieszka do 0,9% nie musi być oznaczona.'),
        h('p', {}, 'Znak „bio” (zielony listek) oznacza, że GMO nie wolno było celowo użyć.'),
        ext('Zasady na stronie sanepidu', 'https://www.gov.pl/web/gis/zasady-znakowania-zywnosci-genetycznie-zmodyfikowanej')),
      h('p', { class: 'muted small' }, 'Lista kodów: IFPS (międzynarodowa organizacja), stan z 1.12.2025. Nazwy odmian są po angielsku. Kody są dobrowolne, więc nie każdy sklep ich używa.'),
      back('#/labels', 'Czytam etykiety'));
  }
  function viewEggs() {
    var inp = h('input', { class: 'inp pluinp', type: 'text', maxlength: '20', autocomplete: 'off', autocapitalize: 'characters', placeholder: '1-PL-30091304', 'aria-label': 'Kod ze skorupki jajka' }), out = h('div', { 'aria-live': 'polite' });
    inp.addEventListener('input', function () {
      out.innerHTML = '';
      var r = WIW.egg(inp.value); if (!r) return;
      add(out, h('div', { class: 'plures ' + r.kind }, h('b', {}, r.title), r.lines.map(function (x) { return h('p', {}, x); })));
    });
    put(h('h1', {}, 'Kody na jajkach'), h('p', { class: 'muted' }, 'Przepisz kod ze skorupki. Wystarczy sama pierwsza cyfra.'), inp, out,
      h('section', { class: 'kcard' }, h('h2', {}, 'Pierwsza cyfra'), h('ul', {}, WIW.eggHow.map(function (x) { return h('li', {}, h('b', {}, x[1] + '. '), x[2]); }))),
      h('section', { class: 'kcard' }, h('h2', {}, 'Wielkość na pudełku'), h('ul', {}, ['S: małe, poniżej 53 g', 'M: średnie, 53–63 g', 'L: duże, 63–73 g', 'XL: bardzo duże, od 73 g'].map(function (x) { return h('li', {}, x); }))),
      h('section', { class: 'kcard' }, h('h2', {}, 'Przechowywanie'), h('p', {}, 'W domu trzymaj w lodówce. Nie myj przed schowaniem, umyj dopiero przed rozbiciem. Pękniętych nie kupuj.')),
      back('#/labels', 'Czytam etykiety'));
  }
  function viewHealth() {
    var inp = h('input', { class: 'inp', type: 'search', placeholder: 'np. E250 lub aspartam', 'aria-label': 'Numer E lub nazwa dodatku' }), out = h('div', { 'aria-live': 'polite' });
    var ICON = { bad: '🔴', warn: '🟡', info: 'ℹ️' };
    function draw() {
      out.innerHTML = '';
      var q = WIW.plain(inp.value).replace(/^e (\d)/, 'e$1');
      var list = WIW.additives.filter(function (a) { return !q || a[1].split(' ').indexOf(q) >= 0 || WIW.plain(a[2]).indexOf(q) >= 0; });
      if (!list.length) { add(out, h('p', { class: 'muted' }, 'Tego dodatku nie mam na liście zastrzeżeń. To nie znaczy, że jest na pewno dobry dla każdego.')); return; }
      add(out, list.map(function (a) { return h('details', { class: 'canrow', open: q ? 'open' : null }, h('summary', {}, ICON[a[0]] + ' ' + a[2]), h('p', {}, h('b', {}, a[1].toUpperCase().split(' ').join(', '))), h('p', {}, a[3])); }));
    }
    inp.addEventListener('input', draw);
    put(h('h1', {}, 'Dodatki w żywności'),
      h('section', { class: 'kcard' }, h('h2', {}, 'Produkty wycofane'), h('p', {}, 'Porównaj nazwę, numer partii i datę na opakowaniu.'),
        link('Ostrzeżenia sanepidu w tej apce', '#/sanepid'),
        ext('Wszystkie ostrzeżenia GIS (sanepid)', 'https://www.gov.pl/web/gis/ostrzezenia'), ext('Unijny system alarmowy RASFF', 'https://webgate.ec.europa.eu/rasff-window/screen/search')),
      h('section', { class: 'kcard' }, h('h2', {}, 'Dodatki, na które warto uważać'), inp, out),
      h('p', { class: 'muted small' }, 'Dozwolone dodatki mają ustalone bezpieczne ilości. Uwaga przy nich to zachęta do umiaru, nie dowód, że produkt szkodzi.'),
      back('#/labels', 'Czytam etykiety'));
    draw();
  }

  /* ===== Zamiast mąki (dla osób bez glutenu) ===== */
  var flourTab = 'calc', flourType = 0, flourGrams = 250;
  function viewFlour() {
    var box = h('div', {});
    function card(title) { return h('section', { class: 'kcard' }, h('h2', {}, title), Array.prototype.slice.call(arguments, 1)); }
    var views = {
      calc: function () {
        var inp = h('input', { class: 'inp', type: 'number', inputmode: 'numeric', min: '1', value: flourGrams, 'aria-label': 'Ile gramów mąki pszennej' }), res = h('div', { 'aria-live': 'polite' });
        var types = h('div', { class: 'chips langs' }, WIW.calc.map(function (t, i) {
          return h('button', { class: 'chip' + (i === flourType ? ' on' : ''), onclick: function () { flourType = i; draw(); } }, t.k.replace(/^\S+\s/, ''));
        }));
        function count() {
          var g = +inp.value, t = WIW.calc[flourType]; res.innerHTML = '';
          if (!(g > 0 && g <= 20000)) return;
          flourGrams = g;
          var rows = t.mix.concat(t.gum ? [t.gum] : []).map(function (m) { var v = g * m[1] / 100; return h('li', {}, h('b', {}, fnum(v < 10 ? Math.round(v * 10) / 10 : Math.round(v)) + ' g'), ' ' + m[0]); });
          add(res, [h('ul', { class: 'calc' }, rows), h('p', { class: 'muted' }, t.tip)]);
        }
        inp.addEventListener('input', count);
        add(box, card('Ile czego zamiast mąki pszennej?', h('p', {}, '1. Co robisz?'), types, h('p', {}, '2. Ile gramów mąki pszennej jest w przepisie?'), inp,
          h('p', { class: 'muted small' }, 'Szklanka mąki pszennej to około 160 g.'), res));
        count();
        add(box, card('Złote zasady', h('ul', {}, WIW.rules.map(function (r) { return h('li', {}, r); }))));
      },
      use: function () { add(box, WIW.flours.concat(WIW.flourMore).map(function (f) { return card(f[0], h('p', {}, h('b', {}, f[1])), h('p', { class: 'muted' }, f[2])); })); },
      list: function () {
        add(box, WIW.flourList.map(function (gr) {
          return card(gr[0], gr[1].map(function (f) {
            return h('details', { class: 'canrow' }, h('summary', {}, f[0]), h('p', {}, f[1]), h('p', {}, h('b', {}, 'Do czego: '), f[2]), h('p', {}, h('b', {}, 'Ile: '), f[3]));
          }));
        }));
      },
      mix: function () { add(box, WIW.mixes.concat(WIW.mixesMore).map(function (m) { return card(m[0], h('p', {}, h('b', {}, m[1])), h('p', { class: 'muted' }, m[2])); })); },
      help: function () {
        add(box, card('Coś nie wyszło? Dotknij problemu', WIW.rescue.map(function (r) {
          return h('details', { class: 'canrow' }, h('summary', {}, r[0]), h('p', {}, h('b', {}, 'Dlaczego: '), r[1]), h('p', {}, h('b', {}, 'Co zrobić: '), r[2]));
        })));
      },
      store: function () {
        add(box, card('Ile waży szklanka (250 ml)', h('ul', { class: 'calc' }, WIW.cups.map(function (c) { return h('li', {}, h('b', {}, 'ok. ' + c[1] + ' g'), ' ' + c[0]); })),
          h('p', { class: 'muted small' }, 'Zależy od firmy i grubości mielenia. Najpewniej ważyć.')));
        add(box, card('Jak przechowywać', h('ul', {}, WIW.storage.map(function (x) { return h('li', {}, x); }))));
      },
      facts: function () {
        var all = WIW.facts.reduce(function (l, g) { return l.concat(g[1]); }, []), i = Math.floor(Math.random() * all.length), text = h('p', { class: 'fact', 'aria-live': 'polite' }, all[i]);
        add(box, card('Czy wiesz, że…', text, h('button', { class: 'btn block', onclick: function () { i = (i + 1 + Math.floor(Math.random() * (all.length - 1))) % all.length; text.textContent = all[i]; } }, 'Pokaż inną ciekawostkę')));
        add(box, WIW.facts.map(function (g) { return h('details', { class: 'kcard cancat' }, h('summary', {}, g[0] + ' (' + g[1].length + ')'), h('ul', {}, g[1].map(function (x) { return h('li', {}, x); }))); }));
      },
      swap: function () { add(box, card('Czym zastąpić?', h('ul', {}, WIW.swaps.concat(WIW.swapsMore).map(function (x) { return h('li', {}, h('b', {}, x[0]), ' → ' + x[1]); })))); }
    };
    var tabs = h('div', { class: 'chips langs' }, [['calc', 'Przelicznik'], ['use', 'Do czego?'], ['list', 'Wszystkie mąki'], ['mix', 'Mieszanki'], ['swap', 'Inne zamienniki'], ['help', 'Ratunek'], ['store', 'Miary i słoiki'], ['facts', 'Ciekawostki']].map(function (t) {
      return h('button', { class: 'chip', 'data-t': t[0], onclick: function () { flourTab = t[0]; draw(); } }, t[1]);
    }));
    function draw() {
      box.innerHTML = '';
      Array.prototype.forEach.call(tabs.children, function (c) { c.classList.toggle('on', c.getAttribute('data-t') === flourTab); });
      views[flourTab]();
    }
    put(h('h1', {}, 'Czym zastąpić mąkę pszenną?'),
      h('p', { class: 'muted' }, 'Dla osób na diecie bezglutenowej (celiakia, nietolerancja glutenu). Każdą mąkę i skrobię kupuj z oznaczeniem „bezglutenowa”.'), tabs, box,
      h('p', { class: 'muted small' }, 'Proporcje to punkt wyjścia. Mąki różnych firm zachowują się inaczej, więc pierwszy wypiek potraktuj jako próbę.'),
      h('details', { class: 'kcard' }, h('summary', {}, 'Źródła'), h('ul', { class: 'src' }, WIW.flourSources.map(function (x) { return h('li', {}, h('a', { href: x[1], target: '_blank', rel: 'noopener' }, x[0])); }))),
      back('#/porady', 'Porady'));
    draw();
  }

  /* ===== Porady o jedzeniu: ramka „Coś Ci dolega?” (do strony Porady) ===== */
  function symptomBox(target) {
    var out = h('div', {});
    var inp = h('input', { class: 'inp', type: 'search', placeholder: 'np. skurcze, zmęczenie, włosy, magnez', 'aria-label': 'Szukaj objawu lub witaminy' });
    function draw() {
      var q = WIW.plain(inp.value).split(' ').filter(Boolean).map(function (w) { return w.length > 4 ? w.slice(0, -1) : w; });
      var list = WIW.symptoms.filter(function (x) { var t = WIW.plain(x[0] + ' ' + x[1]); return q.every(function (w) { return t.indexOf(w) >= 0; }); });
      out.innerHTML = '';
      if (!list.length) add(out, h('p', { class: 'muted' }, 'Nie mam tego na liście. Wpisz jedno słowo, np. „włosy”. Jeśli coś Cię niepokoi, idź do lekarza.'));
      add(out, list.map(function (x) {
        return h('details', { class: 'canrow' }, h('summary', {}, x[0]), h('p', {}, h('b', {}, 'Możliwe objawy braku: '), x[1]), h('p', {}, h('b', {}, 'Gdzie jest: '), x[2]), h('p', {}, h('b', {}, 'Uwaga: '), x[3]),
          WIW.nutri.rankOf(x[0]) !== null ? h('p', {}, h('a', { href: '#/top/' + WIW.nutri.rankOf(x[0]) }, 'W czym jest najwięcej? →')) : null);
      }));
    }
    inp.addEventListener('input', draw);
    draw();
    add(target, h('section', { class: 'kcard' }, h('h2', {}, 'Coś Ci dolega?'),
      h('p', { class: 'small' }, h('b', {}, 'Dla osób bez glutenu: '), WIW.symptomCeliac),
      h('p', { class: 'muted small' }, 'To ciekawostka, nie diagnoza. Te same objawy mają wiele przyczyn: zrób badania i porozmawiaj z lekarzem.'),
      h('p', { class: 'small' }, 'Ból w klatce, omdlenie, duszność, nierówne bicie serca albo nagłe drętwienie jednej strony ciała: dzwoń pod 112.'),
      inp, out,
      h('p', { class: 'muted small' }, 'Więcej: ', WIW.symptomLinks.map(function (l, i) { return [i ? ' · ' : '', h('a', { href: l[1], target: '_blank', rel: 'noopener' }, l[0])]; }))));
  }

  /* strony z nutri.js / care.js piszą do #ald; przycisk powrotu jest poza nim */
  function wrap(fn) { return function (p) { fn(p && p[1]); }; }

  window.ZALD = {
    routes: {
      labels: viewLabels, signs: viewSigns, plu: viewPlu, eggs: viewEggs, health: viewHealth, flour: viewFlour,
      top: wrap(function (a) { WIW.nutri.top(a); }), daily: wrap(function () { WIW.nutri.daily(); }), duos: wrap(function () { WIW.nutri.duos(); }),
      cooking: wrap(function () { WIW.nutri.cooking(); }), diab: wrap(function () { WIW.care.diab(); }), gi: wrap(function () { WIW.care.gi(); }),
      store: wrap(function () { WIW.care.store(); })
    },
    symptomBox: symptomBox
  };
})();
