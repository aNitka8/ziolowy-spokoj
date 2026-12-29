/* Ziołowy Spokój – widoki. Wersja w ZS.ver */
(function () {
  const Z = window.ZS;
  Z.ver = '0.18.0';
  const $app = document.getElementById('app');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const herb = id => Z.herbs.find(h => h.id === id);

  /* ładne ikony liniowe (turkus + złoty akcent) */
  const svg = (d, extra) => `<svg viewBox="0 0 48 48" fill="none" stroke="#4a5358" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}${extra || ''}</svg>`;
  /* ikony: Lucide (ISC) – kreska turkusowa; kwiatek i żarówka: OpenMoji (CC BY-SA 4.0, openmoji.org) */
  const lu = (d, fill) => `<svg viewBox="0 0 24 24" fill="none" stroke="#4a5358" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${fill ? d.replace('<path', '<path fill="' + fill + '"') : d}</svg>`;
  const LU = {
    swieto: lu('<path d="M12.127 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.125"/><path d="M14.62 17.8A2.25 2.25 0 1 1 18 14.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" fill="#ff9fb0"/><path d="M16 2v3"/><path d="M3 9h18"/><path d="M8 2v3"/>'),
    kwiat: "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 72 72\"><path fill=\"#fcea2b\" d=\"M53.199 26.128a1 1 0 0 1 0-1.182l.78-1.066a5.286 5.286 0 0 0-4.836-8.376l-1.313.143a1.01 1.01 0 0 1-1.023-.59l-.533-1.209a5.286 5.286 0 0 0-9.672 0l-.533 1.21a1.01 1.01 0 0 1-1.023.59l-1.313-.144a5.286 5.286 0 0 0-4.836 8.376l.78 1.066a1 1 0 0 1 0 1.182l-.78 1.066a5.285 5.285 0 0 0 4.837 8.376l1.313-.143a1 1 0 0 1 1.023.59l.533 1.208q.203.45.484.854q.065.093.133.182q.256.349.567.65q.028.03.056.057a5.1 5.1 0 0 0 1.738 1.068c.594.224 1.223.34 1.858.342a5.22 5.22 0 0 0 4.836-3.153l.533-1.208a1 1 0 0 1 1.023-.59l1.313.142a5.286 5.286 0 0 0 4.837-8.376z\"/><path fill=\"#5c9e31\" d=\"M10.079 28.398c-.151 2.092-.178 7.231 2.687 10.738s7.906 4.508 9.985 4.774c.15-2.092.178-7.232-2.687-10.738c-2.875-3.517-7.908-4.508-9.985-4.774\"/><path fill=\"#f1b31c\" d=\"M41.438 21.537a4 4 0 1 0 0 8a4 4 0 0 0 0-8\"/><g fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><circle cx=\"41.438\" cy=\"25.537\" r=\"5\"/><path d=\"M20.837 32.54C24.829 37.424 23.642 45 23.642 45s-7.66-.347-11.653-5.233s-2.805-12.462-2.805-12.462s7.66.347 11.653 5.233M32.01 41.09c-3.437 3.548-7.675 10.246-5.828 20.735m21.007-48.382l.533 1.21l1.313-.144a6.285 6.285 0 0 1 5.75 9.961l-.78 1.066l.78 1.066a6.285 6.285 0 0 1-5.75 9.961l-1.313-.143l-.533 1.21a6.285 6.285 0 0 1-11.5 0l-.533-1.21l-1.313.143a6.285 6.285 0 0 1-5.751-9.96l.78-1.067l-.78-1.066a6.285 6.285 0 0 1 5.75-9.96l1.314.142l.533-1.209a6.285 6.285 0 0 1 11.5 0\"/></g></svg>",
    pomysl: "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 72 72\"><path fill=\"#d0cfce\" d=\"M35.71 64.65c4.779 0 7.509-2.244 8.156-5.151h-16.31c.647 2.907 3.376 5.151 8.155 5.151z\"/><path fill=\"#fcea2b\" d=\"M45.203 10.655s-12.23-3.457-18.2 1.269s-6.401 15.6-6.401 15.6c.585 2.213 4.226 8.493 4.226 8.493c.54.911 2.253 7.481 3.249 11.36h15.92c.866-2.845 4.35-13.15 4.805-14.21c.584-1.363 1.58-4.016 2.083-5.017c1.21-2.409 1.166-4.533.538-7.027c-1.358-5.385-2.474-6.723-6.221-10.47z\"/><path fill=\"#fff\" d=\"M35.71 7.202c-8.532 0-16.5 6.752-16.5 15.28c0 1.079-.264 4.491 1.217 4.491c0 0 2.393-7.825 8.362-12.55s15.52-3.725 15.52-3.725c-.664-2.045-5.55-3.499-8.596-3.499z\"/><g fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path stroke-width=\"2\" d=\"M52.55 23.75c0 3.985-1.785 5.908-3.754 10.5c-.503 1.172-4.211 13.38-4.211 13.38h-17.17s-2.981-11.67-3.546-12.62c-2.37-3.998-4.419-6.91-4.419-11.26C19.45 14.609 26.86 7.2 36 7.2s16.55 7.41 16.55 16.55M36 47.22V35.28m5.97 0H30.03\"/><path stroke-width=\"1.696\" d=\"M44.16 58.79c0 3.24-3.651 5.867-8.155 5.867S27.85 62.03 27.85 58.79z\"/><path stroke-width=\"1.965\" d=\"m27.99 54.98l16.02-3.47\"/><path stroke-width=\"2\" d=\"m38.2 56.07l5.78-1.18M28.02 51.6l5.78-1.18\"/></g></svg>",
    kropla: lu('<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7"/>', '#9fd8f5')
  };
  const LUF = {
    top: lu('<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10 14.66V17a1 1 0 0 1-1 1a2 2 0 0 0-2 2v2m7-7.34V17a1 1 0 0 0 1 1a2 2 0 0 1 2 2v2m.916-12H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"/></g>'),
    daily: lu('<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Zm-6.8-2.8l2-2m-5-1l2-2m-5-1l2-2m7 11l2-2"/>'),
    duos: lu('<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m11 17l2 2a1 1 0 1 0 3-3"/><path d="m14 14l2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3l1 11h-2M3 3L2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8"/></g>'),
    cooking: lu('<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2 12h20m-2 0v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8m0-4l16-4M8.86 6.78l-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8"/>'),
    diab: lu('<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7"/>'),
    gi: lu('<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M16 7h6v6"/><path d="m22 7l-8.5 8.5l-5-5L2 17"/></g>'),
    store: lu('<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m10 20l-1.25-2.5L6 18m4-14L8.75 6.5L6 6m8 14l1.25-2.5L18 18M14 4l1.25 2.5L18 6"/><path d="m17 21l-3-6h-4m7-12l-3 6l1.5 3M2 12h6.5L10 9m10 1l-1.5 2l1.5 2"/><path d="M22 12h-6.5L14 15M4 10l1.5 2L4 14m3 7l3-6l-1.5-3M7 3l3 6h4"/></g>'),
    parzenie: lu('<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 2v2m4-2v2m2 4a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1M6 2v2"/>'),
    ciekawostki: lu('<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594zM20 2v4m2-2h-4"/><circle cx="4" cy="20" r="2"/></g>'),
    pomoc: lu('<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m21 21l-4.34-4.34"/><circle cx="11" cy="11" r="8"/></g>'),
    sposoby: lu('<path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"/><path fill="#8fbf5a" d="m14.45 13.39l5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837a.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95z"/><path d="M2 15l6 6"/><path d="m7 20l1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91"/>'),
    etykiety: lu('<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></g>'),
    maka: lu('<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M2 22L16 8M3.47 12.53L5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94m4-4L9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94m4-4L13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4"/><path d="M11.47 17.47L13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0m4-4L17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0m4-4L21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0"/></g>')
  };
  const IC = {
    home: svg('<path d="M7 23L24 8l17 15"/><path d="M11 21v19h26V21"/><path d="M20 40V28h8v12"/>'),
    ziola: svg('<path d="M24 43V18"/><path d="M24 30c-9 0-14-6-14-14 9 0 14 6 14 14z"/><path d="M24 23c8 0 13-5 13-13-8 0-13 5-13 13z"/><path d="M24 38c-6 0-9-4-9-9 6 0 9 4 9 9z"/>', '<circle cx="37" cy="36" r="3" fill="#f2b705" stroke="none"/>'),
    mieszanki: svg('<path d="M9 21h27v7a13.5 13.5 0 0 1-27 0z"/><path d="M36 23h2.5a5 5 0 0 1 0 10H35"/><path d="M17 6c-3 3 3 4 0 8M24 6c-3 3 3 4 0 8M31 6c-3 3 3 4 0 8"/>', '<path d="M18 31c4-1 6-4 6-8-4 1-6 4-6 8z" fill="#f2b705" stroke="none"/>'),
    uwaga: svg('<path d="M24 6L44 41H4z"/><path d="M24 19v10"/>', '<circle cx="24" cy="35" r="1.8" fill="#f2b705" stroke="#f2b705"/>'),
    menopauza: svg('<circle cx="33" cy="24" r="6.5"/><circle cx="27" cy="33" r="6.5"/><circle cx="17" cy="29.5" r="6.5"/><circle cx="17" cy="18.5" r="6.5"/><circle cx="27" cy="15" r="6.5"/>', '<circle cx="24" cy="24" r="4.5" fill="#f2b705" stroke="none"/>'),
    ruch: svg('<path d="M14 24h20"/><path d="M9 17v14M14 13v22M34 13v22M39 17v14"/>', '<circle cx="24" cy="8" r="0" />'),
    ulubione: svg('<path d="M24 41S6 30 6 17.5a9 9 0 0 1 18-2 9 9 0 0 1 18 2C42 30 24 41 24 41z"/>', '<circle cx="24" cy="21" r="2.6" fill="#f2b705" stroke="none"/>'),
    apteczka: svg('<path d="M16 8h16M14 13h20v26a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3z"/><path d="M14 20h20"/>', '<path d="M24 36c-5-1-7-5-6-9 5 0 7 4 6 9z" fill="#f2b705" stroke="none"/>'),
    przypomnienia: svg('<path d="M24 6a11 11 0 0 0-11 11v8l-4 6h30l-4-6v-8A11 11 0 0 0 24 6z"/><path d="M20 37a4 4 0 0 0 8 0"/>', '<circle cx="35" cy="11" r="3.5" fill="#f2b705" stroke="none"/>'),
    kalendarz: svg('<rect x="6" y="10" width="36" height="32" rx="6"/><path d="M6 20h36"/><path d="M16 5v9M32 5v9"/><path d="M24 38V27"/><path d="M24 33c-5 0-8-3-8-7 5 0 8 3 8 7z"/><path d="M24 29c4 0 7-3 7-7-4 0-7 3-7 7z"/>', '<path d="M6 16a6 6 0 0 1 6-6h24a6 6 0 0 1 6 6v4H6z" fill="#4a5358" stroke="none"/><circle cx="16" cy="9" r="2.6" fill="#f2b705" stroke="none"/><circle cx="32" cy="9" r="2.6" fill="#f2b705" stroke="none"/><circle cx="36" cy="35" r="2.8" fill="#f2b705" stroke="none"/>'),
    akupresura: svg('<circle cx="24" cy="24" r="6"/><circle cx="24" cy="24" r="12" opacity=".6"/><circle cx="24" cy="24" r="18" opacity=".35"/>', '<circle cx="24" cy="24" r="3.2" fill="#f2b705" stroke="none"/>'),
    banki: svg('<path d="M9 30c0-11 6-19 15-19s15 8 15 19z"/><path d="M6 30h36M9 36h30"/>', '<circle cx="24" cy="21" r="3.6" fill="#f2b705" stroke="none"/>'),
    porady: svg('<path d="M24 5a13 13 0 0 0-7 24v5h14v-5a13 13 0 0 0-7-24z"/><path d="M19 39h10M21 44h6"/>', '<path d="M24 14v8M20 18h8" stroke="#f2b705"/>')
  };

  /* ikony Phosphor duotone (MIT) – kolorowe, każdy dział ma swój kolor */
  const phi = (n, c) => `<svg class="ph" viewBox="0 0 256 256"${c ? ` style="color:#${c}"` : ''} aria-hidden="true">${((window.ZSPH || {})[n] || '').replace(/ opacity="\.2"/g, ' opacity=".55"')}</svg>`;
  const PHC = {
    ziola: ['plant', '5f9e3a'], mieszanki: ['coffee', 'd98a2b'], kalendarz: ['calendar-heart', '3f86c4'],
    akupresura: ['hand-pointing', '8a63c9'], menopauza: ['flower-lotus', 'd9608a'], ruch: ['barbell', 'e0623c'],
    banki: ['drop', '2a9d9a'], ulubione: ['heart', 'd64550'], apteczka: ['first-aid-kit', '3fa56b'],
    porady: ['lightbulb', 'e0a81c'], przypomnienia: ['bell', '5b6fd1'], uwaga: ['warning', 'e0832b'],
    etykiety: ['tag', '7a8f3a'], maka: ['grains-slash', 'b9852f'], pomoc: ['magnifying-glass', '3d7fa8'],
    sposoby: ['hand-heart', '5f7d2e'], parzenie: ['coffee', 'd98a2b'], ciekawostki: ['sparkle', 'e0a81c'],
    duos: ['handshake', '5f9e3a'], top: ['trophy', 'd9a21b'], daily: ['ruler', '3f86c4'], cooking: ['cooking-pot', 'e0623c'],
    diab: ['drop', '2a9d9a'], gi: ['trend-up', 'd64550'], store: ['snowflake', '3d7fa8']
  };
  Object.keys(PHC).forEach(k => { const v = phi(PHC[k][0], PHC[k][1]); if (IC[k]) IC[k] = v; else LUF[k] = v; });
  /* ilustrowane (kolorowe) ikony wybrane przez Anitę dla części działów */
  Object.keys(window.ZSIL || {}).forEach(k => { const v = window.ZSIL[k]; const svgi = '<svg class="il" viewBox="0 0 ' + v[0] + ' ' + v[1] + '" aria-hidden="true">' + v[2] + '</svg>'; if (IC[k]) IC[k] = svgi; else LUF[k] = svgi; });
  /* Akupresura: ilustracja od Anity */
  IC.akupresura = '<img class="ilimg" src="icons/akupresura-ikona.png" alt="">';
  /* ikony dolnego paska: kolor jak tekst (currentColor) */
  const IT = { home: phi('house'), ziola: phi('plant'), mieszanki: phi('coffee'), uwaga: phi('warning'), menopauza: phi('flower-lotus'), ruch: phi('person-simple-walk') };

  /* zapis w telefonie (localStorage) */
  const ls = {
    get: (k, d) => { try { const v = JSON.parse(localStorage.getItem('zs-' + k)); return v == null ? d : v; } catch (e) { return d; } },
    set: (k, v) => { try { localStorage.setItem('zs-' + k, JSON.stringify(v)); } catch (e) {} }
  };
  const mixKey = m => 'm:' + m.n;
  const isFav = k => ls.get('fav', []).includes(k);
  const favBtn = k => `<button class="favbtn${isFav(k) ? ' on' : ''}" data-fav="${esc(k)}">${isFav(k) ? '★ W ulubionych' : '☆ Dodaj do ulubionych'}</button>`;
  const noteBox = () => `<p class="disc">⚕️ ${esc(Z.disclaimer)}</p>`;

  function herbCard(h, open) {
    const cs = Object.keys(h.c || {});
    const warn = cs.length || h.u ? `<div class="warn"><b>⚠️ Z czym uważać</b><ul>${cs.map(k => `<li><b>${esc(Z.tags[k].split(' (')[0])}:</b> ${esc(h.c[k])}</li>`).join('')}${h.u ? `<li>${esc(h.u)}</li>` : ''}</ul></div>` : '';
    const im = (Z.imgs || {})[h.id];
    const pic = im ? `<figure class="hpic"><img src="img/${im.file}" alt="${esc(h.n)}" loading="lazy"><figcaption>Zdjęcie: <a href="${esc(im.url)}" target="_blank" rel="noopener">${esc(im.author)}</a>, ${esc(im.license)}</figcaption></figure>` : '';
    const thumb = im ? `<img class="hthumb" src="img/${im.file}" alt="" loading="lazy">` : '';
    return `<details class="card herb" id="h-${h.id}"${open ? ' open' : ''}><summary>${thumb}<span class="hname"><span class="hn">${esc(h.n)}</span><span class="hl">${esc(h.lat)}</span></span></summary>${pic}
      <p><b>Na co:</b> ${esc(h.na)}</p><p><b>Jak stosować:</b> ${esc(h.jak)}</p>${warn}<p>${favBtn('h:' + h.id)}</p></details>`;
  }

  /* START */
  function vStart() {
    const parts = [
      ['#/ziola', 'ziola', 'Zioła', 'Na co pomagają i jak je stosować'],
      ['#/mieszanki', 'mieszanki', 'Mieszanki', 'Gotowe przepisy na herbaty'],
      ['#/kalendarz', 'kalendarz', 'Kalendarz ziół', 'Co i kiedy zbierać'],
      ['#/akupresura', 'akupresura', 'Akupresura', 'Punkty na ciele z rysunkami'],
      ['#/menopauza', 'menopauza', 'Menopauza', 'Objawy, zioła i porady'],
      ['#/ruch', 'ruch', 'Ruch po 50', 'Sarkopenia i ćwiczenia'],
      ['#/banki', 'banki', 'Bańki', 'Gdzie stawiać i gdzie nie'],
      ['#/ulubione', 'ulubione', 'Ulubione', 'Zioła i mieszanki z gwiazdką'],
      ['#/apteczka', 'apteczka', 'Moja apteczka', 'Co mam w domu i co z tego zrobię'],
      ['#/porady', 'porady', 'Porady', 'Parzenie, ciekawostki, słowniczek'],
      ['#/przypomnienia', 'przypomnienia', 'Przypomnienia', 'Napar, ćwiczenia, spacer w telefonie'],
      ['#/uwaga', 'uwaga', 'Uwaga!', 'Czego z czym nie łączyć'],
      ['#/labels', 'etykiety', 'Czytam etykiety', 'Znaczki, kody, dodatki'],
      ['#/flour', 'maka', 'Zamiast mąki', 'Dla osób bez glutenu'],
      ['#/pomoc', 'pomoc', 'Na co mi to pomoże?', 'Wpisz dolegliwość']
    ];
    const mine = [
    ];
    const mo = Z.calendar[new Date().getMonth()];
    const dayTip = [...Z.tips, ...Z.tips2, ...Z.trivia][Math.floor(Date.now() / 864e5) % (Z.tips.length + Z.tips2.length + Z.trivia.length)];
    return `<section class="hero"><h1 class="motto">W zdrowym ciele zdrowy <span class="mw">ruch</span> <span class="mr">!</span></h1><p>Zioła, mieszanki, dobre nawyki <span class="beat">Stworzone dla Beatki</span></p></section>
      ${dzisCard()}
      ${alertBanner()}
      <a class="today" href="#/kalendarz"><b><i class="mini">${IC.kalendarz}</i> ${mo.m}</b><span>${esc(mo.robimy.split('. ')[0])}.</span></a>
      <div class="today alt"><b><i class="mini ${/wod/i.test(dayTip[0]) ? "" : "om"}">${/wod/i.test(dayTip[0]) ? LU.kropla : LU.pomysl}</i> ${esc(dayTip[0])}</b><span>${esc(dayTip[1])}</span></div>
      <div class="grid g3">${parts.map(p => `<a class="tile" style="--c:#${(PHC[p[1]]||[0,'5f9e3a'])[1]}" href="${p[0]}"><span class="ti">${IC[p[1]] || LUF[p[1]]}</span><b>${p[2]}</b><small>${p[3]}</small></a>`).join('')}<a class="tile wide" style="--c:#5f7d2e" href="#/sposoby"><span class="ti">${LUF.sposoby}</span><span class="wt"><b>Domowe sposoby</b><small>Zioła, sól, ciepło i kuchnia: sprawdzone sposoby na dolegliwości, krok po kroku</small></span></a></div>
      ${installCard()}${noteBox()}`;
  }

  /* INSTALACJA NA TELEFONIE */
  let instEv = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); instEv = e; });
  window.addEventListener('appinstalled', () => { instEv = null; document.querySelectorAll('.inst').forEach(x => x.remove()); });
  function installCard() {
    if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone) return '';
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const st = ios
      ? ['Otwórz apkę w <b>Safari</b>', 'Kliknij <b>Udostępnij</b> (kwadrat ze strzałką w górę)', 'Wybierz <b>„Do ekranu początkowego”</b>']
      : ['Kliknij przycisk poniżej', 'Gdyby się nie pojawił: menu przeglądarki <b>⋮</b>', 'Wybierz <b>„Dodaj do ekranu głównego”</b>'];
    return `<div class="inst2"><div class="inst2h"><span class="inst2i"><svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><rect x="13" y="4" width="22" height="40" rx="5"/><path d="M21 8h6"/><path d="M24 17v13M18 25l6 6 6-6" stroke="#f2b705"/></svg></span>
      <div><b>Dodaj Niezłe Ziółko na ekran telefonu</b><small>Jak zwykła apka: własna ikonka, bez wpisywania adresu, działa też bez internetu</small></div></div>
      <ol class="inst2s">${st.map(x => `<li>${x}</li>`).join('')}</ol>
      <button class="btn" id="instbtn">🌿 Dodaj na ekran główny</button></div>`;
  }
  document.addEventListener('click', e => {
    if (!e.target || e.target.id !== 'instbtn') return;
    if (instEv) { instEv.prompt(); instEv.userChoice.finally(() => { instEv = null; }); }
    else alert('Otwórz menu przeglądarki (⋮) i wybierz „Dodaj do ekranu głównego”.');
  });

  /* ZIOŁA */
  let fq = '', fg = '';
  function vHerbs() {
    return `<h2>🌿 Zioła</h2>
      <input class="inp" id="q" type="search" placeholder="Szukaj ziela lub dolegliwości…" value="${esc(fq)}">
      <div class="chips" id="chips"><button data-g="" class="${fg ? '' : 'on'}">Wszystkie</button>${Z.goals.map(g => `<button data-g="${g[0]}" class="${fg === g[0] ? 'on' : ''}">${g[1]}</button>`).join('')}</div>
      <p class="muted">Pokazuję: <b id="cnt"></b></p><div id="hl"></div>${noteBox()}`;
  }
  function fillHerbs() {
    const q = fq.trim().toLowerCase();
    const list = [...Z.herbs].sort((x, y) => x.n.localeCompare(y.n, 'pl')).filter(h => (!fg || h.g.includes(fg)) && (!q || (h.n + ' ' + h.lat + ' ' + h.na).toLowerCase().includes(q)));
    document.getElementById('cnt').textContent = list.length + ' z ' + Z.herbs.length;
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
  let mg = '';
  function vMixes() {
    return `<h2>🍵 Mieszanki ziołowe</h2><p class="muted">Części to np. łyżeczki. Wymieszaj ziele w słoiku i parz po 1 łyżeczce na szklankę.</p>
      <div class="chips" id="mchips"><button data-g="" class="${mg ? '' : 'on'}">Wszystkie (${Z.mixes.length})</button>${Z.goals.filter(g => Z.mixes.some(m => m.g === g[0])).map(g => `<button data-g="${g[0]}" class="${mg === g[0] ? 'on' : ''}">${g[1]}</button>`).join('')}</div>
      <div id="ml"></div>${noteBox()}`;
  }
  function mixCard(m) {
    return `<details class="card"><summary><span class="hn">${m.ico} ${esc(m.n)}</span></summary>
        <p>${esc(m.for)}</p>
        <ul class="parts">${m.parts.map(p => `<li><b>${p[1]}</b> ${p[1] === 1 ? 'część' : 'części'} – ${esc(p[0])}</li>`).join('')}</ul>
        <p><b>Jak:</b> ${esc(m.how)}</p><div class="warn"><b>⚠️ Uwaga:</b> ${esc(m.warn)}</div>
        <p>${favBtn(mixKey(m))}</p><p class="links">Zioła: ${m.herbs.map(id => herb(id) ? `<a href="#/ziola/${id}">${esc(herb(id).n.split(' (')[0])}</a>` : '').join(', ')}</p></details>`;
  }
  function fillMixes() {
    document.getElementById('ml').innerHTML = Z.mixes.filter(m => !mg || m.g === mg).map(mixCard).join('');
  }
  function bindMixes() {
    document.getElementById('mchips').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      mg = b.dataset.g;
      [...document.querySelectorAll('#mchips button')].forEach(x => x.classList.toggle('on', x.dataset.g === mg));
      fillMixes();
    };
    fillMixes();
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
  const li = arr => `<ul class="pills">${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const cards = arr => arr.map(h => `<div class="card flat"><b>${esc(h[0])}</b><p>${esc(h[1])}</p></div>`).join('');
  const acc = (t, inner) => `<details class="card sec"><summary><span class="hn">${t}</span></summary>${inner}</details>`;
  function vMeno() {
    const m = Z.menopause;
    return `<h2>🌸 Menopauza</h2><p>${esc(m.intro)}</p>
      ${acc('📅 Etapy: przed, w trakcie i po', cards(Z.menoPhases))}
      ${acc('🌡️ Objawy, które mogą się pojawić', li(m.symptoms))}
      ${acc('🌿 Co na jaki objaw (zioła i nawyki)', Z.menoMap.map(r => `<div class="card flat"><b>${esc(r[0])}</b><p class="links">Zioła: ${r[1].map(id => herb(id) ? `<a href="#/ziola/${id}">${esc(herb(id).n.split(' (')[0])}</a>` : '').join(', ')}</p><p>💡 ${esc(r[2])}</p></div>`).join(''))}
      ${acc('✅ Co pomaga na co dzień', cards(m.helps))}
      ${acc('🥗 Jedzenie w menopauzie', cards(Z.menoFood) + '<h3>Przykładowy dzień</h3>' + cards(Z.menoDay))}
      ${acc('💊 Suplementy (z rozsądkiem)', cards(Z.menoSupp))}
      ${acc('🌱 Zioła w menopauzie', m.herbs.map(id => herbCard(herb(id))).join(''))}
      <p><a class="btn" href="#/mieszanki">🍵 Mieszanki ziołowe</a></p>
      ${acc('🧐 Mity i fakty', cards(Z.menoMyths))}
      ${acc('🩺 Badania warte zrobienia', `<ul class="plain">${Z.menoTests.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`)}
      <h3>Z lekarzem</h3><div class="alarm soft"><ul>${m.doctor.map(d => `<li>${esc(d)}</li>`).join('')}</ul></div>
      <p><a class="btn" href="#/ruch">🏃‍♀️ Ruch w menopauzie</a></p>${noteBox()}`;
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
    const all = [...Z.tips, ...Z.tips2];
    return `<h2>💡 Porady</h2>
      <h2>Wybierz temat</h2><p class="muted">Dla wszystkich. Przy niektórych tematach o jedzeniu jest uwaga dla osób bez glutenu.</p>
      <div class="grid g3">${[['parzenie', 'Zioła i parzenie', 'Jak parzyć i stosować'], ['ciekawostki', 'Ciekawostki zielarskie', 'Ciekawostki i słowniczek'], ['duos', 'Duety', 'Co z czym jeść'], ['top', 'Gdzie najwięcej?', 'W czym jest witamina'], ['daily', 'Ile dziennie?', 'Normy dla dorosłych'], ['cooking', 'Gotowanie', 'Jak nie tracić witamin'], ['diab', 'Cukrzyca', 'Informacje dla cukrzyków'], ['gi', 'Indeks glikemiczny', 'Co podnosi cukier'], ['store', 'Przechowywanie', 'Ile co wytrzyma']].map(t => `<a class="tile" style="--c:#${PHC[t[0]][1]}" href="#/${t[0]}"><span class="ti">${LUF[t[0]]}</span><b>${t[1]}</b><small>${t[2]}</small></a>`).join('')}</div>
      <div id="ald-sym"></div>
      <p class="muted">Niezłe Ziółko v${Z.ver}</p>${installCard()}${noteBox()}`;
  }


  function vSposoby() {
    const cats = Z.sposobyCats;
    return `<p><a class="btn ghost" href="#/">‹ Start</a></p><h2>Domowe sposoby</h2>
      <p class="muted">Łagodne, tradycyjne sposoby: zioła, sól, ciepło i kuchnia. Wybierz dolegliwość albo wpisz słowo.</p>
      <input id="sq" class="inp" type="search" placeholder="np. gardło, stopy, sen" autocomplete="off" aria-label="Szukaj sposobu">
      <div class="chips" id="schips"><button type="button" class="on" data-c="">Wszystkie</button>${cats.map(c => `<button type="button" data-c="${c[0]}">${c[1]}</button>`).join('')}</div>
      <div id="slist"></div>
      <div class="soft">To wiedza ogólna i tradycyjna. Nie zastępuje porady lekarza ani leczenia chorób. Przy lekach, w ciąży, przy chorobach przewlekłych i u dzieci zapytaj lekarza lub farmaceutę.</div>`;
  }
  function bindSposoby() {
    const q = document.getElementById('sq'), list = document.getElementById('slist'); let cat = '';
    const norm = s => String(s).toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    function draw() {
      const w = norm(q.value).split(/\s+/).filter(x => x.length > 2).map(x => x.length > 5 ? x.slice(0, -2) : x);
      let out = '';
      Z.sposobyCats.filter(c => !cat || c[0] === cat).forEach(c => {
        const its = Z.sposoby.filter(x => x[1] === c[0] && w.every(k => norm(x[2] + ' ' + x[3] + ' ' + x[4].join(' ') + ' ' + c[1]).includes(k)));
        if (!its.length) return;
        out += `<h3>${esc(c[1])}</h3>` + its.map(x => `<details class="card" id="d-${x[0]}"><summary><span class="hn">${esc(x[2])}</span></summary>
          <p><b>Na co:</b> ${esc(x[3])}</p><p><b>Jak zrobić:</b></p><ol class="steps">${x[4].map(t => `<li>${esc(t)}</li>`).join('')}</ol>
          <div class="soft"><b>Uważaj:</b> ${esc(x[5])}</div></details>`).join('') + `<div class="soft"><b>Kiedy do lekarza:</b> ${esc(c[2])}</div>`;
      });
      list.innerHTML = out || '<p class="muted">Nic nie znalazłam. Spróbuj innego słowa.</p>';
    }
    q.addEventListener('input', draw);
    document.querySelectorAll('#schips button').forEach(b => b.addEventListener('click', () => {
      cat = b.dataset.c; document.querySelectorAll('#schips button').forEach(x => x.classList.toggle('on', x === b)); draw();
    }));
    draw();
  }
  function vParzenie() {
    return `<p><a class="btn ghost" href="#/porady">‹ Porady</a></p><h2>Zioła i parzenie</h2>${cards([...Z.tips, ...Z.tips2])}${noteBox()}`;
  }
  function vCiekawostki() {
    return `<p><a class="btn ghost" href="#/porady">‹ Porady</a></p><h2>Ciekawostki zielarskie</h2>${cards(Z.trivia)}
      <h2>Słowniczek</h2>${Z.glossary.map(g => `<div class="card flat"><b>${esc(g[0])}</b><p>${esc(g[1])}</p></div>`).join('')}${noteBox()}`;
  }

  /* ULUBIONE */
  function vFav() {
    const f = ls.get('fav', []);
    const hs = f.filter(k => k.startsWith('h:')).map(k => herb(k.slice(2))).filter(Boolean);
    const as = f.filter(k => k.startsWith('a:')).map(k => acuById(k.slice(2))).filter(Boolean);
    const ms = f.filter(k => k.startsWith('m:')).map(k => Z.mixes.find(m => mixKey(m) === k)).filter(Boolean);
    return `<h2>⭐ Ulubione</h2>${f.length ? '' : '<p class="muted">Jeszcze nic tu nie ma. W zakładce „Zioła” lub „Mieszanki” rozwiń pozycję i kliknij ☆ „Dodaj do ulubionych”.</p>'}
      ${hs.length ? '<h3>Zioła</h3>' + hs.map(h => herbCard(h)).join('') : ''}
      ${ms.length ? '<h3>Mieszanki</h3>' + ms.map(m => mixCard(m)).join('') : ''}${as.length ? '<h3>Punkty akupresury</h3>' + as.map(p => acuCard(p, true)).join('') : ''}${noteBox()}`;
  }

  /* APTECZKA */
  let pq = '';
  function vPantry() {
    return `<h2>🧺 Moja apteczka</h2><p class="muted">Zaznacz zioła, które masz w domu. Pokażę, jakie mieszanki zrobisz od razu.</p>
      <input class="inp" id="pq" type="search" placeholder="Szukaj ziela…" value="${esc(pq)}">
      <div class="card"><div class="checks" id="plist"></div></div>
      <h3>🍵 Co mogę zrobić</h3><div id="pres"></div>${noteBox()}`;
  }
  function fillPantry() {
    const mine = new Set(ls.get('pantry', []));
    const q = pq.trim().toLowerCase();
    document.getElementById('plist').innerHTML = [...Z.herbs].sort((x, y) => x.n.localeCompare(y.n, 'pl')).filter(h => !q || h.n.toLowerCase().includes(q)).map(h => `<label><input type="checkbox" value="${h.id}"${mine.has(h.id) ? ' checked' : ''}> ${esc(h.n)}</label>`).join('');
    const full = [], part = [];
    Z.mixes.forEach(m => {
      const have = m.herbs.filter(id => mine.has(id)), miss = m.herbs.filter(id => !mine.has(id));
      if (!have.length) return;
      (miss.length === 0 ? full : part).push({ m, miss });
    });
    part.sort((x, y) => x.miss.length - y.miss.length);
    const res = document.getElementById('pres');
    if (!mine.size) { res.innerHTML = '<p class="muted">Zaznacz zioła powyżej.</p>'; return; }
    res.innerHTML = (full.length ? '<p><b>✅ Mogę zrobić od razu:</b></p>' + full.map(x => mixCard(x.m)).join('') : '<p class="muted">Żadnej pełnej mieszanki jeszcze nie zrobisz.</p>')
      + (part.length ? '<p><b>🛒 Brakuje 1–2 ziół:</b></p>' + part.filter(x => x.miss.length <= 2).slice(0, 8).map(x => `<div class="card flat"><b>${esc(x.m.ico + ' ' + x.m.n)}</b><p>Brakuje: ${x.miss.map(id => esc(herb(id).n.split(' (')[0])).join(', ')}</p></div>`).join('') : '');
  }
  function bindPantry() {
    document.getElementById('pq').oninput = e => { pq = e.target.value; fillPantry(); };
    document.getElementById('plist').onchange = e => {
      const s = new Set(ls.get('pantry', []));
      e.target.checked ? s.add(e.target.value) : s.delete(e.target.value);
      ls.set('pantry', [...s]); fillPantry();
    };
    fillPantry();
  }

  /* PRZYPOMNIENIA */
  function vRem() {
    const sel = ls.get('rem', {});
    return `<h2>⏰ Przypomnienia</h2>
      <div class="card"><p>Apka sama nie obudzi telefonu, gdy jest zamknięta. Dlatego zrobię Ci plik do <b>kalendarza w telefonie</b>. Kalendarz przypomni Ci o wybranych rzeczach o ustalonej godzinie.</p></div>
      <p class="muted">Zaznacz, co ma Ci przypominać, i wybierz godzinę.</p>
      ${Z.reminders.map(r => `<div class="card rem"><label class="remh"><input type="checkbox" data-r="${r.id}"${sel[r.id] ? ' checked' : ''}> <b>${esc(r.t)}</b></label>
        <div class="remr"><span>${esc(r.days)}</span><input type="time" data-t="${r.id}" value="${(sel[r.id] && sel[r.id].time) || r.time}"></div></div>`).join('')}
      <p><button class="btn" id="icsbtn">📥 Pobierz do kalendarza</button></p>
      <div class="card flat"><b>Jak to dodać do telefonu</b><p>Po pobraniu otwórz plik (w powiadomieniach lub w „Pobranych”). Telefon zapyta, czy dodać wydarzenia do kalendarza. Zatwierdź. Od tej pory kalendarz będzie Ci przypominał.</p><p>Aby usunąć, skasuj te wydarzenia w kalendarzu.</p></div>${noteBox()}`;
  }
  function bindRem() {
    const read = () => {
      const o = {};
      document.querySelectorAll('[data-r]').forEach(c => { if (c.checked) o[c.dataset.r] = { time: document.querySelector('[data-t="' + c.dataset.r + '"]').value }; });
      return o;
    };
    document.getElementById('app').onchange = e => { if (e.target.dataset.r || e.target.dataset.t) ls.set('rem', read()); };
    document.getElementById('icsbtn').onclick = () => {
      const o = read(); ls.set('rem', o);
      const ids = Object.keys(o);
      if (!ids.length) { alert('Zaznacz przynajmniej jedno przypomnienie.'); return; }
      const dtstamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
      const days = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
      const pad = n => String(n).padStart(2, '0');
      const ev = ids.map(id => {
        const r = Z.reminders.find(x => x.id === id), tm = o[id].time.split(':');
        const d = new Date(); d.setDate(d.getDate() + 1);
        const by = (r.rr.match(/BYDAY=([A-Z,]+)/) || [])[1];
        if (by) { const set = by.split(','); for (let i = 0; i < 7 && !set.includes(days[d.getDay()]); i++) d.setDate(d.getDate() + 1); }
        const start = '' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(tm[0]) + pad(tm[1]) + '00';
        return ['BEGIN:VEVENT', 'UID:zs-' + id + '@ziolowy-spokoj', 'DTSTAMP:' + dtstamp, 'DTSTART:' + start, 'DURATION:PT15M', 'RRULE:' + r.rr,
          'SUMMARY:' + r.t.replace(/^\S+\s/, ''), 'DESCRIPTION:' + r.desc, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + r.t.replace(/^\S+\s/, ''), 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT'].join('\r\n');
      });
      const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ziolowy Spokoj//PL', 'CALSCALE:GREGORIAN', ...ev, 'END:VCALENDAR'].join('\r\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
      a.download = 'ziolowy-spokoj-przypomnienia.ics';
      document.body.appendChild(a); a.click(); a.remove();
    };
  }

  /* KALENDARZ ZIÓŁ */
  function vCal() {
    const now = new Date().getMonth();
    return `<h2><i class="mini">${IC.kalendarz}</i> Kalendarz ziół</h2><p class="muted">Co i kiedy zbierać oraz robić w ciągu roku. Zbieraj tylko to, co dobrze znasz, z dala od dróg i pól opryskiwanych.</p>
      ${Z.calendar.map((c, i) => `<details class="card"${i === now ? ' open' : ''}><summary><span class="hn">${i === now ? '👉 ' : ''}${c.m}</span></summary>
        <p>${esc(c.robimy)}</p>
        ${c.zbiory.length ? `<p class="links"><b>Zbiory:</b> ${c.zbiory.map(id => herb(id) ? `<a href="#/ziola/${id}">${esc(herb(id).n.split(' (')[0])}</a>` : '').join(', ')}</p>` : ''}
        <p class="links"><b>Mieszanki na ten czas:</b> ${c.mix.map(esc).join(', ')}</p>
        <div class="warn">⚠️ ${esc(c.uwaga)}</div></details>`).join('')}${noteBox()}`;
  }


  /* KALENDARZ DNIA: dzień tygodnia, święta, imieniny, przysłowie */
  function dzisCard() {
    const t = Z.dzis(new Date());
    const dt = t.date.toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long' });
    return `<details class="dzis"><summary><small>${esc(dt.charAt(0).toUpperCase() + dt.slice(1))}</small>${t.names.length ? `<span><i class="mini sm">${LU.swieto}</i> ${esc(t.names[0])}</span>` : ''}<em>więcej ▾</em></summary>
      ${t.names.length > 1 ? `<p><i class="mini sm">${LU.swieto}</i> ${t.names.slice(1, 3).map(esc).join(' · ')}</p>` : ''}
      ${t.saints ? `<p><i class="mini om">${LU.kwiat}</i> <b>Imieniny:</b> ${esc(t.saints)}</p>` : ''}
      <p class="dzis-p">„${esc(t.proverb)}”</p></details>`;
  }

  /* OSTRZEŻENIA SANEPIDU (GIS) */
  function alertBanner() {
    const f = Z.alerts.fresh(); if (!f.length) return '';
    return `<a class="gisbar" href="#/sanepid"><span class="gisx">!</span><span class="gist"><b>Sanepid: ${f.length} ${f.length === 1 ? 'nowe ostrzeżenie' : (f.length % 10 >= 2 && f.length % 10 <= 4 && (f.length < 12 || f.length > 14) ? 'nowe ostrzeżenia' : 'nowych ostrzeżeń')}</b><small>${esc(Z.alerts.date(f[0].date))}: ${esc(Z.alerts.short(f[0].title).slice(0, 90))}…</small></span><span class="gisg">›</span></a>`;
  }
  function vGis() {
    const A = Z.alerts, fresh = A.fresh(), rel = A.relevant();
    const row = x => `<a class="gisrow${fresh.indexOf(x) >= 0 ? ' new' : ''}" href="${esc(x.url)}" target="_blank" rel="noopener"><small>${fresh.indexOf(x) >= 0 ? 'NOWE · ' : ''}${esc(A.date(x.date))}</small><span>${esc(A.short(x.title))}</span></a>`;
    const html = `<h2>Ostrzeżenia sanepidu</h2>
      <p class="muted">Ostrzeżenia Głównego Inspektoratu Sanitarnego o żywności i suplementach. ${A.checked ? 'Sprawdzone: ' + esc(A.date(A.checked)) + '.' + (A.stale() ? ' Lista może być nieaktualna.' : '') : ''}</p>
      ${rel.length ? rel.slice(0, 8).map(row).join('') : '<div class="card flat"><p>Teraz nie ma ostrzeżeń.</p></div>'}
      <p><a class="btn" href="https://www.gov.pl/web/gis/ostrzezenia" target="_blank" rel="noopener">Wszystkie ostrzeżenia GIS</a></p>${noteBox()}`;
    A.read();
    return html;
  }

  /* AKUPRESURA */
  const acuById = id => Z.acu.find(p => p.id === id);
  function acuCard(p, noId) {
    return `<details class="card acu"${noId ? '' : ` id="a-${p.id}"`}><summary><span class="acuthumb">${Z.acuSvg(p.reg, p.pts.map(x => [x[0], x[1], '']))}</span><span class="hname"><span class="hn">${esc(p.pl)}</span><span class="hl">${esc(p.id.replace('EXHN', 'EX-HN'))} · ${esc(p.n)}${p.ciaza ? ' · ⚠️ ciąża' : ''}</span></span></summary>
      <figure class="hpic">${Z.acuSvg(p.reg, p.pts, p.meas)}<figcaption>${esc(Z.regionCap[p.reg])}. Rysunek poglądowy: kieruj się opisem i własnym ciałem.</figcaption></figure>
      <p><b>📍 Gdzie:</b> ${esc(p.where)}</p><p><b>🎯 Na co:</b> ${esc(p.use)}</p><p><b>👆 Jak:</b> ${esc(p.how)}</p>
      ${p.warn ? `<div class="warn">⚠️ ${esc(p.warn)}</div>` : ''}<p>${favBtn('a:' + p.id)}</p></details>`;
  }
  function vAcu() {
    const groups = [...new Set(Z.acu.map(p => p.grp))];
    return `<h2>👆 Akupresura</h2>
      <div class="card"><p>${esc(Z.acuIntro)}</p></div>
      <h3>🧭 Jak to robić</h3>${cards(Z.acuHow)}<figure class="hpic">${Z.fingerSvg}<figcaption>Mierz palcami własnej dłoni (dłoń każdego jest inna).</figcaption></figure>
      <h3>✅ Zestawy na dolegliwości</h3><p class="muted">Kliknij zestaw, żeby zobaczyć punkty.</p>
      ${Z.acuSets.map(st => `<details class="card"><summary><span class="hn">${st[0]}</span></summary>${st[1].map(id => acuCard(acuById(id), true)).join('')}<p class="muted">Każdy punkt 30–60 sekund, 1–2 razy dziennie.</p></details>`).join('')}
      <h3>📍 Wszystkie punkty (${Z.acu.length})</h3>
      ${groups.map(g => `<h4>${esc(g)}</h4>${Z.acu.filter(p => p.grp === g).map(p => acuCard(p)).join('')}`).join('')}
      <h3>🛑 Kiedy nie i uważaj</h3><div class="alarm"><ul>${Z.acuStop.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>${noteBox()}`;
  }

  /* BAŃKI */
  function cupCard(p) {
    return `<details class="card acu"><summary><span class="acuthumb cupthumb">${Z.cupSvg(p.fig, p.o)}</span><span class="hname"><span class="hn">${p.ico} ${esc(p.n)}</span><span class="hl">${esc(p.type)}</span></span></summary>
      <figure class="hpic">${Z.cupSvg(p.fig, p.o)}<figcaption>Rysunek poglądowy. Numery to kolejność baniek, strzałki to kierunek ruchu bańki.</figcaption></figure>
      <p><b>🎯 Na co:</b> ${esc(p.for)}</p><p><b>📍 Gdzie:</b> ${esc(p.where)}</p><p><b>🔴 Ile baniek:</b> ${esc(p.cups)} <b>⏱️ Czas:</b> ${esc(p.time)}</p>
      <p><b>Krok po kroku:</b></p><ol class="steps">${p.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
      ${p.warn ? `<div class="warn">⚠️ ${esc(p.warn)}</div>` : ''}</details>`;
  }
  function vCup() {
    return `<h2>🔴 Bańki</h2><div class="card"><p>${esc(Z.cupIntro)}</p></div>
      <div class="alarm"><b>⛔ Najpierw sprawdź, czy możesz</b><ul>${Z.cupNo.slice(0, 5).map(x => `<li>${esc(x)}</li>`).join('')}</ul><p><a href="#/banki-nie">Pełna lista przeciwwskazań</a></p></div>
      <h3>🧰 Rodzaje baniek</h3>${Z.cupTypes.map(t => `<div class="card flat"><b>${esc(t[0])}</b> <span class="tag">${esc(t[2])}</span><p>${esc(t[1])}</p></div>`).join('')}
      <h3>📋 Przygotowanie</h3><ul class="plain">${Z.cupPrep.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <h3>✅ Gdzie i jak stawiać (z rysunkami)</h3>${Z.cupProtocols.map(cupCard).join('')}
      <h3>🪜 Ogólnie krok po kroku</h3>${Z.cupSteps.map(s => `<div class="card flat step"><span class="sn">${s[0]}</span><div><b>${esc(s[1])}</b><p>${esc(s[2])}</p></div></div>`).join('')}
      <h3>🚫 Gdzie NIE stawiać</h3>
      <div class="twin"><figure class="hpic">${Z.cupSvg(Z.cupNoFront.fig, Z.cupNoFront.o)}<figcaption>Przód</figcaption></figure><figure class="hpic">${Z.cupSvg(Z.cupNoBack.fig, Z.cupNoBack.o)}<figcaption>Tył</figcaption></figure></div>
      ${Z.cupNoList.map(x => `<div class="combo stop"><b>⛔ ${esc(x[0])}</b><p>${esc(x[1])}</p></div>`).join('')}
      <h3>🔎 Co oznaczają ślady</h3>${cards(Z.cupMarks)}
      <h3>🌿 Po zabiegu</h3><ul class="plain">${Z.cupAfter.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <h3>⚠️ Najczęstsze błędy</h3><ul class="plain">${Z.cupMistakes.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <h3>🚫 Przeciwwskazania</h3><div class="alarm"><ul>${Z.cupNo.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <h3>❓ Pytania</h3>${cards(Z.cupFaq)}${noteBox()}`;
  }

  const routes = { '': [vStart, null, 'home'], ziola: [vHerbs, bindHerbs, 'ziola'], mieszanki: [vMixes, bindMixes, 'mieszanki'], uwaga: [vWarn, bindWarn, 'uwaga'], menopauza: [vMeno, null, 'menopauza'], ruch: [vMove, bindMove, 'ruch'], sposoby: [vSposoby, bindSposoby, 'home'], pomoc: [Z.pomoc.view, Z.pomoc.bind, 'home'], parzenie: [vParzenie, null, 'home'], ciekawostki: [vCiekawostki, null, 'home'], porady: [vTips, () => ZALD.symptomBox(document.getElementById('ald-sym')), 'home'], ulubione: [vFav, null, 'home'], apteczka: [vPantry, bindPantry, 'home'], przypomnienia: [vRem, bindRem, 'home'], kalendarz: [vCal, null, 'home'], sanepid: [vGis, null, 'home'], akupresura: [vAcu, null, 'home'], banki: [vCup, null, 'home'], 'banki-nie': [vCup, null, 'home'] };
  const backTips = '<a class="btn ghost block lnk" href="#/porady">‹ Porady</a>';
  Object.keys(ZALD.routes).forEach(k => { routes[k] = [() => '<div id="ald"></div>' + (['labels', 'signs', 'plu', 'eggs', 'health', 'flour'].includes(k) ? '' : backTips), () => ZALD.routes[k](location.hash.replace(/^#\/?/, '').split('/')), 'home']; });
  function render() {
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const r = routes[parts[0]] || routes[''];
    $app.innerHTML = r[0]() + '<p class="sign">stworzone przez: aNitka ;)</p>';
    if (r[1]) r[1]();
    document.querySelectorAll('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.t === r[2]));
    if (parts[0] === 'akupresura' && parts[1]) { const el = document.getElementById('a-' + parts[1]); if (el) { el.open = true; el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -70); } } else if (parts[0] === 'ziola' && parts[1]) {
      fq = ''; fg = ''; fillHerbs();
      const el = document.getElementById('h-' + parts[1]);
      if (el) { el.open = true; el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -70); }
    } else if (parts[0] === 'sposoby' && parts[1]) {
      const el = document.getElementById('d-' + parts[1]); if (el) { el.open = true; el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -70); }
    } else window.scrollTo(0, 0);
  }
  document.querySelectorAll('#tabs a').forEach(a => { const k = a.dataset.t === 'home' ? 'home' : a.dataset.t; a.querySelector('span').innerHTML = (k === 'home' ? phi('house', '5f9e3a') : IC[k]); });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-fav]'); if (!b) return;
    const k = b.dataset.fav, f = new Set(ls.get('fav', []));
    f.has(k) ? f.delete(k) : f.add(k); ls.set('fav', [...f]);
    const on = f.has(k); b.classList.toggle('on', on); b.textContent = on ? '★ W ulubionych' : '☆ Dodaj do ulubionych';
  });
  window.addEventListener('hashchange', render);
  render();
  Z.alerts.load(() => { if (['', 'sanepid'].includes(location.hash.replace(/^#\/?/, '').split('/')[0])) render(); });
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js');
})();
