/* Ziołowy Spokój – bańki (próżniowe, bezogniowe). Rysunki poglądowe wykonane w kodzie.
   Informacje ogólne. Nie zastępują porady lekarza ani fizjoterapeuty. */
(function () {
  const Z = window.ZS = window.ZS || {};
  const D = Z.draw, body = D.body, thin = D.thin, dash = D.dash, txt = D.txt, ell = D.ell;
  const CUP = '#9b2c4b';
  const hair = '<path d="M76 30 C74 4 126 4 124 30 C116 18 84 18 76 30Z" fill="#d6bda6" stroke="#1c6f7a" stroke-width="1.5"/>';

  const FIG = {};
  /* plecy w całości: kark, barki, plecy, biodra */
  FIG.plecy = () => body([['l', 'M38 80 L26 170', 22], ['l', 'M162 80 L174 170', 22], ['f', 'M100 56 C70 56 44 60 36 76 C28 92 32 130 40 160 C46 184 50 204 54 234 H146 C150 204 154 184 160 160 C168 130 172 92 164 76 C156 60 130 56 100 56Z'], ['l', 'M100 36 V64', 22], ['f', ell(100, 28, 22, 24)]])
    + hair + thin('<path d="M56 78 C50 100 56 128 74 136 C80 120 78 94 66 80Z"/><path d="M144 78 C150 100 144 128 126 136 C120 120 122 94 134 80Z"/><path d="M60 150 Q100 164 140 150"/><path d="M54 206 Q100 186 146 206"/><path d="M100 212 V234"/>')
    + `<g fill="${D.LN}" opacity=".55">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(i => `<circle cx="100" cy="${66 + i * 12.5}" r="1.8"/>`).join('')}</g>`;
  /* tył ud i pośladków */
  FIG.nogi = () => body([['f', 'M34 0 H166 C172 20 168 40 160 56 H40 C32 40 28 20 34 0Z'], ['f', ell(70, 82, 40, 44)], ['f', ell(130, 82, 40, 44)], ['l', 'M66 120 V236', 62], ['l', 'M134 120 V236', 62]])
    + thin('<path d="M100 40 V126"/><path d="M34 128 Q66 142 98 128"/><path d="M102 128 Q134 142 166 128"/><path d="M36 244 Q66 256 96 244"/><path d="M104 244 Q134 256 164 244"/>')
    + txt(66, 264, 'kolano', 'middle', 8.5) + txt(134, 264, 'kolano', 'middle', 8.5) + txt(100, 18, 'talia', 'middle', 8.5);
  /* łydki */
  FIG.lydki = () => body([['f', 'M44 6 C36 60 44 120 56 160 C58 200 58 232 64 262 H86 C92 232 94 200 96 160 C108 120 110 60 102 6Z'], ['f', 'M156 6 C164 60 156 120 144 160 C142 200 142 232 136 262 H114 C108 232 106 200 104 160 C92 120 90 60 98 6Z']])
    + thin('<path d="M40 14 Q72 24 104 14"/><path d="M96 14 Q128 24 160 14"/>') + txt(72, 12, '', 'middle', 8);
  /* sylwetka z przodu */
  FIG.przod = () => body([['l', 'M40 96 L26 190', 22], ['l', 'M160 96 L174 190', 22], ['f', 'M100 66 C74 66 50 70 42 86 C34 104 40 140 48 170 C54 196 58 214 60 238 H140 C142 214 146 196 152 170 C160 140 166 104 158 86 C150 70 126 66 100 66Z'], ['l', 'M100 44 V72', 24], ['f', ell(100, 30, 24, 26)], ['l', 'M78 232 V290', 34], ['l', 'M122 232 V290', 34]])
    + `<path d="M77 28 C75 2 125 2 123 28 C116 16 84 16 77 28Z" fill="#d6bda6" stroke="#1c6f7a" stroke-width="1.5"/>`
    + thin('<circle cx="86" cy="104" r="3"/><circle cx="114" cy="104" r="3"/><circle cx="100" cy="164" r="2.6"/><path d="M62 82 Q82 92 100 88 Q118 92 138 82"/><path d="M92 28 h4M104 28 h4M96 40 q4 3 8 0"/>');

  const defs = '<defs><pattern id="hz" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#c0392b" opacity=".18"/><line x1="0" y1="0" x2="0" y2="6" stroke="#c0392b" stroke-width="2.4" opacity=".7"/></pattern>'
    + '<marker id="ar" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10Z" fill="#9b2c4b"/></marker></defs>';

  /* rysunek: fig = nazwa sylwetki; cups = [[x,y,r]]; arrows = [d]; zones = [[kształt svg, etykieta, lx, ly]] */
  Z.cupSvg = (fig, o) => {
    o = o || {};
    const H = fig === 'przod' ? 300 : 270;
    return `<svg class="acusvg cupsvg" viewBox="0 0 200 ${H}" role="img" aria-label="Rysunek poglądowy: gdzie stawiać bańki">${defs}${FIG[fig]()}
      ${(o.zones || []).map(z => `<g>${z[0]}</g>`).join('')}
      ${(o.cups || []).map((c, i) => `<g><circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${CUP}" fill-opacity=".24" stroke="${CUP}" stroke-width="2.6"/><circle cx="${c[0]}" cy="${c[1]}" r="${Math.max(3, c[2] - 4.5)}" fill="none" stroke="${CUP}" stroke-width="1" opacity=".6"/><text x="${c[0]}" y="${c[1] + 4}" font-size="${c[2] > 9 ? 11 : 9}" font-weight="700" fill="${CUP}" text-anchor="middle" font-family="Segoe UI,Arial">${i + 1}</text></g>`).join('')}
      ${(o.arrows || []).map(a => `<path d="${a}" fill="none" stroke="${CUP}" stroke-width="3.2" stroke-linecap="round" marker-end="url(#ar)"/>`).join('')}
      ${(o.labels || []).map(l => `<g><rect x="${l[0] - l[2].length * 3.2 - 6}" y="${l[1] - 9}" width="${l[2].length * 6.4 + 12}" height="17" rx="8.5" fill="#fff" stroke="#c0392b" stroke-width="1.3"/><text x="${l[0]}" y="${l[1] + 3.5}" font-size="9.5" font-weight="700" fill="#8e2a1f" text-anchor="middle" font-family="Segoe UI,Arial">${l[2]}</text></g>`).join('')}</svg>`;
  };
  const spine = '<rect x="95" y="58" width="10" height="176" rx="3" fill="url(#hz)" stroke="#c0392b" stroke-width="1"/>';
  const col = (a, b, n) => Array.from({ length: n }, (_, i) => [a, b + i * 22]);

  /* ZABIEGI (każdy z rysunkiem, gdzie stawiać) */
  Z.cupProtocols = [
    { n: 'Górna część pleców (między łopatkami)', ico: '🔼', type: 'Stacjonarne', fig: 'plecy',
      o: { zones: [[spine]], cups: [[86, 94, 10], [114, 94, 10], [86, 118, 10], [114, 118, 10]], labels: [[100, 252, 'nie na kręgosłupie']] },
      for: 'Napięcie i ból między łopatkami, „zgarbione” plecy po pracy przy komputerze, sztywność.',
      where: 'Po bokach kręgosłupa, w mięśniach przykręgosłupowych, na wysokości między łopatkami. Bańki w dwóch rzędach po 2, zachowaj odstęp 2 palców od kręgosłupa i między bańkami.',
      cups: '4 bańki średnie (4–5 cm).', time: '5–8 minut (pierwszy raz 3–5).',
      steps: ['Połóż się na brzuchu, ręce wzdłuż ciała.', 'Natłuść skórę olejem (oliwa, migdałowy).', 'Ustaw bańkę, wypompuj powietrze tak, by skóra była lekko unieśniona (nie na maksimum).', 'Odczekaj, pilnuj, by nie bolało.', 'Zdejmij bańki po ustalonym czasie.'] },
    { n: 'Kark i barki (mięsień czworoboczny)', ico: '💆', type: 'Stacjonarne (małe bańki)', fig: 'plecy',
      o: { zones: [[spine]], cups: [[72, 66, 8], [56, 74, 8], [128, 66, 8], [144, 74, 8]], labels: [[100, 252, 'nie na kręgach szyi']] },
      for: 'Napięty kark i barki, ból głowy z napięcia, sztywność szyi, stres.',
      where: 'Na górnym brzegu barków, po obu stronach, na mięśniu (nie na kręgosłupie ani kościach szyi). Używaj małych baniek (3 cm), 2 na stronę.',
      cups: '4 małe bańki (3 cm).', time: '5–8 minut.',
      steps: ['Usiądź lub połóż się na brzuchu, rozluźnij barki.', 'Natłuść skórę.', 'Ustaw bańki na mięśniu barku, nie bliżej niż 2 palce od kręgosłupa szyjnego.', 'Słabe ssanie, nie dłużej niż 8 minut.', 'Po zdjęciu rozciągnij barki i kark.'] },
    { n: 'Dolna część pleców (lędźwia)', ico: '🔽', type: 'Stacjonarne', fig: 'plecy',
      o: { zones: [[spine]], cups: [[86, 164, 10], [114, 164, 10], [86, 186, 10], [114, 186, 10]], labels: [[100, 252, 'nie na kręgosłupie ani bocznie']] },
      for: 'Napięte mięśnie krzyża, „zmęczone” plecy, sztywność po siedzeniu.',
      where: 'Po bokach kręgosłupa, na mięśniach przykręgosłupowych, między dolnymi żebrami a talerzami biodrowymi. Nie bocznie od mięśni (okolica nerek) i nie na kręgosłupie.',
      cups: '4 bańki średnie (4–5 cm).', time: '5–8 minut.',
      steps: ['Połóż się na brzuchu, poduszka pod brzuch.', 'Natłuść skórę.', 'Ustaw bańki po obu stronach kręgosłupa, 2 rzędy.', 'Słabe ssanie, 5–8 minut.', 'Zdejmij i okryj plecy kocem.'],
      warn: 'Nie w ciąży, nie przy chorobach nerek ani przy bólu promieniującym do nogi (rwa kulszowa), osłabieniu nogi lub zaburzeniach czucia, bo to trzeba zbadać u lekarza.' },
    { n: 'Plecy: wsparcie przy przeziębieniu (bez gorączki)', ico: '🤧', type: 'Stacjonarne', fig: 'plecy',
      o: { zones: [[spine]], cups: [[86, 110, 10], [114, 110, 10], [86, 134, 10], [114, 134, 10]], labels: [[100, 252, 'nie na kręgosłupie']] },
      for: 'Tradycyjnie: wsparcie przy kaszlu i „ciężkiej” klatce, gdy nie ma gorączki. Nie leczy infekcji.',
      where: 'Dwa rzędy po bokach kręgosłupa, na wysokości łopatek i poniżej, nie na samych łopatkach.',
      cups: '4 bańki średnie.', time: '5 minut.',
      steps: ['Tylko bez gorączki, najpierw zmierz temperaturę.', 'Natłuść skórę, połóż się na brzuchu.', 'Słabe ssanie, 5 minut, okryj się.', 'Po zabiegu napij się ciepłego naparu (np. lipa).'],
      warn: 'Gorączka, duszność, kaszel z krwią lub trwający ponad 2 tygodnie – do lekarza, nie do baniek.' },
    { n: 'Masaż bańką: plecy (bańka ruchoma)', ico: '↕️', type: 'Ruchome (masaż)', fig: 'plecy',
      o: { zones: [[spine]], cups: [[86, 186, 10]], arrows: ['M86 172 V84', 'M114 172 V84'], labels: [[100, 252, 'od dołu do góry']] },
      for: 'Napięcie mięśni, rozluźnienie pleców, poprawa ukrwienia, „masaż” zamiast stałego stawiania.',
      where: 'Wzdłuż mięśni po obu stronach kręgosłupa. Bańka sunie od dołu ku górze, wolno, 5–10 razy po każdej stronie. Nie na kręgosłupie.',
      cups: '1 bańka (silikonowa lub plastikowa).', time: '5–10 minut łącznie.',
      steps: ['Obficie natłuść plecy olejem (bańka musi się ślizgać).', 'Ustaw bańkę przy talerzu biodrowym, słabe ssanie.', 'Przesuwaj powoli ku górze, wzdłuż mięśni.', 'Zakończ w okolicy łopatek, zdejmij.', 'Powtórz po drugiej stronie.'],
      warn: 'Skóra ma się lekko zaróżowić. Gdy robi się czerwona i ciepła, przerwij.' },
    { n: 'Pośladki i uda (bańka ruchoma)', ico: '🍑', type: 'Ruchome (masaż)', fig: 'nogi',
      o: { cups: [[66, 206, 11]], arrows: ['M46 218 V150 Q46 130 36 112', 'M154 218 V150 Q154 130 164 112', 'M70 62 a14 14 0 1 1 -2 0'], zones: [['<ellipse cx="66" cy="252" rx="26" ry="8" fill="url(#hz)" stroke="#c0392b"/><ellipse cx="134" cy="252" rx="26" ry="8" fill="url(#hz)" stroke="#c0392b"/>']], labels: [[100, 8, 'omijaj tył kolan']] },
      for: 'Napięcie mięśni, ciężkie nogi, poprawa wyglądu skóry („skórka pomarańczowa”: efekt wizualny, nie leczy cellulitu).',
      where: 'Na tylnej i zewnętrznej stronie ud oraz na pośladkach. Bańka sunie od kolana ku górze i okrężnie po pośladkach. Z dala od tyłu kolan, wewnętrznej strony ud i pachwin.',
      cups: '1 bańka (średnia lub duża).', time: '5–10 minut na nogę.',
      steps: ['Połóż się na brzuchu, natłuść skórę.', 'Słabe ssanie, bańka musi się ślizgać.', 'Przesuwaj od kolana ku pośladkowi (kierunek do serca).', 'Na pośladkach rób powolne koła.', 'Skóra lekko różowa, bez śladów siniaków.'],
      warn: 'Nie przy żylakach, zakrzepicy ani obrzękach nóg.' },
    { n: 'Łydki (bańka ruchoma)', ico: '🦵', type: 'Ruchome (masaż)', fig: 'lydki',
      o: { arrows: ['M72 234 V112', 'M128 234 V112'], zones: [['<ellipse cx="72" cy="12" rx="22" ry="8" fill="url(#hz)" stroke="#c0392b"/><ellipse cx="128" cy="12" rx="22" ry="8" fill="url(#hz)" stroke="#c0392b"/>']], labels: [[100, 258, 'omijaj tył kolan']] },
      for: 'Zmęczone, napięte łydki, skurcze po wysiłku, ciężkie nogi.',
      where: 'Na mięśniu łydki, od kostki ku kolanu, ale nie na samym tyle kolana. Bańka sunie wolno ku górze.',
      cups: '1 mała lub średnia bańka.', time: '3–5 minut na łydkę.',
      steps: ['Natłuść skórę, usiądź lub połóż się z wyprostowaną nogą.', 'Słabe ssanie.', 'Przesuwaj od kostki ku dołowi kolana, 5–8 razy.', 'Zdejmij i wypij wodę.'],
      warn: 'Ból, obrzęk, zaczerwienienie lub ciepło tylko w jednej łydce – pilnie do lekarza (możliwa zakrzepica). Nie przy żylakach.' }
  ];

  /* STREFY ZAKAZANE */
  const redE = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#hz)" stroke="#c0392b" stroke-width="1.5"/>`;
  Z.cupNoFront = { fig: 'przod', o: { zones: [[redE(100, 56, 14, 11)], [redE(100, 28, 24, 24)], [redE(86, 104, 17, 15)], [redE(114, 104, 17, 15)], [redE(52, 92, 10, 11)], [redE(148, 92, 10, 11)], [redE(76, 226, 14, 9)], [redE(124, 226, 14, 9)]], labels: [[100, 6, 'twarz i szyja'], [100, 124, 'pierś, serce'], [34, 78, 'pachy'], [100, 250, 'pachwiny, intymne']] } };
  Z.cupNoBack = { fig: 'plecy', o: { zones: [[spine], [redE(100, 66, 16, 12)], [redE(100, 36, 22, 24)], [redE(54, 168, 10, 14)], [redE(146, 168, 10, 14)], [redE(100, 224, 14, 9)]], labels: [[100, 8, 'głowa i kark przy kręgach'], [100, 254, 'kręgosłup'], [52, 196, 'boki (nerki)']] } };
  Z.cupNoList = [
    ['Kręgosłup', 'Nigdy bezpośrednio na kręgach. Bańki stawiaj po bokach, na mięśniach.'],
    ['Twarz, oczy, szyja z przodu (tarczyca, tętnice)', 'Bardzo delikatna skóra i ważne naczynia. Nie stawiaj.'],
    ['Kark przy samych kręgach szyjnych', 'Tylko mięśnie boczne barków. Nie na kręgach i nie na podstawie czaszki.'],
    ['Pierś (sutki, serce)', 'Nie stawiaj w okolicy serca, sutków i gruczołów piersiowych.'],
    ['Pachy i pachwiny', 'Węzły chłonne i duże naczynia.'],
    ['Okolice intymne', 'Nie stawiaj.'],
    ['Okolica nerek', 'Nie bocznie od mięśni przykręgosłupowych pod żebrami. Przy chorobie nerek nie stawiaj w okolicy lędźwi.'],
    ['Dół podkolanowy i dół łokciowy', 'Są tam naczynia i nerwy. Nie stawiaj, tylko omijaj.'],
    ['Wystające kości (łopatki, kość krzyżowa, żebra)', 'Bańka na kości boli i nie trzyma. Stawiaj tylko na mięśniach.'],
    ['Brzuch', 'Nie stawiaj bez wykwalifikowanego terapeuty (narządy wewnętrzne). Szczególnie w ciąży.'],
    ['Zmiany skórne', 'Rany, wysypka, grzybica, oparzenia, świeże blizny, znamiona, brodawki, naczyniaki, żylaki, obrzęki, zasinienia.'],
    ['Miejsca, gdzie ślady jeszcze nie zeszły', 'Odczekaj, aż poprzednie ślady całkowicie znikną.']
  ];

  Z.cupTypes = [
    ['Silikonowe (miękkie)', 'Naciskasz bańkę, przykładasz do skóry i puszczasz. Delikatne, łatwe, bezpieczne w domu. Świetne do masażu z olejem i na początek.', '✅ Polecane'],
    ['Plastikowe z pompką', 'Zestaw z pistoletem (pompką). Regulujesz siłę ssania, łatwo zdjąć. Dobre do stacjonarnych.', '✅ Polecane'],
    ['Szklane z gumową gruszką', 'Gruszka na końcu tworzy podciśnienie. Można regulować, ale szkło jest kruche.', '👍 Ostrożnie'],
    ['Szklane ogniowe (tradycyjne)', 'Płomień wypala tlen. Ryzyko oparzeń i pożaru, trudno kontrolować siłę.', '⚠️ Nie polecane w domu'],
    ['Bańki mokre (hijama)', 'Skóra jest nakłuwana lub nacinana, a bańka zasysa krew. Ryzyko zakażenia i krwawienia.', '⛔ Tylko wykwalifikowany specjalista']
  ];
  Z.cupPrep = [
    'Zjedz lekki posiłek około 1,5–2 godziny wcześniej (nie na pusty żołądek i nie zaraz po obfitym jedzeniu).',
    'Nie rób bańek po alkoholu, po gorącej kąpieli ani przy zmęczeniu i gorączce.',
    'Przygotuj: bańki, olej do masażu (oliwa lub migdałowy), ręcznik, koc, zegarek, szklankę wody.',
    'Umyj ręce, oczyść i osusz skórę. Zdejmij biżuterię.',
    'Pomieszczenie ciepłe, bez przeciągu. Pozycja leżąca, wygodna.',
    'Pierwszy raz zrób na małym obszarze, ze słabym ssaniem i krótko (3–5 minut), żeby sprawdzić reakcję skóry.',
    'Nie zasypiaj podczas zabiegu i nie zostawiaj baniek bez kontroli.'
  ];
  Z.cupSteps = [
    ['1', 'Natłuść skórę', 'Cienka warstwa oleju, żeby bańka dobrze trzymała (stacjonarne) lub się ślizgała (ruchome).'],
    ['2', 'Ustaw bańkę', 'Połóż ją na mięśniu. W silikonowej ściśnij przed przyłożeniem i puść po przyłożeniu. W plastikowej wypompuj powietrze 1–3 razy.'],
    ['3', 'Skóra lekko wciągnięta', 'Ma być wciągnięta na 1–1,5 cm, nie bardziej. Nie ma boleć. Jeśli ciągnie bardzo mocno, poluzuj lub zdejmij.'],
    ['4', 'Odmierz czas', '5–8 minut (pierwszy raz 3–5). Maksymalnie 15 minut. W czasie zabiegu oddychaj spokojnie.'],
    ['5', 'Zdejmij bańkę', 'Nie ciągnij! Jedną ręką trzymaj bańkę, drugą wciśnij palcem skórę tuż przy brzegu bańki, żeby wpuścić powietrze. W plastikowej użyj zaworu.'],
    ['6', 'Zadbaj o skórę', 'Okryj plecy kocem, wypij wodę. Nie wystawiaj skóry na zimno, słońce, saunę ani basen przez 24 godziny.']
  ];
  Z.cupMarks = [
    ['Jasnoróżowa lub czerwona skóra', 'To normalne. Zwykle zanika po kilku godzinach.'],
    ['Okrągłe, czerwone lub fioletowe ślady', 'Typowe po bańkach. Znikają po 3–10 dniach. Nie są siniakami po urazie, ale drobnymi wybroczynami pod skórą.'],
    ['Bardzo ciemne, bordowe ślady', 'Za mocne ssanie lub za długo. Przy następnym razie zmniejsz siłę i skróć czas.'],
    ['Pęcherze, rany', 'Zdejmij bańkę. Nie przekłuwaj pęcherzy. Przykryj jałowym opatrunkiem i zgłoś się do lekarza.'],
    ['Zawroty, mdłości, osłabienie', 'Zdejmij bańki, połóż się, wypij wodę. Jeśli nie mija – lekarz.']
  ];
  Z.cupAfter = [
    'Wypij szklankę wody i odpocznij 15–20 minut pod kocem.',
    'Przez 24 godziny nie wystawiaj skóry na zimno, słońce, saunę ani basen. Unikaj intensywnego wysiłku.',
    'Skórę możesz delikatnie natłuścić. Bez peelingów i mocnego pocierania.',
    'Kolejny zabieg na tym samym miejscu dopiero po całkowitym zniknięciu śladów (zwykle za tydzień lub dwa).',
    'Nie rób bańek częściej niż 1–2 razy w tygodniu.',
    'Opisz sobie, jak się czułaś po zabiegu. Jeśli nie ma poprawy po 3–4 razach, odpuść i idź do lekarza lub fizjoterapeuty.'
  ];
  Z.cupNo = [
    'Gorączka, ostra infekcja, zły stan ogólny.',
    'Ciąża. Szczególnie brzuch, lędźwie i krzyż. Okres miesiączki: nie na brzuch i lędźwie.',
    'Nowotwór (w miejscu ustawienia oraz bez zgody onkologa).',
    'Choroby krwi i zaburzenia krzepnięcia, skłonność do siniaków, leki rozrzedzające krew (warfaryna, acenokumarol, nowe doustne leki przeciwzakrzepowe, aspiryna w dużej dawce).',
    'Zakrzepica, żylaki, obrzęki nóg w miejscu zabiegu.',
    'Niewydolność serca, nerek lub wątroby, niewyrównane nadciśnienie lub cukrzyca z zaburzonym gojeniem.',
    'Osteoporoza ciężka, świeże urazy, złamania, świeże operacje i blizny.',
    'Choroby skóry (grzybica, łuszczyca w rzucie, wypryski, opryszczka, rany, oparzenia, stany zapalne).',
    'Alergia na olej lub materiał bańki.',
    'Po alkoholu, w stanie wyczerpania, głodna lub zaraz po obfitym posiłku.',
    'Dzieci (bańki u dzieci tylko pod kontrolą lekarza).',
    'Niedowład lub zaburzenia czucia w okolicy zabiegu (nie poczujesz, że coś źle).'
  ];
  Z.cupMistakes = [
    'Zbyt mocne ssanie. Im mocniej, tym nie lepiej, a siniaki są większe.',
    'Zbyt długo (powyżej 15 minut).',
    'Stawianie na kręgosłupie i kościach.',
    'Brak oleju przy bańce ruchomej (ciągnie i boli).',
    'Zdejmowanie przez ciągnięcie bańki. Zawsze wpuszczaj powietrze palcem przy brzegu.',
    'Powtarzanie zabiegu codziennie.',
    'Bańki ogniowe na ślepo w domu, bez doświadczenia.',
    'Robienie baniek przy chorobie (gorączka) lub w ciąży.'
  ];
  Z.cupFaq = [
    ['Czy bańki bolą?', 'Nie powinny. Czuje się ciągnięcie, ciepło i ucisk. Ostry ból to sygnał do zdjęcia bańki.'],
    ['Jak długo trzymać?', 'Zwykle 5–8 minut, maks. 15. Pierwszy raz krócej.'],
    ['Czy bańki są dla osób po 50.?', 'Tak, ale skóra jest cieńsza, a po menopauzie bardziej podatna na siniaki. Używaj słabszego ssania i krócej, najlepiej silikonowych baniek. Przy lekach rozrzedzających krew i osteoporozie najpierw zapytaj lekarza.'],
    ['Czy bańki leczą?', 'Nie leczą chorób. Mogą przynosić ulgę w napięciu mięśni i bólu pleców i karku. Dowody naukowe są ograniczone i niskiej jakości.'],
    ['Skąd siniaki?', 'Podciśnienie rozszerza drobne naczynia i krew wylewa się pod skórę. Ślady znikają po kilku dniach.'],
    ['Czy można pić alkohol po bańkach?', 'Lepiej nie. Pij wodę lub ciepły napar ziołowy.'],
    ['Jak często?', 'Najwyżej 1–2 razy w tygodniu, a na tym samym miejscu dopiero po zniknięciu śladów.'],
    ['Co z menopauzą?', 'Bańki mogą pomóc w napięciu barków, karku i pleców. Nie zastępują ćwiczeń, wapnia, witaminy D ani porady lekarza.']
  ];
  Z.cupIntro = 'Bańki to metoda, w której szklany, plastikowy lub silikonowy kubeczek przykłada się do skóry i tworzy w nim podciśnienie. Skóra i mięsień unoszą się do środka, więc krew napływa do tkanek i mięsień się rozluźnia. Po zabiegu zostają okrągłe ślady. Stosuje się je tradycyjnie przy napięciu mięśni, bólu pleców i karku. Dowody naukowe są ograniczone, więc traktuj bańki jako wsparcie, a nie leczenie. W domu polecane są wyłącznie bańki bezogniowe (silikonowe lub z pompką).';
})();
