/* Ziołowy Spokój – widoki. Wersja w ZS.ver */
(function () {
  const Z = window.ZS;
  Z.ver = '0.1.1';
  const $app = document.getElementById('app');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const herb = id => Z.herbs.find(h => h.id === id);
  const noteBox = () => `<p class="disc">⚕️ ${esc(Z.disclaimer)}</p>`;

  function herbCard(h, open) {
    const cs = Object.keys(h.c || {});
    const warn = cs.length || h.u ? `<div class="warn"><b>⚠️ Z czym uważać</b><ul>${cs.map(k => `<li><b>${esc(Z.tags[k].split(' (')[0])}:</b> ${esc(h.c[k])}</li>`).join('')}${h.u ? `<li>${esc(h.u)}</li>` : ''}</ul></div>` : '';
    return `<details class="card herb" id="h-${h.id}"${open ? ' open' : ''}><summary><span class="hn">${esc(h.n)}</span><span class="hl">${esc(h.lat)}</span></summary>
      <p><b>Na co:</b> ${esc(h.na)}</p><p><b>Jak stosować:</b> ${esc(h.jak)}</p>${warn}</details>`;
  }

  /* START */
  function vStart() {
    const parts = [
      ['#/ziola', '🌿', 'Zioła', 'Na co pomagają i jak je stosować'],
      ['#/mieszanki', '🍵', 'Mieszanki', 'Gotowe przepisy na herbaty'],
      ['#/uwaga', '⚠️', 'Uwaga!', 'Czego z czym nie łączyć'],
      ['#/menopauza', '🌸', 'Menopauza', 'Objawy, zioła i porady'],
      ['#/ruch', '🏃‍♀️', 'Ruch po 50', 'Sarkopenia i ćwiczenia'],
      ['#/porady', '💡', 'Porady', 'Parzenie, przechowywanie, dieta']
    ];
    return `<section class="hero"><h1>Ziołowy Spokój</h1><p>Zioła, mieszanki, ostrzeżenia, menopauza i ruch po 50. – w jednym miejscu.</p></section>
      <div class="grid">${parts.map(p => `<a class="tile" href="${p[0]}"><span class="ti">${p[1]}</span><b>${p[2]}</b><small>${p[3]}</small></a>`).join('')}</div>
      ${noteBox()}`;
  }

  /* ZIOŁA */
  let fq = '', fg = '';
  function vHerbs() {
    return `<h2>🌿 Zioła</h2>
      <input class="inp" id="q" type="search" placeholder="Szukaj ziela lub dolegliwości…" value="${esc(fq)}">
      <div class="chips" id="chips"><button data-g="" class="${fg ? '' : 'on'}">Wszystkie</button>${Z.goals.map(g => `<button data-g="${g[0]}" class="${fg === g[0] ? 'on' : ''}">${g[1]}</button>`).join('')}</div>
      <div id="hl"></div>${noteBox()}`;
  }
  function fillHerbs() {
    const q = fq.trim().toLowerCase();
    const list = Z.herbs.filter(h => (!fg || h.g.includes(fg)) && (!q || (h.n + ' ' + h.lat + ' ' + h.na).toLowerCase().includes(q)));
    document.getElementById('hl').innerHTML = list.length ? list.map(h => herbCard(h)).join('') : '<p class="muted">Nic nie znaleziono.</p>';
  }
  function bindHerbs() {
    document.getElementById('q').oninput = e => { fq = e.target.value; fillHerbs(); };
    document.getElementById('chips').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      fg = b.dataset.g;
      [...document.querySelectorAll('#chips button')].forEach(x => x.classList.toggle('on', x.dataset.g === fg));
      fillHerbs();
    };
    fillHerbs();
  }

  /* MIESZANKI */
  function vMixes() {
    return `<h2>🍵 Mieszanki ziołowe</h2><p class="muted">Części to np. łyżeczki. Wymieszaj ziele w słoiku i parz po 1 łyżeczce na szklankę.</p>
      ${Z.mixes.map(m => `<details class="card"><summary><span class="hn">${m.ico} ${esc(m.n)}</span></summary>
        <p>${esc(m.for)}</p>
        <ul class="parts">${m.parts.map(p => `<li><b>${p[1]}</b> ${p[1] === 1 ? 'część' : (p[1] < 5 ? 'części' : 'części')} – ${esc(p[0])}</li>`).join('')}</ul>
        <p><b>Jak:</b> ${esc(m.how)}</p><div class="warn"><b>⚠️ Uwaga:</b> ${esc(m.warn)}</div>
        <p class="links">Zioła: ${m.herbs.map(id => `<a href="#/ziola/${id}">${esc(herb(id).n.split(' (')[0])}</a>`).join(', ')}</p></details>`).join('')}
      ${noteBox()}`;
  }

  /* UWAGA */
  const chosen = new Set();
  function vWarn() {
    return `<h2>⚠️ Uwaga! Czego z czym nie łączyć</h2>
      <div class="card"><h3>🔎 Sprawdź, na co uważać</h3><p class="muted">Zaznacz, co Cię dotyczy. Pokażę zioła, przy których trzeba uważać.</p>
        <div class="checks" id="checks">${Object.keys(Z.tags).map(k => `<label><input type="checkbox" value="${k}"${chosen.has(k) ? ' checked' : ''}> ${esc(Z.tags[k])}</label>`).join('')}</div>
        <div id="chk"></div></div>
      <h3>Pary, których nie łącz</h3>
      ${Z.combos.map(c => `<div class="combo ${c.lv}"><b>${c.lv === 'stop' ? '⛔' : c.lv === 'uwaga' ? '⚠️' : 'ℹ️'} ${esc(c.t)}</b><p>${esc(c.d)}</p></div>`).join('')}
      <h3>Zasady bezpieczeństwa</h3>
      ${Z.rules.map(r => `<div class="card flat"><b>${esc(r[0])}</b><p>${esc(r[1])}</p></div>`).join('')}
      <h3>🚨 Kiedy do lekarza</h3><div class="alarm"><ul>${Z.alarm.map(a => `<li>${esc(a)}</li>`).join('')}</ul></div>${noteBox()}`;
  }
  function fillCheck() {
    const box = document.getElementById('chk');
    if (!chosen.size) { box.innerHTML = ''; return; }
    const rows = Z.herbs.map(h => ({ h, hit: [...chosen].filter(k => h.c && h.c[k]) })).filter(x => x.hit.length);
    box.innerHTML = rows.length ? `<ul class="res">${rows.map(x => `<li><a href="#/ziola/${x.h.id}"><b>${esc(x.h.n)}</b></a>: ${x.hit.map(k => esc(x.h.c[k])).join(' ')}</li>`).join('')}</ul>` : '<p class="muted">Dla tych wyborów nie mam żadnych ostrzeżeń, ale i tak zapytaj lekarza.</p>';
  }
  function bindWarn() {
    document.getElementById('checks').onchange = e => { e.target.checked ? chosen.add(e.target.value) : chosen.delete(e.target.value); fillCheck(); };
    fillCheck();
  }

  /* MENOPAUZA */
  function vMeno() {
    const m = Z.menopause;
    return `<h2>🌸 Menopauza</h2><p>${esc(m.intro)}</p>
      <h3>Objawy, które mogą się pojawić</h3><ul class="pills">${m.symptoms.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
      <h3>Co pomaga</h3>${m.helps.map(h => `<div class="card flat"><b>${esc(h[0])}</b><p>${esc(h[1])}</p></div>`).join('')}
      <h3>Zioła w menopauzie</h3>${m.herbs.map(id => herbCard(herb(id))).join('')}
      <p><a class="btn" href="#/mieszanki">🍵 Mieszanka na uderzenia gorąca</a></p>
      <h3>Z lekarzem</h3><div class="alarm soft"><ul>${m.doctor.map(d => `<li>${esc(d)}</li>`).join('')}</ul></div>${noteBox()}`;
  }

  /* RUCH */
  function vMove() {
    const s = Z.sarco;
    return `<h2>🏃‍♀️ Ruch po 50.</h2>
      <div class="card"><h3>Co to jest sarkopenia?</h3><p>${esc(s.what)}</p></div>
      <h3>Co się dzieje w ciele, gdy się nie ruszasz</h3>
      ${s.body.map(b => `<div class="card flat"><b>${b[0]}</b><p>${esc(b[1])}</p></div>`).join('')}
      <h3>Po czym poznasz osłabienie mięśni</h3><ul class="pills">${s.signs.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="card"><b>🪑 Domowy test</b><p>${esc(s.test)}</p></div>
      <h3>Co robić</h3>${s.fix.map(f => `<div class="card flat"><b>${esc(f[0])}</b><p>${esc(f[1])}</p></div>`).join('')}
      <div class="card"><h3>🥚 Ile białka dziennie?</h3><label>Twoja waga (kg): <input class="inp sm" id="kg" type="number" min="35" max="200" inputmode="numeric" placeholder="np. 65"></label><p id="prot" class="muted"></p></div>
      <h2>Które partie ćwiczyć</h2>
      ${Z.moves.map(m => `<details class="card"><summary><span class="hn">${m.ico} ${esc(m.part)}</span></summary><p>${esc(m.why)}</p>
        <ul class="parts">${m.ex.map(e => `<li><b>${esc(e[0])}</b> – ${esc(e[1])}</li>`).join('')}</ul></details>`).join('')}
      <h3>Przykładowy tydzień</h3><table class="plan">${Z.plan.map(p => `<tr><th>${p[0]}</th><td>${esc(p[1])}</td></tr>`).join('')}</table>
      <h3>Zasady bezpiecznego ćwiczenia</h3><div class="alarm soft"><ul>${Z.moveRules.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>${noteBox()}`;
  }
  function bindMove() {
    const kg = document.getElementById('kg'), out = document.getElementById('prot');
    kg.oninput = () => { const w = +kg.value; out.textContent = w >= 35 ? `Około ${Math.round(w)}–${Math.round(w * 1.2)} g białka dziennie, czyli ok. ${Math.round(w / 3)}–${Math.round(w * 1.2 / 3)} g na każdy z 3 posiłków. Przy chorobach nerek zapytaj lekarza.` : ''; };
  }

  /* PORADY */
  function vTips() {
    return `<h2>💡 Porady</h2>${Z.tips.map(t => `<div class="card flat"><b>${esc(t[0])}</b><p>${esc(t[1])}</p></div>`).join('')}
      <p class="muted">Ziołowy Spokój v${Z.ver}</p>${noteBox()}`;
  }

  const routes = { '': [vStart, null, 'home'], ziola: [vHerbs, bindHerbs, 'ziola'], mieszanki: [vMixes, null, 'mieszanki'], uwaga: [vWarn, bindWarn, 'uwaga'], menopauza: [vMeno, null, 'menopauza'], ruch: [vMove, bindMove, 'ruch'], porady: [vTips, null, 'home'] };
  function render() {
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const r = routes[parts[0]] || routes[''];
    $app.innerHTML = r[0]();
    if (r[1]) r[1]();
    document.querySelectorAll('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.t === r[2]));
    if (parts[0] === 'ziola' && parts[1]) {
      fq = ''; fg = ''; fillHerbs();
      const el = document.getElementById('h-' + parts[1]);
      if (el) { el.open = true; el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -70); }
    } else window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', render);
  render();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js');
})();
