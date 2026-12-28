/* Ziołowy Spokój – rozbudowa: więcej mieszanek, menopauza, porady, ciekawostki, słowniczek.
   Informacje ogólne, nie zastępują porady lekarza lub farmaceuty. */
(function () {
  const Z = window.ZS;
  const M = (n, ico, g, forTxt, parts, how, warn, herbs) => Z.mixes.push({ n, ico, g, for: forTxt, parts, how, warn, herbs });

  M('Na nocne poty', '🌙', 'meno', 'Menopauza: mokra koszula w nocy, przerwany sen.',
    [['Szałwia', 2], ['Melisa', 1], ['Mięta', 1], ['Kwiat lipy', 1]],
    '1 łyżeczka na szklankę, parzyć 10 minut, wypić letnie około 2 godzin przed snem. Do 3 tygodni, potem przerwa.',
    'Szałwia nie w ciąży; przy chorobach hormonozależnych najpierw lekarz.', ['szalwia', 'melisa', 'mieta', 'lipa']);
  M('Na sen w menopauzie', '😴', 'meno', 'Trudność z zasypianiem i wczesne budzenie się.',
    [['Melisa', 2], ['Chmiel (szyszki)', 1], ['Kozłek (korzeń)', 1], ['Lawenda', 1]],
    '1 łyżeczka na szklankę, parzyć pod przykryciem 15 minut, pić godzinę przed snem.',
    'Nie z lekami nasennymi i alkoholem. Przy depresji chmiel tylko po konsultacji.', ['melisa', 'chmiel', 'kozlek', 'lawenda']);
  M('Na dobry nastrój', '☀️', 'sen', 'Gorszy dzień, przygnębienie, napięcie.',
    [['Melisa', 2], ['Lawenda', 1], ['Szafran (kilka nitek)', 1], ['Skórka pomarańczy', 1]],
    '1 łyżeczka na szklankę, parzyć 10 minut. Pij powoli, bez pośpiechu.',
    'Utrzymujący się smutek, brak chęci do życia – do lekarza. Nie zastępuje leczenia.', ['melisa', 'lawenda', 'szafran']);
  M('Na ból głowy z napięcia', '🌿', 'sen', 'Ból od stresu i spiętych karku i ramion.',
    [['Mięta', 2], ['Melisa', 2], ['Lawenda', 1]],
    '1 łyżeczka na szklankę, parzyć 10 minut. Dodatkowo rozciągnij kark i napij się wody.',
    'Nagły, najsilniejszy w życiu ból głowy – natychmiast pogotowie.', ['mieta', 'melisa', 'lawenda']);
  M('Na bolesne miesiączki i PMS', '🌸', 'meno', 'Skurcze, napięcie przed miesiączką (w okresie przed menopauzą).',
    [['Krwawnik', 1], ['Melisa', 2], ['Rumianek', 2], ['Malina (liść)', 1]],
    '1 łyżeczka na szklankę, parzyć 10 minut, 2 razy dziennie w dniach dolegliwości.',
    'Nie w ciąży. Obfite lub nieregularne krwawienia – do ginekologa.', ['krwawnik', 'melisa', 'rumianek', 'malina']);
  M('Na kości i stawy (dodatek do ruchu)', '🦴', 'staw', 'Wsparcie dla kości, paznokci i stawów.',
    [['Pokrzywa', 2], ['Skrzyp', 1], ['Brzoza (liść)', 1]],
    '1–2 łyżeczki na szklankę, parzyć 15 minut. 2 szklanki dziennie przez 4 tygodnie, potem przerwa.',
    'Nie przy chorobach nerek i serca. Nie zastępuje wapnia, witaminy D i ćwiczeń.', ['pokrzywa', 'skrzyp', 'brzoza']);
  M('Na wątrobę i trawienie tłustych potraw', '🍽️', 'traw', 'Ciężkość po obfitym obiedzie.',
    [['Mniszek (korzeń)', 2], ['Mięta', 1], ['Kminek', 1], ['Rumianek', 1]],
    'Korzeń mniszka gotować 5 minut, zalać resztą ziół, parzyć 10 minut.',
    'Nie przy kamicy żółciowej bez konsultacji.', ['mniszek', 'mieta', 'kminek', 'rumianek']);
  M('Wiosenne oczyszczanie', '🌱', 'mocz', 'Pobudzenie metabolizmu po zimie (łagodne, wspomagające).',
    [['Pokrzywa', 2], ['Mniszek (liść)', 2], ['Brzoza (liść)', 1]],
    '1–2 łyżeczki na szklankę, parzyć 10 minut. 2 szklanki dziennie przez 2–3 tygodnie.',
    'Nie przy lekach moczopędnych i chorobach nerek. Pij dużo wody.', ['pokrzywa', 'mniszek', 'brzoza']);
  M('Na ból gardła (płukanka)', '🗣️', 'odp', 'Chrypka i drapanie w gardle.',
    [['Szałwia', 2], ['Rumianek', 1], ['Tymianek', 1]],
    'Zalać szklanką wrzątku, parzyć 15 minut, przecedzić. Płukać gardło ciepłym naparem 3–5 razy dziennie (nie połykać dużych ilości).',
    'Ból gardła z wysoką gorączką lub trudnością w przełykaniu – do lekarza.', ['szalwia', 'rumianek', 'tymianek']);
  M('Rozgrzewająca na zimę', '🔥', 'odp', 'Zmarznięta, zimowa herbata dla ciała i duszy.',
    [['Imbir (plasterki)', 2], ['Cynamon (kawałek)', 1], ['Goździki', 1], ['Kardamon', 1]],
    'Zalać wrzątkiem, parzyć 10–15 minut pod przykryciem. Miód dodać po ostygnięciu.',
    'Imbir i goździki przy lekach rozrzedzających krew – ostrożnie.', ['imbir', 'cynamon', 'gozdzik', 'kardamon']);
  M('Poranek z energią', '🌞', 'ener', 'Delikatne pobudzenie rano, bez kawy.',
    [['Mięta', 2], ['Rozmaryn', 1], ['Dzika róża', 2]],
    '1–2 łyżeczki na szklankę, parzyć 10 minut.',
    'Rozmaryn nie w większych ilościach w ciąży.', ['mieta', 'rozmaryn', 'roza']);
  M('Na pamięć i koncentrację', '🧠', 'ener', 'Przy pracy umysłowej, „mgła mózgowa” w menopauzie.',
    [['Rozmaryn', 1], ['Szałwia', 1], ['Melisa', 2], ['Mięta', 1]],
    '1 łyżeczka na szklankę, parzyć 10 minut, najlepiej przed południem.',
    'Szałwia nie dłużej niż 3 tygodnie bez przerwy.', ['rozmaryn', 'szalwia', 'melisa', 'mieta']);
  M('Na zaparcia (łagodnie)', '🥣', 'traw', 'Leniwe jelita, ciężkość.',
    [['Siemię lniane (całe)', 2], ['Koper włoski', 1], ['Mięta', 1]],
    'Siemię namoczyć na noc w szklance wody i wypić rano razem z wodą. Koper i miętę zaparzyć osobno jako herbatę.',
    'Wypić dużo wody; leki zażywać z odstępem 1–2 godzin. Zaparcia z krwią – do lekarza.', ['siemie', 'koper', 'mieta']);
  M('Na refluks i zgagę (łagodnie)', '🫖', 'traw', 'Pieczenie za mostkiem po jedzeniu.',
    [['Rumianek', 2], ['Melisa', 1], ['Prawoślaz (macerat)', 1]],
    'Rumianek i melisę zaparzyć 10 minut, prawoślaz osobno zimny macerat; wypić po posiłku.',
    'Nie pić mięty. Częsty refluks, trudności w przełykaniu – do lekarza.', ['rumianek', 'melisa', 'prawoslaz']);
  M('Orzeźwiający napój hibiskusowy', '🧊', 'krazenie', 'Zimna herbata na lato.',
    [['Hibiskus', 2], ['Mięta', 1], ['Skórka cytryny', 1]],
    'Zalać wrzątkiem, parzyć 10 minut, ostudzić i podawać z lodem.',
    'Hibiskus obniża ciśnienie – przy lekach na nadciśnienie ostrożnie. Nie w ciąży.', ['hibiskus', 'mieta']);
  M('Złote mleko', '🥛', 'staw', 'Wieczorny napój przy stanach zapalnych, sztywności.',
    [['Mleko lub napój roślinny (szklanka)', 1], ['Kurkuma', 1], ['Imbir (szczypta)', 1], ['Cynamon (szczypta)', 1]],
    'Podgrzać z przyprawami, dodać odrobinę pieprzu i łyżeczkę oleju (lepsze wchłanianie kurkuminy). Miód po ostygnięciu.',
    'Przy kamicy żółciowej i lekach rozrzedzających krew – ostrożnie.', ['kurkuma', 'imbir', 'cynamon']);
  M('Na żyły i ciężkie nogi (dodatek)', '🦵', 'krazenie', 'Wieczorne ciężkie, opuchnięte nogi.',
    [['Liść winorośli czerwonej', 1], ['Melisa', 1], ['Pokrzywa', 1]],
    '1 łyżeczka na szklankę, parzyć 10 minut. Dodatkowo: leżenie z nogami w górze, spacery, chłodny prysznic łydek.',
    'Jednostronny obrzęk, ból lub zaczerwienienie łydki – pilnie do lekarza (możliwa zakrzepica).', ['winorosl', 'melisa', 'pokrzywa']);

  /* ZIOŁA WG OBJAWU W MENOPAUZIE */
  Z.menoMap = [
    ['Uderzenia gorąca', ['szalwia', 'koniczyna', 'chmiel', 'soja', 'siemie', 'pluskwica', 'dongquai'], 'Ubieraj się „na cebulkę”, trzymaj wachlarz i szklankę zimnej wody, unikaj alkoholu, kawy i ostrych potraw.'],
    ['Nocne poty', ['szalwia', 'lipa', 'melisa'], 'Chłodna sypialnia (ok. 18°C), przewiewna bawełna lub bambus, warstwy pościeli.'],
    ['Bezsenność', ['melisa', 'kozlek', 'chmiel', 'lawenda', 'passiflora'], 'Stała pora snu, brak ekranów godzinę przed snem, kolacja 3 godziny przed snem, ciepła kąpiel wieczorem.'],
    ['Wahania nastroju, napięcie', ['melisa', 'lawenda', 'szafran', 'rozeniec', 'ashwagandha', 'witex'], 'Ruch na dworze, kontakt z ludźmi, oddychanie przeponowe. Długotrwały smutek – do lekarza.'],
    ['Zmęczenie, „mgła mózgowa”', ['rozmaryn', 'szalwia', 'zensen', 'cytryniec', 'maca'], 'Sen, białko do posiłków, spacer, nawodnienie, badania (żelazo, TSH, witamina D, B12).'],
    ['Ból stawów', ['kurkuma', 'imbir', 'pokrzywa', 'wierzba', 'czarnuszka'], 'Ćwiczenia siłowe i rozciąganie; ciepłe okłady; gdy ból trwa, do lekarza.'],
    ['Suchość pochwy i intymna', ['wiesiolek', 'soja'], 'Preparaty nawilżające bez recepty (kwas hialuronowy), regularna bliskość i ćwiczenia Kegla; ginekolog może zaproponować leczenie miejscowe.'],
    ['Spadek libido', ['maca', 'zensen', 'kozieradka'], 'Rozmowa z partnerem, sen, ruch, ograniczenie stresu. Przy dużych trudnościach – ginekolog lub seksuolog.'],
    ['Wzdęcia, trawienie', ['mieta', 'koper', 'kminek', 'rumianek'], 'Wolniejsze jedzenie, błonnik, ruch po posiłku.'],
    ['Skóra, włosy, paznokcie', ['skrzyp', 'pokrzywa', 'nagietek', 'aloes'], 'Białko, witamina C, nawilżanie, ochrona przed słońcem; ewentualnie badanie żelaza i TSH.'],
    ['Drogi moczowe', ['zurawina', 'brzoza', 'pokrzywa', 'macznica'], 'Pij dużo wody, ćwiczenia Kegla. Pieczenie lub krew w moczu – do lekarza.'],
    ['Kołatania i ciśnienie', ['glog', 'hibiskus', 'melisa'], 'Kołatania, ból w klatce lub duszność – zawsze do lekarza (zrób EKG i badania).']
  ];

  /* ETAPY */
  Z.menoPhases = [
    ['Perimenopauza (okres przed menopauzą)', 'Zwykle od ok. 45. roku życia, trwa kilka lat. Miesiączki stają się nieregularne, pojawiają się pierwsze uderzenia gorąca, gorszy sen i zmiany nastroju.'],
    ['Menopauza', 'To dzień ostatniej miesiączki, rozpoznany po 12 miesiącach bez krwawienia. Średnio w Polsce około 51. roku życia.'],
    ['Postmenopauza (po menopauzie)', 'Kolejne lata życia. Objawy zwykle łagodnieją, ale rośnie ryzyko osteoporozy, chorób serca i spadku masy mięśniowej, więc ruch, jedzenie i badania są szczególnie ważne.']
  ];

  /* JEDZENIE */
  Z.menoFood = [
    ['Białko do każdego posiłku', 'Jajka, ryby, chude mięso, twaróg, jogurt, strączki, tofu. Chroni mięśnie i kości.'],
    ['Wapń z jedzenia', 'Ok. 1200 mg dziennie po 50. roku życia: nabiał, sardynki z ością, tofu, brokuły, jarmuż, mak, sezam.'],
    ['Witamina D', 'Zbadaj poziom. Zwykle zalecana dawka to 800–2000 j.m. dziennie (jesień–wiosna), dobierz z lekarzem.'],
    ['Ryby morskie 2 razy w tygodniu', 'Omega-3 wspierają serce i mózg.'],
    ['Strączki, siemię, soja', 'Roślinne substancje podobne do estrogenów (fitoestrogeny). Mogą łagodzić uderzenia gorąca. Przy nowotworach hormonozależnych – po konsultacji.'],
    ['Warzywa i owoce', 'Pół talerza warzyw, błonnik i antyoksydanty; dobre dla serca i jelit.'],
    ['Mniej cukru i soli', 'Pomaga w ciśnieniu, wadze i nastroju.'],
    ['Mniej alkoholu i kawy', 'U wielu kobiet nasilają uderzenia gorąca i pogarszają sen. Zobacz, co działa na Ciebie.'],
    ['Nawodnienie', 'Ok. 1,5–2 l płynów dziennie, więcej w upał i przy poceniu się.']
  ];
  Z.menoDay = [
    ['Rano', 'Owsianka z mlekiem lub jogurtem, siemieniem i owocami; szklanka wody; herbata ziołowa lub kawa.'],
    ['II śniadanie', 'Garść orzechów i jabłko lub jogurt naturalny.'],
    ['Obiad', 'Ryba lub drób lub tofu, kasza lub ryż, duża porcja warzyw, łyżka oleju.'],
    ['Podwieczorek', 'Warzywa z hummusem lub twaróg z rzodkiewką.'],
    ['Kolacja', 'Jajka lub sałatka ze strączkami, pełnoziarnisty chleb; napar z melisy godzinę przed snem.']
  ];

  /* SUPLEMENTY */
  Z.menoSupp = [
    ['Witamina D', 'Najczęściej potrzebna w Polsce. Dawkę ustal po badaniu.'],
    ['Wapń', 'Gdy brakuje w jedzeniu; nadmiar szkodzi, więc najpierw jedzenie.'],
    ['Magnez', 'Może pomagać przy skurczach i śnie; przy chorobach nerek – po konsultacji.'],
    ['Omega-3', 'Gdy nie jesz ryb.'],
    ['Witamina B12', 'Szczególnie przy diecie roślinnej i leku na cukrzycę (metformina).'],
    ['Pamiętaj', 'Suplementy to nie zioła-zamienniki leków. Zapytaj lekarza, bo część wchodzi w interakcje.']
  ];

  /* MITY */
  Z.menoMyths = [
    ['Menopauza to choroba', 'Nie – to naturalny etap życia. Objawy można łagodzić.'],
    ['Wszystkie kobiety cierpią tak samo', 'Nie. Część kobiet ma niewielkie objawy, część ciężkie. To bardzo indywidualne.'],
    ['Po menopauzie koniec życia seksualnego', 'Nie. Wiele kobiet cieszy się bliskością; pomagają nawilżanie i rozmowa z lekarzem.'],
    ['Przybieranie na wadze jest nieuniknione', 'Zmienia się rozkład tłuszczu, ale ruch siłowy i białko bardzo pomagają.'],
    ['Zioła są zawsze bezpieczniejsze od leków', 'Nie. Mają działanie i interakcje; patrz zakładka „Uwaga!”.'],
    ['HTZ jest zawsze groźna', 'Dla wielu kobiet w odpowiednim czasie i dawce jest bezpieczna i skuteczna. Decyzja zależy od wywiadu i badań, więc rozmowa z lekarzem.']
  ];

  /* BADANIA */
  Z.menoTests = [
    'Ciśnienie tętnicze – co roku, a lepiej w domu regularnie.',
    'Cholesterol i cukier – co 1–3 lata, zależnie od wyników.',
    'TSH (tarczyca), morfologia, żelazo, witamina D, B12 – wg zaleceń.',
    'Densytometria (gęstość kości) – zwykle po 65. roku życia lub wcześniej przy ryzyku.',
    'Mammografia – co 2 lata w programie profilaktycznym (50–69 lat).',
    'Cytologia – co 3 lata (w programie profilaktycznym) lub wg zaleceń ginekologa.',
    'Kontrola ginekologiczna raz w roku.'
  ];

  /* PORADY DODATKOWE */
  Z.tips2 = [
    ['Formy przygotowania', 'Napar (liście, kwiaty – zalać wrzątkiem), odwar (korzenie, kora – gotować), macerat (zimna woda na kilka godzin – np. prawoślaz), syrop, okład, kąpiel (garść ziół w worku), inhalacja (para z naparu).'],
    ['Kiedy zbierać', 'Liście przed kwitnieniem; kwiaty w pełni kwitnienia, rano po obeschnięciu rosy; korzenie jesienią lub wczesną wiosną; owoce, gdy są dojrzałe. Zbieraj tylko to, co znasz, z dala od dróg i pól opryskiwanych.'],
    ['Jak suszyć', 'W cieniu, w przewiewnym miejscu, cienką warstwą, w temperaturze do ok. 35°C. Gotowe ziele powinno się kruszyć.'],
    ['Jak przechowywać', 'W szczelnych słoikach, ciemno, sucho. Większość ziół ok. roku; korzenie dłużej.'],
    ['Podwójna kontrola', 'Wprowadzaj nowe zioła pojedynczo i zapisuj, jak się czujesz – łatwiej wychwycić nietolerancję.'],
    ['Zimny napar', 'Łyżkę ziół zalej zimną wodą na 6–8 godzin w lodówce. Delikatny w smaku, mniej garbników.'],
    ['Ile razy dziennie', 'Łagodne zioła (melisa, mięta, rumianek) 2–3 razy dziennie. Mocniejsze – 1–2 razy i z przerwami.'],
    ['Naczynia', 'Do parzenia używaj szkła, porcelany lub ceramiki. Przykrywaj, żeby olejki nie uciekały.'],
    ['Ziołowa apteczka na wyjazd', 'Rumianek (żołądek), mięta (trawienie), melisa (sen), imbir (nudności), maść z nagietka (skóra).'],
    ['Zioła a kawa', 'Ziołowa herbata to dobra zamiana za 2. i 3. kawę, szczególnie gdy nasilają się uderzenia gorąca.'],
    ['Rytuał spokoju', 'Wieczorna filiżanka naparu to nie tylko zioła, to też 10 minut dla siebie. Odłóż telefon.'],
    ['Wizyta u lekarza', 'Weź listę wszystkich ziół, suplementów i leków. To pomaga bezpiecznie leczyć.'],
    ['Sprawdzaj skład', 'Na saszetkach i suplementach szukaj pełnej nazwy rośliny, części rośliny i dawki.'],
    ['Miód', 'Nie dodawaj miodu do wrzącej wody (powyżej 40°C traci wartość).'],
    ['Alergia', 'Pierwsza próba małej ilości. Wysypka, swędzenie, obrzęk – odstaw i do lekarza.']
  ];

  /* CIEKAWOSTKI */
  Z.trivia = [
    ['🌼 Rumianek', 'Nazwa pochodzi od greckich słów „ziemskie jabłko”, bo koszyczki pachną jabłkiem.'],
    ['🐝 Melisa', 'Jej łacińska nazwa Melissa to po grecku „pszczoła”. Pszczoły uwielbiają jej kwiaty.'],
    ['🌿 Szałwia', 'Nazwa pochodzi od łacińskiego salvere – „być zdrowym”.'],
    ['🌟 Dziurawiec', 'Gdy spojrzysz liść pod światło, widać drobne „dziurki”. To gruczoły z olejkiem.'],
    ['🌸 Lawenda', 'Nazwa pochodzi od łac. lavare – „myć”. Używano jej w kąpielach już w starożytności.'],
    ['🔥 Pokrzywa', 'Parzy, bo na włoskach ma kwasy (m.in. mrówkowy) i histaminę. Po zaparzeniu i ususzeniu przestaje parzyć.'],
    ['💛 Szafran', 'Najdroższa przyprawa świata. Jeden gram to ok. 150 kwiatów, a każdy ma tylko trzy nitki.'],
    ['🫚 Imbir', 'To nie korzeń, tylko kłącze, czyli podziemna łodyga rośliny.'],
    ['🧄 Czosnek', 'Allicyna powstaje dopiero po rozgnieceniu. Odczekaj 10 minut przed gotowaniem.'],
    ['🍃 Czym jest herbata ziołowa?', 'Botanicznie „herbatą” jest tylko napar z Camellia sinensis. Napar z ziół nazywa się tisane lub napar ziołowy.'],
    ['🦷 Mniszek', 'Angielska nazwa dandelion pochodzi z francuskiego dent-de-lion – „lwi ząb”, od kształtu liści.'],
    ['💪 Mięśnie', 'Podczas pracy wydzielają substancje (miokiny), które poprawiają nastrój i pracę mózgu.'],
    ['🦴 Kości', 'To żywa tkanka. Szkielet dorosłego człowieka przebudowuje się niemal całkowicie mniej więcej co 10 lat.'],
    ['🌡️ Uderzenia gorąca', 'Dotyczą ok. 3 na 4 kobiet. U wielu trwają średnio kilka lat (często ok. 7), ale u części krócej.'],
    ['👣 Kroki', 'Badania sugerują, że korzyści zdrowotne rosną do ok. 6–8 tysięcy kroków dziennie u osób po 60. roku życia.'],
    ['🧠 Zapach', 'Zapach jest powiązany z pamięcią. Wieczorna filiżanka melisy może się z czasem kojarzyć ze snem.'],
    ['🌹 Dzika róża', 'Owoce mają wielokrotnie więcej witaminy C niż cytryna (w przeliczeniu na 100 g).'],
    ['🍋 Cytryna', 'Sok z cytryny dodany do naparu z hibiskusa sprawia, że robi się jaśniejszy i bardziej różowy.'],
    ['🌾 Siemię lniane', 'Mielone jest lepsze, bo całe ziarna często przechodzą przez jelita niestrawione.'],
    ['🧴 Aloes', 'Żel z liścia jest od wieków stosowany na oparzenia. Żółty sok z liścia działa przeczyszczająco.']
  ];

  /* SŁOWNICZEK */
  Z.glossary = [
    ['Adaptogen', 'Roślina, która ma pomagać organizmowi radzić sobie ze stresem (np. rodiola, ashwagandha, cytryniec).'],
    ['Napar', 'Ziele zalane wrzątkiem i przykryte na 10–15 minut.'],
    ['Odwar', 'Ziele (zwykle korzeń lub kora) gotowane na małym ogniu.'],
    ['Macerat', 'Ziele moczone w zimnej wodzie przez kilka godzin.'],
    ['Fitoestrogeny', 'Roślinne substancje podobne do estrogenów (np. w soi, czerwonej koniczynie, siemieniu).'],
    ['HTZ', 'Hormonalna terapia menopauzy – leki z hormonami, przepisywane przez lekarza.'],
    ['Interakcja', 'Wzajemne oddziaływanie ziół i leków; może wzmacniać lub osłabiać ich działanie.'],
    ['Standaryzowany ekstrakt', 'Preparat o stałej, znanej zawartości substancji czynnej.'],
    ['Sarkopenia', 'Postępująca utrata masy i siły mięśni, związana z wiekiem.'],
    ['Osteoporoza', 'Choroba kości: zmniejszona gęstość i większe ryzyko złamań.'],
    ['Osteopenia', 'Obniżona gęstość kości, stan poprzedzający osteoporozę.'],
    ['Densytometria', 'Badanie gęstości kości.'],
    ['TSH', 'Hormon, którego poziom pokazuje, jak pracuje tarczyca.'],
    ['Garbniki', 'Substancje ściągające w ziołach i herbacie; utrudniają wchłanianie żelaza.'],
    ['Olejki eteryczne', 'Aromatyczne substancje w ziołach (np. w mięcie, lawendzie).'],
    ['Perimenopauza', 'Okres przed menopauzą z nieregularnymi miesiączkami i pierwszymi objawami.'],
    ['Postmenopauza', 'Czas po menopauzie.'],
    ['Tisane', 'Napar z ziół, a nie z liści herbaty.']
  ];
})();
