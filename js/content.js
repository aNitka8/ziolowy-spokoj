/* Ziołowy Spokój – mieszanki, ostrzeżenia, menopauza, sarkopenia, ruch, porady.
   Informacje ogólne i edukacyjne. Nie zastępują porady lekarza lub farmaceuty. */
window.ZS = window.ZS || {};

ZS.disclaimer = 'To informacje ogólne, nie porada lekarska. Zioła mogą wchodzić w interakcje z lekami. Jeśli bierzesz leki, chorujesz przewlekle, jesteś w ciąży lub karmisz piersią – zapytaj lekarza lub farmaceutę.';

/* MIESZANKI – części objętościowe (np. 2 części = 2 łyżeczki) */
ZS.mixes = [
  { n: 'Na dobry sen', ico: '😴', g: 'sen', for: 'Wieczorne wyciszenie, łatwiejsze zasypianie.',
    parts: [['Melisa', 2], ['Lawenda', 1], ['Chmiel (szyszki)', 1], ['Rumianek', 1]],
    how: '1 łyżeczka mieszanki na szklankę, parzyć pod przykryciem 10 minut. Pić 1 godzinę przed snem.',
    warn: 'Nie z lekami nasennymi i alkoholem. Może nasilać senność.', herbs: ['melisa', 'lawenda', 'chmiel', 'rumianek'] },
  { n: 'Na trawienie i wzdęcia', ico: '🍽️', g: 'traw', for: 'Po obfitym posiłku, wzdęcia, ciężkość w brzuchu.',
    parts: [['Mięta', 2], ['Rumianek', 2], ['Koper włoski (nasiona)', 1]],
    how: '1 łyżeczka na szklankę, parzyć pod przykryciem 10 minut. Pić małymi łykami po jedzeniu.',
    warn: 'Mięta nie przy zgadze i refluksie.', herbs: ['mieta', 'rumianek', 'koper'] },
  { n: 'Na przeziębienie', ico: '🤧', g: 'odp', for: 'Początek infekcji, dreszcze, ból gardła.',
    parts: [['Kwiat lipy', 2], ['Kwiat bzu czarnego', 2], ['Dzika róża', 1], ['Imbir (plasterki)', 1]],
    how: 'Zalać wrzątkiem, parzyć 10–15 minut, pić ciepłe. Miód dodać dopiero, gdy napar ostygnie poniżej 40°C.',
    warn: 'Gorączka powyżej 39°C lub trwająca dłużej niż 3 dni – do lekarza.', herbs: ['lipa', 'bez', 'roza', 'imbir'] },
  { n: 'Na stres i napięcie', ico: '🧘', g: 'sen', for: 'Nerwowy dzień, napięcie, trudność w skupieniu.',
    parts: [['Melisa', 2], ['Męczennica', 1], ['Lawenda', 1], ['Rumianek', 1]],
    how: '1 łyżeczka na szklankę, parzyć 10 minut, pić 1–2 razy dziennie.',
    warn: 'Nie z lekami uspokajającymi. Passiflora nie w ciąży.', herbs: ['melisa', 'passiflora', 'lawenda', 'rumianek'] },
  { n: 'Na uderzenia gorąca i poty', ico: '🌸', g: 'meno', for: 'Menopauza: nocne poty, nagłe fale gorąca.',
    parts: [['Szałwia', 2], ['Melisa', 2], ['Chmiel (szyszki)', 1], ['Mięta', 1]],
    how: '1 łyżeczka na szklankę, parzyć 10 minut. Do 2 szklanek dziennie, do 3 tygodni, potem 1–2 tygodnie przerwy. Lepiej pić letnie.',
    warn: 'Przy chorobie hormonozależnej (piersi, macica) – najpierw lekarz. Szałwia nie w ciąży.', herbs: ['szalwia', 'melisa', 'chmiel', 'mieta'] },
  { n: 'Na siły i odporność', ico: '⚡', g: 'ener', for: 'Zmęczenie, wzmocnienie po zimie.',
    parts: [['Pokrzywa', 2], ['Dzika róża', 2], ['Mięta', 1]],
    how: '1–2 łyżeczki na szklankę, parzyć 10–15 minut. 1–2 szklanki dziennie.',
    warn: 'Pokrzywa działa moczopędnie i może obniżać cukier i ciśnienie.', herbs: ['pokrzywa', 'roza', 'mieta'] },
  { n: 'Na kaszel', ico: '😮‍💨', g: 'odp', for: 'Suchy kaszel, podrażnione gardło.',
    parts: [['Tymianek', 2], ['Babka lancetowata', 2], ['Kwiat lipy', 1]],
    how: '1 łyżeczka na szklankę, parzyć pod przykryciem 10 minut, pić ciepłe 3 razy dziennie.',
    warn: 'Kaszel trwający powyżej 2 tygodni lub z krwią – do lekarza.', herbs: ['tymianek', 'babka', 'lipa'] },
  { n: 'Na stawy (wspomagająco)', ico: '🦴', g: 'staw', for: 'Sztywność, bóle stawów – jako dodatek do ruchu, nie zamiast leczenia.',
    parts: [['Pokrzywa', 2], ['Skrzyp', 1], ['Imbir (plasterki)', 1]],
    how: '1–2 łyżeczki na szklankę, parzyć 10–15 minut. Dodatkowo „złote mleko” z kurkumą.',
    warn: 'Skrzyp nie dłużej niż 4–6 tygodni. Imbir i kurkuma przy lekach rozrzedzających krew – ostrożnie.', herbs: ['pokrzywa', 'skrzyp', 'imbir', 'kurkuma'] },
  { n: 'Na drogi moczowe (wspomagająco)', ico: '💧', g: 'mocz', for: 'Dla „płukania” dróg moczowych i dobrego nawodnienia.',
    parts: [['Pokrzywa', 2], ['Skrzyp', 1], ['Mniszek (liść)', 1]],
    how: '1–2 łyżeczki na szklankę, parzyć 10 minut, pić w ciągu dnia razem z wodą.',
    warn: 'Pieczenie, częste parcie, krew w moczu lub gorączka – to infekcja, idź do lekarza. Nie przy chorobach nerek i serca.', herbs: ['pokrzywa', 'skrzyp', 'mniszek'] }
];

/* OSTRZEŻENIA – zasady ogólne */
ZS.rules = [
  ['Jedno zioło naraz', 'Zacznij od jednego zioła i małej ilości na 2–3 dni, żeby zobaczyć, czy nie uczula.'],
  ['Zioło też jest lekiem', 'To, że coś jest naturalne, nie znaczy, że jest zawsze bezpieczne. Mocne zioła działają jak leki.'],
  ['Przerwy', 'Mocniejsze zioła (np. szałwia, skrzyp, lukrecja) pij kilka tygodni, potem zrób przerwę.'],
  ['Odstęp od leków', 'Napary ziołowe i suplementy pij zwykle 1–2 godziny od leków. Leki na tarczycę – na czczo, a wapń i żelazo dopiero kilka godzin później.'],
  ['Przed zabiegiem', 'Powiedz lekarzowi o wszystkich ziołach i suplementach. Część (np. dziurawiec, imbir, kurkuma, waleriana, czosnek, miłorząb) odstawia się ok. 2 tygodnie przed operacją.'],
  ['Ciąża i karmienie', 'W ciąży i podczas karmienia piersią zioła tylko po zapytaniu lekarza. Wiele z nich jest niewskazanych.'],
  ['Dzieci', 'Dzieciom nie podawać ziół „na własną rękę”; mięta i olejki nie do twarzy niemowląt.'],
  ['Kupuj w aptece lub sklepie zielarskim', 'Wybieraj ziele z opisem składu, datą ważności i partią. Nie zbieraj ziół przy drogach i nie zbieraj roślin, których nie jesteś pewna.'],
  ['Przechowywanie', 'Susz suche, w szczelnych słoikach, bez światła. Stare, wilgotne lub pachnące pleśnią – wyrzuć.']
];

/* ZIOŁA, KTÓRYCH NIE ŁĄCZYĆ – konkretne pary */
ZS.combos = [
  { t: 'Dziurawiec + leki przeciwdepresyjne', d: 'Ryzyko zespołu serotoninowego (pobudzenie, drżenie, gorączka, przyspieszone tętno). Nie łączyć.', lv: 'stop' },
  { t: 'Dziurawiec + antykoncepcja, leki na serce, rozrzedzające krew, po przeszczepie', d: 'Dziurawiec przyspiesza rozkład tych leków, więc działają słabiej. Nie łączyć bez lekarza.', lv: 'stop' },
  { t: 'Lukrecja + leki na nadciśnienie, moczopędne, na serce', d: 'Lukrecja podnosi ciśnienie i obniża potas. Nie łączyć.', lv: 'stop' },
  { t: 'Waleriana, chmiel, melisa, passiflora + leki nasenne i uspokajające, alkohol', d: 'Nasilona senność, spowolnienie, ryzyko upadku. Nie prowadzić samochodu.', lv: 'uwaga' },
  { t: 'Imbir, kurkuma, czosnek, miłorząb, dziurawiec + leki rozrzedzające krew', d: 'Większe ryzyko krwawień i siniaków. Powiedz lekarzowi.', lv: 'uwaga' },
  { t: 'Chmiel, czerwona koniczyna, koper, anyż, siemię lniane (zioła „estrogenowe”) + nowotwór hormonozależny lub tamoksyfen', d: 'Roślinne substancje podobne do estrogenów. Tylko po konsultacji z onkologiem.', lv: 'uwaga' },
  { t: 'Pokrzywa, mniszek, skrzyp, brzoza (zioła moczopędne) + leki moczopędne', d: 'Zbyt duża utrata wody i potasu. Uważaj, pij dużo wody, zapytaj lekarza.', lv: 'uwaga' },
  { t: 'Melisa, ashwagandha + leki na tarczycę', d: 'Mogą zmieniać pracę tarczycy. Skonsultuj, zrób kontrolne TSH.', lv: 'uwaga' },
  { t: 'Szałwia, pokrzywa, siemię, ostropest + leki na cukrzycę', d: 'Mogą obniżać cukier – większe ryzyko spadku poniżej normy. Mierz cukier.', lv: 'uwaga' },
  { t: 'Zioła „garbnikowe” (np. liście czarnej herbaty, szałwia) + żelazo', d: 'Garbniki utrudniają wchłanianie żelaza. Pij je w odstępie 2 godzin od leku z żelazem.', lv: 'info' },
  { t: 'Siemię lniane lub inny błonnik + leki', d: 'Błonnik spowalnia wchłanianie leków. Zachowaj 1–2 godziny odstępu.', lv: 'info' },
  { t: 'Wiele mocnych ziół naraz', d: 'Trudno wtedy ocenić, co zadziałało lub zaszkodziło. Wprowadzaj po jednym.', lv: 'info' }
];

ZS.alarm = [
  'Krwawienie z dróg rodnych po menopauzie (po roku bez miesiączki) – zawsze do lekarza.',
  'Ból lub ucisk w klatce piersiowej, duszność, omdlenie.',
  'Żółtaczka (żółte oczy lub skóra), ciemny mocz, silny ból brzucha po zażyciu ziół.',
  'Wysypka, obrzęk twarzy lub gardła, trudność w oddychaniu po ziołach (alergia).',
  'Silne uderzenia gorąca lub kołatania serca, które nie mijają.',
  'Smutek, lęk lub bezsenność trwające tygodniami.',
  'Objawy, które szybko się nasilają lub trwają dłużej niż 2 tygodnie.'
];

/* MENOPAUZA */
ZS.menopause = {
  intro: 'Menopauza to ostatnia miesiączka w życiu, rozpoznawana po 12 miesiącach bez krwawienia. Zwykle przypada w wieku 45–55 lat. Okres przed nią (perimenopauza) może trwać kilka lat. Objawy bywają różne i mijają zwykle po kilku latach.',
  symptoms: ['Uderzenia gorąca i nocne poty', 'Gorszy sen', 'Wahania nastroju, drażliwość, lęk', 'Suchość pochwy, bóle przy współżyciu', 'Częstsze infekcje dróg moczowych', 'Zmęczenie i „mgła mózgowa”', 'Ból stawów', 'Przybieranie na wadze w talii', 'Przerzedzanie włosów, sucha skóra', 'Utrata masy kostnej i mięśniowej'],
  helps: [
    ['Ruch i trening siłowy', 'Najlepsze, co możesz zrobić dla kości, mięśni, nastroju i snu. Zobacz zakładkę „Ruch”.'],
    ['Wapń i witamina D', 'Wapń głównie z diety (nabiał, sardynki, tofu, brokuły, mak). Witamina D: zrób badanie i dobierz dawkę z lekarzem.'],
    ['Białko', 'Do każdego posiłku, żeby chronić mięśnie.'],
    ['Sen', 'Chłodna sypialnia, przewiewne warstwy, stała pora snu, bez ekranów godzinę przed snem.'],
    ['Wyzwalacze uderzeń gorąca', 'U wielu kobiet nasilają je alkohol, kawa, ostre jedzenie i stres. Zobacz, co u Ciebie.'],
    ['Oddychanie i relaks', 'Powolny oddech (wdech 4, wydech 6) przez kilka minut potrafi złagodzić falę gorąca.'],
    ['Zioła', 'Szałwia, chmiel, czerwona koniczyna, siemię lniane; na sen – melisa, kozłek. Zobacz zakładkę „Zioła” i „Uwaga!”.'],
    ['Nawilżanie okolic intymnych', 'Preparaty bez recepty (kwas hialuronowy, żele nawilżające) pomagają przy suchości; zapytaj ginekologa.']
  ],
  herbs: ['szalwia', 'chmiel', 'koniczyna', 'pluskwica', 'siemie', 'melisa', 'kozlek'],
  doctor: [
    'Hormonalna terapia menopauzy (HTZ) to skuteczna metoda przy silnych objawach. Decyzję podejmujesz z lekarzem, bo ma wskazania i przeciwwskazania.',
    'Badania warte zrobienia: ciśnienie, cholesterol, cukier, TSH, witamina D, mammografia i cytologia wg zaleceń, densytometria (gęstość kości) – zwykle od ok. 50–65 roku życia lub wcześniej przy ryzyku.',
    'Krwawienie po menopauzie zawsze wymaga wizyty u ginekologa.'
  ]
};

/* SARKOPENIA */
ZS.sarco = {
  what: 'Sarkopenia to postępująca utrata masy i siły mięśni, która pojawia się z wiekiem. Mięśnie zaczynają słabnąć już po 30.–40. roku życia (według różnych źródeł ubywa 3–8% masy mięśniowej na dekadę), a po 50. i 60. roku życia – szybciej. Brak ruchu i niedobór białka bardzo ją przyspieszają.',
  body: [
    ['💪 Mięśnie', 'Ubywa ich, a na ich miejscu pojawia się tłuszcz. Słabnie siła w nogach i rękach, trudniej wstać z krzesła i wejść po schodach.'],
    ['🦴 Kości', 'Po menopauzie spada poziom estrogenów i kości tracą gęstość szybciej. Bez obciążania kości ruchem rośnie ryzyko osteoporozy i złamań.'],
    ['⚖️ Waga', 'Wolniejsza przemiana materii; więcej tłuszczu w talii, nawet jeśli waga na szali jest taka sama.'],
    ['🩸 Cukier', 'Mięśnie zużywają cukier. Gdy ich ubywa, rośnie ryzyko insulinooporności i cukrzycy.'],
    ['❤️ Serce i krążenie', 'Spada wydolność, szybciej się męczysz, rośnie ciśnienie i cholesterol.'],
    ['🦵 Stawy', 'Sztywnieją, bolą mocniej, a słabe mięśnie nie odciążają ich.'],
    ['⚠️ Równowaga i upadki', 'Słabsze mięśnie i gorsza równowaga zwiększają ryzyko upadku, a złamanie po 60. roku życia bywa groźne.'],
    ['🧠 Głowa i nastrój', 'Mniej ruchu to gorszy sen, nastrój i pamięć. Ruch jest jednym z najlepszych „leków” na głowę.'],
    ['🌀 Jelita', 'Częstsze zaparcia i wzdęcia.']
  ],
  signs: ['Trudno wstać z niskiego krzesła bez podpierania się rękami', 'Chodzisz wolniej niż kiedyś i szybciej się męczysz', 'Upuszczasz przedmioty, słaby uścisk dłoni', 'Zdarzają Ci się potknięcia i upadki', 'Chudną Ci ramiona i uda, mimo że nie chudniesz'],
  test: 'Domowy test: usiądź na krześle bez podłokietników i wstań z niego 5 razy pod rząd, bez pomocy rąk, tak szybko, jak umiesz. Jeśli zajmuje to więcej niż 15 sekund, warto o tym powiedzieć lekarzowi (sygnał osłabienia mięśni).',
  fix: [
    ['Trening siłowy 2–3 razy w tygodniu', 'To podstawa. Nic nie chroni mięśni lepiej.'],
    ['Białko', 'Zdrowe osoby po 50.–60. roku życia zwykle potrzebują ok. 1,0–1,2 g białka na kg masy ciała dziennie, rozłożone na 3 posiłki. Przy chorobach nerek zapytaj lekarza.'],
    ['Witamina D i wapń', 'Zbadaj witaminę D i dobierz dawkę z lekarzem.'],
    ['Szybki spacer lub inny ruch', 'Co najmniej 150 minut w tygodniu (zalecenie WHO).'],
    ['Sen i unikanie dużej utraty wagi', 'Ostra dieta odchudzająca zabiera mięśnie. Chudnij powoli i jedz białko.']
  ]
};

/* RUCH – partie ciała */
ZS.moves = [
  { part: 'Nogi i pośladki', ico: '🦵', why: 'Największe mięśnie ciała. Dzięki nim wstajesz, chodzisz, wchodzisz po schodach i unikasz upadków.',
    ex: [['Siad na krześle i wstanie', '10–12 powtórzeń, wolno siadasz, bez bujania'], ['Wykroki do tyłu (przy ścianie)', '8–10 na stronę'], ['Wejście na stopień', '10 na stronę'], ['Unoszenie bioder leżąc', '12 powtórzeń, zacisk pośladków na górze']] },
  { part: 'Plecy i postawa', ico: '🧍', why: 'Chronią kręgosłup, poprawiają postawę i zmniejszają ból w lędźwiach.',
    ex: [['Wiosłowanie gumą lub bidonami', '10–12 powtórzeń'], ['Ptak-pies (na czworakach)', '8 na stronę'], ['Ściąganie łopatek do siebie', '12 powtórzeń, 2 serie'], ['Superman leżąc na brzuchu', '8 powtórzeń, powoli']] },
  { part: 'Brzuch i „kora” (środek ciała)', ico: '🎯', why: 'Stabilizuje tułów, chroni plecy i poprawia równowagę.',
    ex: [['Deska na przedramionach (lub o ścianę)', '3 × 15–30 sekund'], ['Martwy żuk (leżąc)', '8 na stronę'], ['Boczna deska na kolanach', '3 × 15 sekund na stronę']] },
  { part: 'Ramiona i klatka', ico: '💪', why: 'Siła przy dźwiganiu zakupów, otwieraniu słoików, podnoszeniu się z podłogi.',
    ex: [['Pompki o ścianę lub o blat', '10–12 powtórzeń'], ['Unoszenie ramion z bidonami', '10–12 powtórzeń'], ['Prostowanie ramion za głową', '10 powtórzeń']] },
  { part: 'Dno miednicy', ico: '🌸', why: 'Pomaga przy nietrzymaniu moczu, który często pojawia się po menopauzie.',
    ex: [['Ćwiczenia Kegla', 'Napnij mięśnie, jak do przerwania strumienia moczu, 5 sekund, 10 powtórzeń, 2–3 razy dziennie']] },
  { part: 'Równowaga', ico: '⚖️', why: 'Najlepsza ochrona przed upadkami i złamaniami.',
    ex: [['Stanie na jednej nodze (trzymając się blatu)', '20–30 sekund na stronę'], ['Chodzenie „stopa za stopą”', '10 kroków, 3 razy'], ['Wstawanie z krzesła bez rąk', '8 powtórzeń']] },
  { part: 'Ruchomość i rozciąganie', ico: '🧘', why: 'Mniej sztywności, łatwiejszy ruch, lepsze samopoczucie.',
    ex: [['Kot-krowa (na czworakach)', '10 powtórzeń'], ['Rozciąganie łydek i tylnej części ud', '2 × 30 sekund'], ['Krążenia ramion i bioder', '10 w każdą stronę']] },
  { part: 'Wytrzymałość (serce i płuca)', ico: '🚶‍♀️', why: 'Spacer, rower, pływanie, taniec – chroni serce, cukier i nastrój.',
    ex: [['Szybki spacer', '30 minut, 5 razy w tygodniu (razem 150 minut)'], ['Nordic walking, rower, pływanie, taniec', 'Wybierz to, co lubisz']] }
];

ZS.plan = [
  ['Poniedziałek', 'Trening siłowy całego ciała (30–40 min)'],
  ['Wtorek', 'Szybki spacer 30–40 min'],
  ['Środa', 'Równowaga i rozciąganie (20 min)'],
  ['Czwartek', 'Trening siłowy całego ciała (30–40 min)'],
  ['Piątek', 'Szybki spacer lub rower 30–40 min'],
  ['Sobota', 'Coś radosnego: taniec, wycieczka, ogród'],
  ['Niedziela', 'Odpoczynek lub spokojne rozciąganie']
];

ZS.moveRules = [
  'Zacznij od 5 minut rozgrzewki (marsz w miejscu, krążenia).',
  'Siła: 8–12 powtórzeń, 2–3 serie. Ostatnie 2 powtórzenia mają być trudne, ale bez bólu.',
  'Tę samą partię trenuj co drugi dzień (potrzebuje 48 godzin odpoczynku).',
  'Oddychaj spokojnie, nie wstrzymuj powietrza.',
  'Ostry ból, zawroty głowy lub ucisk w klatce: przerwij i skonsultuj się z lekarzem.',
  'Przy osteoporozie unikaj gwałtownych skrętów i głębokich skłonów z obciążeniem; zapytaj lekarza lub fizjoterapeutę.',
  'Przy chorobie serca, nadciśnieniu lub po operacji – najpierw zgoda lekarza.',
  'Zacznij małymi krokami i zwiększaj obciążenie co 2–3 tygodnie.'
];

/* PORADY */
ZS.tips = [
  ['Jak parzyć zioła', 'Liście i kwiaty: zalać wrzątkiem, przykryć, parzyć 10–15 minut. Korzenie i kora: gotować pod przykryciem 10 minut. Owoce dzikiej róży: gorąca, nie wrząca woda.'],
  ['Ile', 'Zwykle 1–2 łyżeczki ziela na szklankę, 1–3 szklanki dziennie. Przy mocniejszych ziołach mniej i krócej.'],
  ['Miód', 'Dodawaj do naparu dopiero, gdy ostygnie poniżej 40°C. Nie dawaj miodu dzieciom poniżej 1 roku.'],
  ['Pij wodę', 'Zioła nie zastąpią wody. Ok. 1,5–2 litrów płynów dziennie, chyba że lekarz zalecił inaczej.'],
  ['Rób przerwy', 'Po 3–4 tygodniach picia mocniejszego zioła zrób przerwę.'],
  ['Prowadź notatnik', 'Zapisuj, co pijesz i jak się czujesz. Łatwiej zobaczyć, co naprawdę pomaga.'],
  ['Uważaj na suplementy', 'Gotowe tabletki mają mocniejsze dawki niż napar. Czytaj ulotkę i pytaj farmaceutę.'],
  ['Dieta', 'Dużo warzyw, białko do każdego posiłku, ryby, orzechy, mało cukru i soli, mniej alkoholu.'],
  ['Światło i ruch', 'Dwadzieścia minut na dworze dziennie poprawia sen i nastrój, a witamina D z promieni słońca wspomaga kości.']
];
