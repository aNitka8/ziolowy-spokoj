/* „Na co mi to pomoże?”: wpisujesz dolegliwość, apka szuka pasujących ziół, mieszanek i punktów akupresury. */
(function () {
  'use strict';
  const Z = window.ZS;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const plain = s => String(s).toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  /* podpowiedzi: słowo wpisane → dodatkowe słowa do szukania */
  const SYN = [
    [/bezsen|zasyp|nie moge spac|spanie|sen\b/, 'sen zasyp senno spokoj'],
    [/stres|nerw|lek\b|niepok|napiec|uspok/, 'napiec nerw stres spokoj uspok'],
    [/glow|migren/, 'glow migren'],
    [/brzuch|wzdec|zgag|zoladek|trawien|zaparc|biegunk|mdlosc/, 'trawien wzdec zoladek brzuch'],
    [/przezieb|kaszel|katar|gardlo|grypa|chrypk/, 'przezieb kaszel katar gardl odpornosc'],
    [/goraco|uderzen|menopauz|klimakter|poty/, 'menopauz uderzen goraco poty'],
    [/staw|kosci|reumat|kolana|plecy|krzyz|kark/, 'staw kosci plec krzyz kark bol'],
    [/pecherz|mocz|cystyt|nerki/, 'mocz pecherz'],
    [/zmeczen|energi|sil\b|oslab|odpornosc/, 'zmeczen energ sil odpornosc'],
    [/miesiacz|okres|miesiaczk/, 'miesiacz brzuch'],
    [/skupien|koncentr|pamiec/, 'skupien koncentr pamiec'],
    [/nogi|opuchn|krazen/, 'nog opuchn krazen zimne']
  ];
  const CHIPS = ['Bezsenność', 'Stres i napięcie', 'Ból głowy', 'Wzdęcia i trawienie', 'Przeziębienie i kaszel', 'Uderzenia gorąca', 'Ból stawów i pleców', 'Zmęczenie', 'Drogi moczowe', 'Ciężkie nogi'];
  const stem = w => w.length > 5 ? w.slice(0, -2) : w.length > 4 ? w.slice(0, -1) : w;
  let items = null;
  function build() {
    if (items) return items;
    items = [];
    Z.sposoby.forEach(d => items.push({ t: 'd', n: d[2], d: d[3], href: '#/sposoby/' + d[0], txt: plain(d[2] + ' ' + d[3] + ' ' + d[4].join(' ')) }));
    Z.herbs.forEach(h => items.push({ t: 'h', n: h.n, d: h.na, href: '#/ziola/' + h.id, txt: plain(h.n + ' ' + h.lat + ' ' + h.na) }));
    Z.mixes.forEach(m => items.push({ t: 'm', n: m.n, d: m.for, href: '#/mieszanki', txt: plain(m.n + ' ' + m.for) }));
    Z.acu.forEach(p => items.push({ t: 'a', n: p.id + ' – ' + p.pl, d: (p.use || '').split('. ')[0], href: '#/akupresura/' + p.id, txt: plain(p.n + ' ' + p.pl + ' ' + (p.use || '')) }));
    Z.acuSets.forEach(s => items.push({ t: 's', n: s[0].replace(/^\S+\s/, ''), d: 'Zestaw punktów: ' + s[1].join(', '), href: '#/akupresura', txt: plain(s[0]) }));
    return items;
  }
  function search(q) {
    q = plain(q).trim();
    if (q.length < 3) return null;
    let words = q.split(/\s+/).filter(w => w.length > 2);
    SYN.forEach(s => { if (s[0].test(q)) words = words.concat(s[1].split(' ')); });
    const stems = [...new Set(words.map(stem))];
    const scored = build().map(it => ({ it, s: stems.filter(w => it.txt.includes(w)).length })).filter(x => x.s > 0);
    scored.sort((a, b) => b.s - a.s);
    return scored.map(x => x.it);
  }
  const TITLE = { d: 'Domowe sposoby', h: 'Zioła', m: 'Mieszanki', s: 'Zestawy akupresury', a: 'Punkty akupresury' };
  const MAX = { d: 6, h: 8, m: 6, s: 4, a: 6 };
  function draw(q, out) {
    const res = search(q);
    if (!res) { out.innerHTML = ''; return; }
    if (!res.length) { out.innerHTML = '<p class="muted">Nic nie znalazłam. Spróbuj innego słowa, np. „sen”, „głowa”, „trawienie”. Jeśli coś Cię niepokoi, idź do lekarza.</p>'; return; }
    out.innerHTML = ['d', 'h', 'm', 's', 'a'].map(t => {
      const l = res.filter(x => x.t === t).slice(0, MAX[t]);
      return l.length ? `<h3>${TITLE[t]}</h3>${l.map(x => `<a class="found" href="${x.href}"><b>${esc(x.n)}</b><span>${esc(x.d)}</span></a>`).join('')}` : '';
    }).join('') + '<p class="muted small">To ogólne informacje, nie porada lekarska. Przy lekach i chorobach zapytaj lekarza lub farmaceutę.</p>';
  }
  Z.pomoc = {
    view: () => `<h2>Na co mi to pomoże?</h2><p class="muted">Wpisz dolegliwość, a pokażę zioła, mieszanki i punkty akupresury, które mogą pomóc.</p>
      <input id="pq" class="inp" type="search" placeholder="np. bezsenność, ból głowy, wzdęcia" autocomplete="off" aria-label="Dolegliwość">
      <div class="chips" id="pchips">${CHIPS.map(c => `<button type="button">${c}</button>`).join('')}</div>
      <div id="pout" aria-live="polite"></div>`,
    bind: () => {
      const q = document.getElementById('pq'), out = document.getElementById('pout');
      q.addEventListener('input', () => draw(q.value, out));
      document.querySelectorAll('#pchips button').forEach(b => b.addEventListener('click', () => { q.value = b.textContent; draw(q.value, out); out.scrollIntoView({ block: 'start' }); window.scrollBy(0, -70); }));
    }
  };
})();
