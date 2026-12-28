/* Ziołowy Spokój – akupresura (nacisk palcami na punkty). Rysunki poglądowe są wykonane własnoręcznie w kodzie.
   Informacje ogólne i tradycyjne. Nie zastępują porady lekarza. */
(function () {
  const Z = window.ZS = window.ZS || {};
  const SK = '#f7e8db', LN = '#1c6f7a';
  /* części ciała: ['l', ścieżka, grubość] = gruba linia z zaokrąglonymi końcami (palec, ręka, noga); ['f', ścieżka] = wypełniony kształt */
  const body = (parts, t) => (t = t || 5, parts).map(p => p[0] === 'l' ? `<path d="${p[1]}" fill="none" stroke="${LN}" stroke-width="${p[2] + t}" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="${p[1]}" fill="${LN}" stroke="${LN}" stroke-width="${t}" stroke-linejoin="round"/>`).join('')
    + parts.map(p => p[0] === 'l' ? `<path d="${p[1]}" fill="none" stroke="${SK}" stroke-width="${p[2]}" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="${p[1]}" fill="${SK}"/>`).join('');
  const thin = s => `<g fill="none" stroke="#b9987f" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${s}</g>`;
  const dash = s => `<g fill="none" stroke="#1c6f7a" stroke-width="1.3" stroke-dasharray="5 4" opacity=".6">${s}</g>`;
  const txt = (x, y, t, a, sz) => `<text x="${x}" y="${y}" font-size="${sz || 10}" fill="#4d605a" text-anchor="${a || 'middle'}" font-family="Segoe UI,Arial">${t}</text>`;
  const ell = (cx, cy, rx, ry) => `M${cx - rx} ${cy} a${rx} ${ry} 0 1 0 ${rx * 2} 0 a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`;

  const R = {}, CAP = {};
  const handParts = [['f', 'M64 124 H146 V176 Q146 202 122 202 H88 Q64 202 64 176 Z'], ['l', 'M74 128 V54', 19], ['l', 'M95 128 V40', 20], ['l', 'M116 128 V50', 19], ['l', 'M136 134 V72', 17], ['l', 'M72 158 L36 120', 21], ['l', 'M104 186 V218', 56]];
  R.dlon_grzbiet = body(handParts) + thin('<path d="M70 52 Q74 48 78 52M91 38 Q95 34 99 38M112 48 Q116 44 120 48M132 70 Q136 66 140 70"/><path d="M66 128 H82M88 126 H104M110 128 H124M128 134 H144"/>');
  CAP.dlon_grzbiet = 'Grzbiet prawej dłoni (palce do góry)';
  R.dlon_wnetrze = body(handParts) + thin('<path d="M68 136 Q100 160 142 138"/><path d="M70 156 Q100 176 138 164"/><path d="M66 132 Q76 170 96 196"/>');
  CAP.dlon_wnetrze = 'Wnętrze prawej dłoni (palce do góry)';
  R.przedramie = body([['l', 'M100 0 V150', 64], ['f', 'M62 146 H138 V188 Q138 214 116 214 H84 Q62 214 62 188 Z'], ['l', 'M72 186 L38 158', 22]]) + thin('<path d="M66 146 H134" stroke-width="2.2"/><path d="M94 10 V138M108 10 V138"/>') + txt(6, 16, '← kciuk', 'start', 9) + txt(194, 16, 'mały palec →', 'end', 9);
  CAP.przedramie = 'Wnętrze lewego przedramienia (dłonią do góry)';
  R.twarz = body([['f', 'M100 24 C142 24 160 60 158 100 C156 142 134 190 100 192 C66 190 44 142 42 100 C40 60 58 24 100 24Z'], ['f', ell(40, 112, 9, 18)], ['f', ell(160, 112, 9, 18)], ['l', 'M100 180 V214', 40]]) +
    `<path d="M42 100 C34 50 70 16 100 16 C130 16 166 50 158 100 C152 70 130 50 100 50 C70 50 48 70 42 100Z" fill="#d6bda6" stroke="${LN}" stroke-width="2"/>` +
    thin('<path d="M62 86 Q76 76 92 84M108 84 Q124 76 138 86" stroke-width="2.2"/><path d="M66 102 Q78 94 90 102 Q78 108 66 102ZM110 102 Q122 94 134 102 Q122 108 110 102Z"/><path d="M100 108 V134 Q92 142 86 136M100 134 Q108 142 114 136"/><path d="M82 160 Q100 172 118 160" stroke-width="2"/>');
  CAP.twarz = 'Twarz (widok z przodu)';
  R.glowa_gora = body([['f', ell(100, 116, 72, 72)], ['f', ell(26, 116, 8, 18)], ['f', ell(174, 116, 8, 18)], ['f', 'M86 52 L100 28 L114 52 Z']]) + dash('<path d="M100 44 V188M30 116 H170"/>') + txt(100, 16, 'przód (nos)', 'middle', 9);
  CAP.glowa_gora = 'Głowa widziana z góry';
  R.kark_plecy = body([['f', 'M100 126 C62 128 30 138 16 166 L8 216 H192 L184 166 C170 138 138 128 100 126Z'], ['l', 'M100 90 V140', 40], ['f', ell(100, 60, 46, 54)], ['f', ell(52, 66, 7, 14)], ['f', ell(148, 66, 7, 14)]]) +
    `<path d="M54 64 C54 30 76 12 100 12 C124 12 146 30 146 64 C140 40 124 34 100 34 C76 34 60 40 54 64Z" fill="#d6bda6"/>` + thin('<path d="M100 40 V150"/><path d="M62 112 Q100 120 138 112"/>');
  CAP.kark_plecy = 'Kark i ramiona (widok z tyłu)';
  R.plecy = body([['f', 'M22 28 C44 8 72 4 100 4 C128 4 156 8 178 28 C186 62 166 98 160 132 C156 162 170 192 176 216 H24 C30 192 44 162 40 132 C34 98 14 62 22 28Z']]) + thin('<path d="M58 26 C48 50 54 82 76 92 C86 76 84 48 70 30Z"/><path d="M142 26 C152 50 146 82 124 92 C114 76 116 48 130 30Z"/><path d="M56 104 Q100 118 144 104"/><path d="M50 182 Q100 162 150 182"/>') + dash('<path d="M100 8 V214"/><path d="M36 140 H164"/>') ;
  CAP.plecy = 'Plecy – dolna część (widok z tyłu)';
  R.podkolanie = body([['l', 'M100 -10 V90', 76], ['l', 'M100 112 V224', 54]]) + thin('<path d="M66 100 Q100 112 134 100"/><path d="M86 112 V190M114 112 V190"/>');
  CAP.podkolanie = 'Tył lewego kolana (widok z tyłu)';
  R.brzuch = body([['f', 'M22 28 C44 8 72 4 100 4 C128 4 156 8 178 28 C186 62 166 98 160 132 C156 162 170 192 176 216 H24 C30 192 44 162 40 132 C34 98 14 62 22 28Z']]) + thin('<path d="M56 22 Q80 32 100 28 Q120 32 144 22"/><path d="M100 88 C78 84 60 72 52 50M100 88 C122 84 140 72 148 50"/><circle cx="72" cy="52" r="3.5"/><circle cx="128" cy="52" r="3.5"/><circle cx="100" cy="140" r="3"/>') + dash('<path d="M100 30 V88"/>') ;
  CAP.brzuch = 'Tułów (widok z przodu)';
  R.noga_przod = body([['f', 'M62 0 C58 40 64 90 72 140 C74 170 76 196 80 216 H122 C126 196 128 170 130 140 C138 90 142 40 138 0Z']]) + thin('<path d="'+ell(100, 34, 18, 15)+'"/><path d="M94 62 V204"/>') + txt(100, 38, 'rzepka', 'middle', 8.5) + txt(170, 206, 'zewnątrz →', 'middle', 9) + txt(30, 206, '← wewnątrz', 'middle', 9);
  CAP.noga_przod = 'Przód prawej nogi (kolano i goleń), widok od góry';
  R.noga_bok = body([['f', 'M54 0 C48 50 58 100 68 150 C70 180 74 200 78 216 H118 C122 190 124 150 130 100 C136 60 134 30 130 0Z'], ]) + thin('<path d="'+ell(126, 38, 11, 14)+'"/><path d="'+ell(84, 92, 10, 10)+'"/><path d="M86 104 V200"/>') + txt(160, 38, 'rzepka', 'middle', 8.5) + txt(34, 80, 'główka', 'middle', 8.5) + txt(34, 91, 'strzałki', 'middle', 8.5);
  CAP.noga_bok = 'Zewnętrzna strona prawej nogi pod kolanem';
  R.noga_wewn = body([['f', 'M68 0 H132 C130 60 128 110 128 150 C130 162 140 168 158 174 C186 180 194 198 176 210 C150 220 100 218 84 210 C76 198 78 178 76 158 C74 110 68 60 68 0Z']]) + thin('<path d="'+ell(104, 170, 11, 11)+'"/><path d="M118 6 V160"/>') + txt(104, 198, 'kostka', 'middle', 9) ;
  CAP.noga_wewn = 'Wewnętrzna strona prawej stopy i podudzia';
  const toesR = [['l', 'M88 72 V42', 24], ['l', 'M107 66 V34', 15], ['l', 'M122 68 V38', 14], ['l', 'M135 74 V48', 13], ['l', 'M146 82 V60', 12]];
  const footP = ['f', 'M62 208 C50 160 58 120 70 92 L78 68 H138 C142 100 148 130 150 160 C152 192 142 208 120 214 C96 220 72 216 62 208Z'];
  R.stopa_grzbiet = body([footP, ...toesR]) + thin('<path d="M90 76 Q94 110 99 140M106 70 Q104 108 100 140"/><path d="M98 44 V72M114 40 V68M129 44 V72M141 50 V78"/>');
  CAP.stopa_grzbiet = 'Grzbiet prawej stopy (palce do góry, duży palec po lewej)';
  const toesS = [['l', 'M112 72 V42', 24], ['l', 'M93 66 V34', 15], ['l', 'M78 68 V38', 14], ['l', 'M65 74 V48', 13], ['l', 'M54 82 V60', 12]];
  R.stopa_podeszwa = body([['f', 'M138 208 C150 160 142 120 130 92 L122 68 H62 C58 100 52 130 50 160 C48 192 58 208 80 214 C104 220 128 216 138 208Z'], ...toesS]) + thin('<path d="M68 90 Q100 104 130 92"/><path d="M60 150 C80 128 112 128 136 150"/><path d="M103 44 V72M86 40 V68M71 44 V72M59 50 V78"/>');
  CAP.stopa_podeszwa = 'Podeszwa prawej stopy (palce do góry, duży palec po prawej)';

  const bar = (y, n, w, t) => `<rect x="14" y="${y}" width="${w}" height="26" rx="13" fill="#f7e8db" stroke="#1c6f7a" stroke-width="2"/>${[...Array(n)].map((_, i) => i ? `<path d="M${14 + i * (w / n)} ${y + 4} V${y + 22}" stroke="#b9987f" stroke-width="1.5"/>` : '').join('')}<text x="${w + 26}" y="${y + 17}" font-size="12" font-weight="700" fill="#0b4f58" font-family="Segoe UI,Arial">${t}</text>`;
  Z.fingerSvg = `<svg class="acusvg" viewBox="0 0 260 150" role="img" aria-label="Miara w palcach">${bar(10, 1, 36, '1 palec (kciuk) ≈ 1 cun')}${bar(48, 2, 72, '2 palce ≈ 1,5 cun')}${bar(86, 3, 108, '3 palce ≈ 2 cun')}${bar(122, 4, 144, '4 palce ≈ 3 cun')}</svg>`;
  Z.regions = R; Z.regionCap = CAP;
  Z.draw = { body, thin, dash, txt, ell, SK, LN };

  /* rysunek punktu: region + znaczniki. pts = [[x,y,'etykieta',dx,dy], ...] */
  Z.acuSvg = (region, pts, meas) => `<svg class="acusvg" viewBox="0 0 200 220" role="img" aria-label="Rysunek poglądowy położenia punktu">${R[region]}${(meas || []).map(m => `<g><path d="M${m[0]} ${m[1]} L${m[2]} ${m[3]}" stroke="#1c6f7a" stroke-width="2" stroke-dasharray="6 4"/><circle cx="${m[0]}" cy="${m[1]}" r="3" fill="#1c6f7a"/><rect x="${(m[0] + m[2]) / 2 - m[4].length * 3.1 - 6}" y="${(m[1] + m[3]) / 2 - 8}" width="${m[4].length * 6.2 + 12}" height="16" rx="8" fill="#e6f2f3" stroke="#1c6f7a" stroke-width="1.2"/><text x="${(m[0] + m[2]) / 2}" y="${(m[1] + m[3]) / 2 + 3.5}" font-size="9.5" font-weight="700" fill="#0b4f58" text-anchor="middle" font-family="Segoe UI,Arial">${m[4]}</text></g>`).join('')}${pts.map(p => {
    const dx = p[3] != null ? p[3] : (p[0] < 100 ? -34 : 34), dy = p[4] != null ? p[4] : -22;
    const lx = Math.max(24, Math.min(176, p[0] + dx)), ly = Math.max(14, Math.min(206, p[1] + dy));
    const w = p[2] ? p[2].length * 6.4 + 12 : 0;
    return `<g><circle cx="${p[0]}" cy="${p[1]}" r="14" fill="#f2b705" opacity=".3"><animate attributeName="r" values="10;16;10" dur="2s" repeatCount="indefinite"/></circle>${p[2] ? `<path d="M${p[0]} ${p[1]} L${lx} ${ly}" stroke="#0b4f58" stroke-width="1.4"/><rect x="${lx - w / 2}" y="${ly - 9}" width="${w}" height="18" rx="9" fill="#fff" stroke="#0b4f58" stroke-width="1.4"/><text x="${lx}" y="${ly + 4}" font-size="11" font-weight="700" fill="#0b4f58" text-anchor="middle" font-family="Segoe UI,Arial">${p[2]}</text>` : ''}<circle cx="${p[0]}" cy="${p[1]}" r="6.5" fill="#f2b705" stroke="#0b4f58" stroke-width="2.4"/></g>`;
  }).join('')}</svg>`;

  /* PUNKTY: ciaza = ostrożnie lub nie w ciąży */
  Z.acu = [
    { id: 'LI4', n: 'Hegu', pl: 'Dolina połączenia', reg: 'dlon_grzbiet', pts: [[64, 134, 'LI4', -26, -34]], grp: 'Dłoń i ręka', ciaza: true,
      where: 'Na grzbiecie dłoni, w mięsistym miejscu między kciukiem a palcem wskazującym. Gdy zbliżysz kciuk do wskazującego, powstaje „górka”. Punkt jest na jej szczycie, bliżej kości palca wskazującego.',
      use: 'Ból głowy, ból zęba, napięcie karku, stres, katar.', how: 'Ucisk kciukiem drugiej ręki, 30–60 sekund, mocno, ale bez ostrego bólu. Obie dłonie.',
      warn: 'NIE w ciąży (może pobudzać skurcze).' },
    { id: 'PC6', n: 'Neiguan', pl: 'Wewnętrzna brama', reg: 'przedramie', meas: [[80,146,80,94,'3 palce']], pts: [[101, 94, 'PC6', 44, -20]], grp: 'Dłoń i ręka',
      where: 'Na wewnętrznej stronie przedramienia, trzy palce (wskazujący, środkowy, serdeczny razem) nad fałdem nadgarstka, pośrodku między dwoma wyraźnymi ścięgnami.',
      use: 'Mdłości, choroba lokomocyjna, kołatania serca z niepokoju, bezsenność, napięcie.', how: 'Ucisk kciukiem 1–2 minuty, powoli, z oddychaniem. Obie ręce. Najlepiej zbadany punkt, szczególnie przy mdłościach.',
      warn: 'Kołatania, które nie mijają – do lekarza.' },
    { id: 'HT7', n: 'Shenmen', pl: 'Brama ducha', reg: 'przedramie', pts: [[122, 146, 'HT7', 40, 22]], grp: 'Dłoń i ręka',
      where: 'Na fałdzie nadgarstka od strony małego palca, w małym zagłębieniu obok kości (kostki grochowatej) po stronie kciuka.',
      use: 'Gorszy sen, niepokój, drażliwość, kołatania serca ze stresu, napięcie.', how: 'Delikatny ucisk lub kółka kciukiem, 1–2 minuty, wieczorem. Obie ręce.', warn: '' },
    { id: 'LU7', n: 'Lieque', pl: 'Przerwany szereg', reg: 'przedramie', meas: [[60,146,60,111,'2 palce']], pts: [[78, 111, 'LU7', -40, -10]], grp: 'Dłoń i ręka',
      where: 'Na zewnętrznej (kciukowej) stronie przedramienia, ok. dwóch palców nad fałdem nadgarstka, w rowku tuż przy kości.',
      use: 'Sztywność karku, kaszel, początek przeziębienia, ból głowy.', how: 'Ucisk kciukiem lub kółka, 30–60 sekund. Obie ręce.', warn: '' },
    { id: 'PC8', n: 'Laogong', pl: 'Pałac pracy', reg: 'dlon_wnetrze', pts: [[104, 158, 'PC8', 40, -34]], grp: 'Dłoń i ręka',
      where: 'Pośrodku dłoni, w miejscu, które dotyka czubek środkowego palca, gdy zwiniesz dłoń w pięść.',
      use: 'Napięcie, stres, spocone dłonie, niepokój.', how: 'Delikatny ucisk kciukiem lub kółka, 1 minuta. Obie dłonie.', warn: '' },
    { id: 'EXHN3', n: 'Yintang', pl: 'Pieczęć', reg: 'twarz', pts: [[100, 82, 'Yintang', 0, -48]], grp: 'Głowa i twarz',
      where: 'Dokładnie pośrodku między brwiami, nad nasadą nosa.',
      use: 'Spokój, zasypianie, ból głowy w czole, zatoki, napięcie.', how: 'Lekki ucisk lub małe kółka opuszką palca, 1–2 minuty, z wolnym oddechem.', warn: '' },
    { id: 'EXHN5', n: 'Taiyang', pl: 'Skroń („słońce”)', reg: 'twarz', pts: [[52, 92, 'Taiyang', 4, -50], [148, 92, '']], grp: 'Głowa i twarz',
      where: 'W zagłębieniu na skroni, ok. 1 cm za połową odległości między zewnętrznym końcem brwi a zewnętrznym kącikiem oka.',
      use: 'Ból głowy, migrena, zmęczone oczy, napięcie.', how: 'Delikatne kółka dwoma palcami po obu stronach, 1–2 minuty.', warn: 'Przy bardzo silnym, nagłym bólu głowy – lekarz.' },
    { id: 'BL2', n: 'Zanzhu', pl: 'Zbieranie bambusa', reg: 'twarz', pts: [[90, 84, 'BL2', -30, -48], [110, 84, '']], grp: 'Głowa i twarz',
      where: 'W zagłębieniu na wewnętrznych końcach brwi, tuż przy nosie.',
      use: 'Zmęczenie oczu, ból czoła, zatoki, napięcie po pracy przy komputerze.', how: 'Ucisk opuszkami palców wskazujących po obu stronach, 30 sekund.', warn: '' },
    { id: 'LI20', n: 'Yingxiang', pl: 'Powitanie zapachu', reg: 'twarz', pts: [[88, 138, 'LI20', -40, 30], [112, 138, '']], grp: 'Głowa i twarz',
      where: 'W bruździe obok skrzydełek nosa, po obu stronach.',
      use: 'Katar, zatkany nos, zatoki, przeziębienie.', how: 'Ucisk lub kółka palcami po obu stronach, 30–60 sekund.', warn: '' },
    { id: 'GV20', n: 'Baihui', pl: 'Sto spotkań', reg: 'glowa_gora', pts: [[100, 116, 'GV20', 56, -40]], grp: 'Głowa i twarz',
      where: 'Na czubku głowy, na przecięciu linii środkowej (od nosa do tyłu głowy) z linią łączącą czubki uszu.',
      use: 'Ból głowy, zawroty, zmęczenie, koncentracja, uczucie przytłoczenia.', how: 'Delikatny ucisk lub stukanie palcami, 1 minuta.', warn: '' },
    { id: 'GB20', n: 'Fengchi', pl: 'Basen wiatru', reg: 'kark_plecy', pts: [[82, 112, 'GB20', -44, 30], [118, 112, '']], grp: 'Kark i plecy',
      where: 'W zagłębieniach u podstawy czaszki, po obu stronach mięśni karku (między kością za uchem a środkiem karku).',
      use: 'Ból głowy, sztywny kark, początek przeziębienia, napięcie, bezsenność.', how: 'Oba kciuki pod czaszką, lekko odchyl głowę, ucisk 1–2 minuty. Przyjemny ból, nie ostry.', warn: '' },
    { id: 'GB21', n: 'Jianjing', pl: 'Studnia barku', reg: 'kark_plecy', pts: [[52, 140, 'GB21', -4, 40], [148, 140, '']], grp: 'Kark i plecy', ciaza: true,
      where: 'Na szczycie barku, w połowie drogi między podstawą szyi a końcem barku.',
      use: 'Napięte barki i kark, ból głowy ze stresu.', how: 'Uchwyć mięsień kciukiem i palcami lub ucisk kciukiem, 30–60 sekund. Obie strony.', warn: 'NIE w ciąży.' },
    { id: 'BL23', n: 'Shenshu', pl: 'Punkt nerek', reg: 'plecy', pts: [[86, 140, 'BL23', -44, 34], [114, 140, '']], grp: 'Kark i plecy', ciaza: true,
      where: 'Na plecach, na wysokości pępka, ok. dwóch palców w bok od kręgosłupa, po obu stronach.',
      use: 'Ból krzyża, zmęczenie, zimne plecy, tradycyjnie także w menopauzie.', how: 'Pięści lub kciuki przez 1 minutę, albo piłeczka tenisowa między plecami a ścianą.', warn: 'Przy chorobie nerek i kręgosłupa – po konsultacji.' },
    { id: 'GV4', n: 'Mingmen', pl: 'Brama życia', reg: 'plecy', pts: [[100, 140, 'GV4', 50, 30]], grp: 'Kark i plecy', ciaza: true,
      where: 'Pośrodku pleców, na wysokości pępka, w zagłębieniu między kręgami.',
      use: 'Zmęczenie, ból i zimno w krzyżu.', how: 'Nie uciskaj mocno kręgosłupa. Rozgrzej dłonie i potrzyj okolicę ciepłą dłonią 1–2 minuty.', warn: 'Nigdy mocnego ucisku na kręgosłup.' },
    { id: 'BL40', n: 'Weizhong', pl: 'Środek zagięcia', reg: 'podkolanie', pts: [[100, 104, 'BL40', 50, -30]], grp: 'Kark i plecy',
      where: 'Pośrodku fałdu za kolanem.',
      use: 'Ból krzyża, sztywność nóg, uczucie ciężkich nóg.', how: 'Bardzo delikatny ucisk lub kółka palcami, 30 sekund. Pod kolanem są naczynia.', warn: 'Nie przy żylakach, zakrzepicy ani bólu łydki.' },
    { id: 'CV17', n: 'Shanzhong', pl: 'Środek klatki', reg: 'brzuch', pts: [[100, 52, 'CV17', 0, -34]], grp: 'Brzuch i klatka',
      where: 'Pośrodku mostka, na wysokości sutków.',
      use: 'Stres, napięcie, uczucie ucisku w piersi z nerwów, płytki oddech.', how: 'Lekkie kółka palcami lub ciepła dłoń, 1 minuta, z głębokim oddechem.', warn: 'Ból w klatce z dusznością lub promieniujący do ręki – pogotowie, nie akupresura.' },
    { id: 'CV12', n: 'Zhongwan', pl: 'Środek żołądka', reg: 'brzuch', pts: [[100, 112, 'CV12', 50, -16]], grp: 'Brzuch i klatka', ciaza: true,
      where: 'Pośrodku brzucha, w połowie drogi między końcem mostka a pępkiem.',
      use: 'Niestrawność, wzdęcia, ciężkość po jedzeniu, zgaga.', how: 'Delikatne kółka dłonią lub palcami zgodnie z ruchem wskazówek zegara, 1–2 minuty, nie po obfitym posiłku.', warn: 'W ciąży nie uciskać brzucha.' },
    { id: 'ST25', n: 'Tianshu', pl: 'Oś nieba', reg: 'brzuch', meas: [[60,140,84,140,'2 palce']], pts: [[84, 140, 'ST25', -44, 34], [116, 140, '']], grp: 'Brzuch i klatka', ciaza: true,
      where: 'Dwa palce w bok od pępka, po obu stronach.',
      use: 'Zaparcia, biegunka, wzdęcia.', how: 'Delikatne kółka palcami, 1–2 minuty, po obu stronach.', warn: 'W ciąży nie uciskać brzucha. Ból brzucha z gorączką – lekarz.' },
    { id: 'CV6', n: 'Qihai', pl: 'Morze energii', reg: 'brzuch', meas: [[70,140,70,152,'2 palce']], pts: [[100, 152, 'CV6', 50, 26]], grp: 'Brzuch i klatka', ciaza: true,
      where: 'Pośrodku brzucha, ok. dwóch palców poniżej pępka.',
      use: 'Zmęczenie, osłabienie, uczucie zimna w brzuchu.', how: 'Ciepła dłoń z kółkami, 1–2 minuty.', warn: 'W ciąży nie uciskać brzucha.' },
    { id: 'ST36', n: 'Zusanli', pl: 'Trzy mile nogi', reg: 'noga_przod', meas: [[60,49,60,84,'4 palce']], pts: [[104, 84, 'ST36', 48, 22]], grp: 'Noga i stopa',
      where: 'Cztery palce poniżej dolnego brzegu rzepki, ok. jeden palec na zewnątrz od ostrej krawędzi piszczeli (kość goleni).',
      use: 'Energia, trawienie, odporność, zmęczone nogi.', how: 'Ucisk kciukiem 1–2 minuty, mocno. Obie nogi.', warn: '' },
    { id: 'GB34', n: 'Yanglingquan', pl: 'Źródło na wzgórzu', reg: 'noga_bok', pts: [[98, 106, 'GB34', 40, 30]], grp: 'Noga i stopa',
      where: 'Na zewnętrznej stronie nogi, w zagłębieniu przed i poniżej wyczuwalnej kostki pod kolanem (główki kości strzałkowej).',
      use: 'Napięte mięśnie, bóle nóg i stawów, napięcie, wzdęcia.', how: 'Ucisk kciukiem lub kółka, 1 minuta.', warn: '' },
    { id: 'SP6', n: 'Sanyinjiao', pl: 'Spotkanie trzech yin', reg: 'noga_wewn', meas: [[150,170,150,136,'4 palce']], pts: [[111, 136, 'SP6', 44, -30]], grp: 'Noga i stopa', ciaza: true,
      where: 'Na wewnętrznej stronie nogi, cztery palce nad kostką przyśrodkową (wewnętrzną), tuż za tylnym brzegiem piszczeli.',
      use: 'Menopauza, bolesne miesiączki, gorszy sen, trawienie, zimne stopy.', how: 'Ucisk kciukiem 1–2 minuty, obie nogi, wieczorem.', warn: 'NIE w ciąży (może pobudzać skurcze).' },
    { id: 'KI3', n: 'Taixi', pl: 'Wielki strumień', reg: 'noga_wewn', pts: [[86, 172, 'KI3', -34, 30]], grp: 'Noga i stopa',
      where: 'W zagłębieniu między kostką przyśrodkową (wewnętrzną) a ścięgnem Achillesa.',
      use: 'Zmęczenie, bóle pleców, zimne stopy; tradycyjnie wspiera w menopauzie.', how: 'Ucisk kciukiem lub kółka, 1 minuta. Obie nogi.', warn: '' },
    { id: 'LR3', n: 'Taichong', pl: 'Wielki wybuch', reg: 'stopa_grzbiet', pts: [[98, 102, 'LR3', 46, 16]], grp: 'Noga i stopa',
      where: 'Na grzbiecie stopy, w zagłębieniu między kością dużego palca a kością drugiego palca, dwa palce od fałdu między palcami, tam gdzie rowek się kończy.',
      use: 'Stres, drażliwość, napięcie, ból głowy; tradycyjnie także przy uderzeniach gorąca.', how: 'Ucisk kciukiem w rowku, 1 minuta, obie stopy.', warn: '' },
    { id: 'KI1', n: 'Yongquan', pl: 'Tryskające źródło', reg: 'stopa_podeszwa', pts: [[95, 102, 'KI1', 48, 28]], grp: 'Noga i stopa',
      where: 'Na podeszwie, w przedniej jednej trzeciej stopy, pośrodku. Gdy zwiniesz palce, powstaje tam dołek.',
      use: 'Gorszy sen, zimne stopy, niepokój, zawroty.', how: 'Masaż kciukiem lub piłeczką pod stopą, 1–2 minuty, wieczorem.', warn: '' },
    { id: 'PC7', n: 'Daling', pl: 'Wielki kopiec', reg: 'przedramie', meas: [[101, 168, 101, 146, 'fałd']], pts: [[101, 146, 'PC7', -44, 30]], grp: 'Dłoń i ręka',
      where: 'Pośrodku fałdu nadgarstka po wewnętrznej stronie, między dwoma ścięgnami (tak jak PC6, tylko na samym fałdzie).',
      use: 'Niepokój, napięcie, zmęczone i obolałe nadgarstki (praca przy komputerze, telefon).', how: 'Ucisk kciukiem lub kółka, 1 minuta. Obie ręce.', warn: 'Drętwienie palców, które nie mija – do lekarza.' },
    { id: 'TE3', n: 'Zhongzhu', pl: 'Środkowa wysepka', reg: 'dlon_grzbiet', pts: [[126, 146, 'TE3', 30, 34]], grp: 'Dłoń i ręka',
      where: 'Na grzbiecie dłoni, w rowku między kością palca serdecznego a małego, tuż za stawami (kostkami) palców.',
      use: 'Napięcie karku i barków, ból głowy z boku, szumy w uszach z napięcia.', how: 'Ucisk kciukiem, 30–60 sekund. Obie dłonie.', warn: '' },
    { id: 'ST7', n: 'Xiaguan', pl: 'Dolna brama', reg: 'twarz', pts: [[62, 120, 'ST7', -20, -46], [138, 120, '']], grp: 'Głowa i twarz',
      where: 'Przed uchem, w zagłębieniu poniżej kości policzkowej. Wyczujesz je, otwierając i zamykając usta.',
      use: 'Zaciskanie szczęk, ból stawu skroniowo-żuchwowego, ból zęba, napięcie twarzy.', how: 'Delikatne kółka dwoma palcami po obu stronach, usta lekko otwarte, 1 minuta.', warn: 'Przy silnym bólu szczęki lub jej blokowaniu – stomatolog.' },
    { id: 'EXHN1', n: 'Sishencong', pl: 'Czterej strażnicy', reg: 'glowa_gora', pts: [[100, 96, 'EX-HN1', 52, -48], [100, 136, ''], [80, 116, ''], [120, 116, '']], grp: 'Głowa i twarz',
      where: 'Cztery punkty wokół czubka głowy (GV20): przed, za, z lewej i z prawej, każdy ok. 1,5 cm (szerokość kciuka) od środka.',
      use: 'Koncentracja, bezsenność, ból głowy, zmęczenie psychiczne.', how: 'Delikatne stukanie lub kółka opuszkami palców, 1 minuta.', warn: '' },
    { id: 'EXHN22', n: 'Anmian', pl: 'Spokojny sen', reg: 'kark_plecy', pts: [[58, 92, 'Anmian', -2, 46], [142, 92, '']], grp: 'Głowa i twarz',
      where: 'Za uchem, w zagłębieniu poniżej wyrostka kostnego (guzka za uchem), mniej więcej w połowie drogi do GB20.',
      use: 'Bezsenność, niepokój wieczorem, napięcie głowy.', how: 'Delikatne kółka kciukiem, 1–2 minuty, wieczorem. Obie strony.', warn: '' },
    { id: 'GV14', n: 'Dazhui', pl: 'Wielki kręg', reg: 'kark_plecy', pts: [[100, 142, 'GV14', 52, 30]], grp: 'Kark i plecy',
      where: 'Pośrodku karku, w zagłębieniu tuż pod największym wyrostkiem kręgu (wystaje, gdy schylisz głowę).',
      use: 'Sztywny kark, początek przeziębienia, uczucie ciężkości głowy.', how: 'Ciepła dłoń lub lekkie kółka palcem, 1 minuta. Nie uciskaj mocno kręgosłupa.', warn: 'Nie uciskać mocno.' },
    { id: 'BL32', n: 'Ciliao', pl: 'Drugi otwór', reg: 'plecy', pts: [[84, 190, 'BL32', -44, -24], [116, 190, '']], grp: 'Kark i plecy', ciaza: true,
      where: 'Na krzyżu, w zagłębieniach kości krzyżowej (nad pośladkami), ok. 2 palce w bok od linii środkowej.',
      use: 'Ból krzyża, bolesne miesiączki, napięcie dolnej części pleców.', how: 'Kółka kciukami lub pięściami, 1–2 minuty, albo ciepły okład.', warn: 'NIE w ciąży.' },
    { id: 'CV4', n: 'Guanyuan', pl: 'Brama źródła', reg: 'brzuch', meas: [[64, 140, 64, 164, '3 palce']], pts: [[100, 164, 'CV4', 52, 20]], grp: 'Brzuch i klatka', ciaza: true,
      where: 'Pośrodku brzucha, cztery palce (3 cun) poniżej pępka.',
      use: 'Zmęczenie, uczucie zimna, bolesne miesiączki, tradycyjnie wsparcie w menopauzie.', how: 'Ciepła dłoń i wolne kółka, 1–2 minuty. Nie po jedzeniu.', warn: 'W ciąży nie uciskać brzucha.' },
    { id: 'SP9', n: 'Yinlingquan', pl: 'Źródło na wzgórzu', reg: 'noga_wewn', pts: [[114, 26, 'SP9', 42, 24]], grp: 'Noga i stopa',
      where: 'Na wewnętrznej stronie nogi, w zagłębieniu pod kolanem, pod wypukłym brzegiem kości piszczelowej.',
      use: 'Obrzęki i ciężkie nogi, wzdęcia, uczucie ciężkości.', how: 'Ucisk kciukiem pod kością, w górę, 1 minuta. Obie nogi.', warn: 'Nie przy żylakach, zakrzepicy i bólu łydki.' },
    { id: 'ST40', n: 'Fenglong', pl: 'Obfity kopiec', reg: 'noga_przod', meas: [[166, 49, 166, 150, 'środek']], pts: [[108, 150, 'ST40', -40, -28]], grp: 'Noga i stopa',
      where: 'Na zewnątrz goleni, w połowie drogi między dołem a kostką, dwa palce na zewnątrz od ostrej krawędzi piszczeli.',
      use: 'Ciężkie nogi, uczucie „flegmy” i zalegającego śluzu, kaszel, ciężkość po jedzeniu.', how: 'Ucisk kciukiem, 1–2 minuty, mocno. Obie nogi.', warn: 'W ciąży ostrożnie.' }
  ];

  Z.acuSets = [
    ['😴 Na sen', ['HT7', 'EXHN3', 'KI1', 'SP6', 'GB20']],
    ['🧘 Na stres i napięcie', ['PC6', 'LR3', 'EXHN3', 'LI4', 'CV17', 'PC8']],
    ['🌸 W menopauzie', ['SP6', 'KI3', 'LR3', 'HT7', 'PC6', 'BL23']],
    ['🤕 Na ból głowy', ['LI4', 'GB20', 'EXHN5', 'GV20', 'BL2', 'EXHN3']],
    ['🍽️ Na trawienie', ['ST36', 'PC6', 'CV12', 'ST25']],
    ['⚡ Na zmęczenie i energię', ['ST36', 'KI3', 'CV6', 'BL23', 'GV20', 'GV4']],
    ['💆 Na kark i ramiona', ['GB20', 'GB21', 'LI4', 'LU7']],
    ['🔙 Na plecy i krzyż', ['BL23', 'GV4', 'BL40', 'GB34']],
    ['🤧 Na katar i zatoki', ['LI20', 'LI4', 'EXHN3', 'BL2', 'LU7']],
    ['🦶 Na zimne i ciężkie nogi', ['KI1', 'ST36', 'SP6', 'KI3', 'BL40', 'SP9', 'ST40']],
    ['💻 Dla pracujących przy komputerze', ['PC7', 'TE3', 'BL2', 'GB20', 'GB21', 'EXHN5']],
    ['😬 Na zaciskanie szczęk', ['ST7', 'LI4', 'GB20', 'EXHN5']],
    ['🌙 Wieczorne wyciszenie', ['EXHN22', 'EXHN1', 'HT7', 'PC7', 'KI1']],
    ['🩸 Na bolesne miesiączki i dół brzucha', ['SP6', 'CV4', 'BL32', 'LR3']],
    ['🧠 Na skupienie', ['EXHN1', 'GV20', 'LI4', 'GV14']]
  ];

  Z.acuIntro = 'Akupunktura to metoda z Chin, w której wkłuwa się cienkie igły w określone punkty ciała. Wykonuje ją tylko wykwalifikowany specjalista (lekarz po kursie akupunktury), jednorazowymi, sterylnymi igłami. W domu zajmujemy się bezpieczną wersją bez igieł: akupresurą, czyli naciskaniem punktów palcami. Nie zastępuje ona leczenia. Najlepiej zbadano ucisk punktu PC6 przy mdłościach. Przy pozostałych dolegliwościach to tradycyjna metoda relaksacji i ulgi, a efekt jest często odczuwalny, choć nie zawsze udowodniony w badaniach.';
  Z.acuHow = [
    ['Przygotuj się', 'Umyj ręce, usiądź lub połóż się wygodnie. Oddychaj powoli i spokojnie. Nie rób akupresury na pusty żołądek ani zaraz po obfitym posiłku.'],
    ['Jak naciskać', 'Opuszką kciuka lub palca wskazującego, prostopadle do skóry. Ucisk stały, głęboki, aż poczujesz „przyjemny ból” lub ciężkość. Nigdy do ostrego bólu.'],
    ['Jak długo', '30–60 sekund na punkt (do 2 minut), lekkie kółka lub stały ucisk. Punkty parzyste uciskaj po obu stronach. 1–3 razy dziennie, łącznie nie dłużej niż 10–15 minut.'],
    ['Po akupresurze', 'Wypij szklankę wody i odpocznij kilka minut. Wstawaj powoli.'],
    ['Jak znaleźć punkt', 'Mierzymy palcami: szerokość kciuka to ok. 1 cun, dwa palce (wskazujący i środkowy) ok. 1,5 cun, cztery palce razem (bez kciuka) ok. 3 cun. Mierz palcami własnej dłoni. Rysunek jest poglądowy – kieruj się opisem i swoim ciałem. Punkt zwykle jest delikatnie bardziej wrażliwy lub w małym zagłębieniu.']
  ];
  Z.acuStop = [
    'Ciąża: nie stosuj akupresury bez zgody lekarza. Szczególnie nie uciskaj punktów oznaczonych ⚠️ (LI4, SP6, GB21, punkty na brzuchu i krzyżu).',
    'Nie uciskaj miejsc z raną, wysypką, stanem zapalnym skóry, żylakami, zakrzepicą ani świeżym urazem.',
    'Przy lekach rozrzedzających krew, chorobach krzepnięcia i osteoporozie uciskaj delikatnie.',
    'Przy chorobach serca, nowotworze, padaczce i po operacjach najpierw zapytaj lekarza.',
    'Zawroty głowy, osłabienie, ostry ból, nasilenie objawów – przerwij.',
    'Nagłe, silne objawy (ból w klatce, duszność, najsilniejszy w życiu ból głowy, drętwienie połowy ciała) – to pogotowie, nie akupresura.',
    'Akupresura nie zastępuje leków ani wizyty u lekarza.'
  ];
})();
