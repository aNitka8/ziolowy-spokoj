/* Ziołowy Spokój – kalendarz ziół i przypomnienia (dane). Zbieraj tylko to, co dobrze znasz. */
(function () {
  const Z = window.ZS;
  Z.months = ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec', 'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień'];
  /* zbiory = id ziół; robimy = co warto zrobić; uwaga = ostrzeżenie */
  Z.calendar = [
    { m: 'Styczeń', zbiory: [], robimy: 'Czas na porządek w słoikach: sprawdź daty, wyrzuć stare i zawilgocone ziele. Pij zimowe, rozgrzewające mieszanki. Posiej zioła na parapecie (mięta, melisa, tymianek, bazylia).', mix: ['Rozgrzewająca na zimę', 'Na przeziębienie'], uwaga: 'Zimą dbaj o witaminę D i ruch w domu.' },
    { m: 'Luty', zbiory: [], robimy: 'Zaplanuj zbiory na rok, uzupełnij słoiki i woreczki. Na wczesną wiosnę przygotuj nożyk, sekator i papierowe torby.', mix: ['Na przeziębienie', 'Złote mleko'], uwaga: 'W lutym nic jeszcze nie zbieramy. Kupuj ziele w aptece lub sklepie zielarskim.' },
    { m: 'Marzec', zbiory: ['pokrzywa', 'mniszek'], robimy: 'Pierwsze młode liście: pokrzywa i mniszek na wiosenne napary i zupy (zbieraj tylko z czystych miejsc).', mix: ['Wiosenne oczyszczanie'], uwaga: 'Nie myl czosnku niedźwiedziego z trującą konwalią i zimowitem – jeśli nie jesteś pewna, nie zbieraj.' },
    { m: 'Kwiecień', zbiory: ['pokrzywa', 'mniszek', 'brzoza'], robimy: 'Młode liście pokrzywy i mniszka (kuracja wiosenna), pierwsze listki brzozy. Susz w cieniu.', mix: ['Wiosenne oczyszczanie', 'Na kości i stawy (dodatek do ruchu)'], uwaga: 'Zbieraj z dala od dróg i pól opryskiwanych, w rękawiczkach.' },
    { m: 'Maj', zbiory: ['mniszek', 'brzoza', 'przywrotnik', 'glog', 'rumianek'], robimy: 'Kwiaty i liście mniszka, liście brzozy, kwiaty głogu, przywrotnik. Pod koniec maja zakwita bez czarny.', mix: ['Wiosenne oczyszczanie', 'Na dobry sen'], uwaga: 'Głóg suszymy w cieniu; zbieraj kwiaty rano, gdy obeschnie rosa.' },
    { m: 'Czerwiec', zbiory: ['bez', 'lipa', 'melisa', 'mieta', 'szalwia', 'nagietek', 'rumianek', 'babka', 'tymianek'], robimy: 'Wysyp kwiatów: bez czarny, lipa (od końca czerwca), nagietek, rumianek. Melisę i miętę zbieraj przed kwitnieniem.', mix: ['Na przeziębienie', 'Orzeźwiający napój hibiskusowy'], uwaga: 'Zbiory w ciepły, suchy poranek po obeschnięciu rosy.' },
    { m: 'Lipiec', zbiory: ['lipa', 'dziurawiec', 'rumianek', 'nagietek', 'tymianek', 'krwawnik', 'lawenda', 'majeranek', 'melisa'], robimy: 'Lipa, dziurawiec (kwitnie od lipca), krwawnik, lawenda, tymianek. Suszymy do szczelnych słoików.', mix: ['Na uderzenia gorąca i poty', 'Na stres i napięcie'], uwaga: 'Dziurawiec uczula na słońce i wchodzi w interakcje z lekami – sprawdź zakładkę „Uwaga!”.' },
    { m: 'Sierpień', zbiory: ['dziurawiec', 'nawlo', 'lawenda', 'tymianek', 'mieta', 'oregano'], robimy: 'Ostatni dziurawiec, nawłoć, lawenda, drugi zbiór mięty. Zaczynają dojrzewać szyszki chmielu.', mix: ['Na dobry sen', 'Na sen w menopauzie'], uwaga: 'Susz w przewiewnym, zacienionym miejscu do ok. 35°C.' },
    { m: 'Wrzesień', zbiory: ['chmiel', 'glog', 'roza', 'zurawina'], robimy: 'Szyszki chmielu, pierwsze owoce głogu i dzikiej róży. Warto zbierać po pierwszych przymrozkach, wtedy są słodsze.', mix: ['Na sen w menopauzie', 'Na siły i odporność'], uwaga: 'Z owoców róży usuń włoski z nasion, drażnią.' },
    { m: 'Październik', zbiory: ['roza', 'glog', 'mniszek', 'lopian', 'kozlek', 'perz'], robimy: 'Owoce dzikiej róży i głogu. Czas korzeni: mniszek, łopian, kozłek (po obumarciu nadziemnej części).', mix: ['Na siły i odporność', 'Na przeziębienie'], uwaga: 'Korzenie umyj, pokrój i susz w ciepłym, przewiewnym miejscu.' },
    { m: 'Listopad', zbiory: ['kozlek', 'lopian'], robimy: 'Ostatnie korzenie, uzupełnianie zapasów, opisywanie słoików (nazwa, data).', mix: ['Rozgrzewająca na zimę', 'Na kaszel'], uwaga: 'Ziele opisz datą zbioru. Większość ziół nadaje się do użytku ok. roku.' },
    { m: 'Grudzień', zbiory: [], robimy: 'Zimowe herbatki, złote mleko, ziołowe prezenty w słoiku (mieszanka + karteczka z przepisem). Podsumuj, co się sprawdziło.', mix: ['Rozgrzewająca na zimę', 'Złote mleko'], uwaga: 'Pamiętaj o ruchu, świetle dziennym i witaminie D.' }
  ];

  /* PRZYPOMNIENIA – gotowe propozycje (kalendarz w telefonie je wyświetli) */
  Z.reminders = [
    { id: 'napar', t: '🍵 Wieczorny napar na spokój', time: '20:30', days: 'codziennie', rr: 'FREQ=DAILY', desc: 'Czas na ziołowy napar (np. melisa) i 10 minut dla siebie. Odłóż telefon.' },
    { id: 'sila', t: '💪 Trening siłowy', time: '18:00', days: 'Pn i Cz', rr: 'FREQ=WEEKLY;BYDAY=MO,TH', desc: 'Trening siłowy całego ciała, 30–40 minut. Rozgrzewka 5 minut.' },
    { id: 'spacer', t: '🚶‍♀️ Szybki spacer 30 minut', time: '17:00', days: 'Wt i Pt', rr: 'FREQ=WEEKLY;BYDAY=TU,FR', desc: 'Szybki spacer, najlepiej na świeżym powietrzu.' },
    { id: 'rownowaga', t: '🧘 Równowaga i rozciąganie', time: '18:00', days: 'Śr', rr: 'FREQ=WEEKLY;BYDAY=WE', desc: '20 minut równowagi i rozciągania.' },
    { id: 'woda', t: '💧 Szklanka wody', time: '11:00', days: 'codziennie', rr: 'FREQ=DAILY', desc: 'Wypij szklankę wody. Zioła nie zastąpią wody.' },
    { id: 'supl', t: '💊 Suplementy i leki wg zaleceń', time: '08:00', days: 'codziennie', rr: 'FREQ=DAILY', desc: 'Przyjmij leki i suplementy zgodnie z zaleceniami lekarza.' },
    { id: 'przerwa', t: '⏸️ Przerwa od mocniejszych ziół', time: '09:00', days: 'co 3 tygodnie', rr: 'FREQ=DAILY;INTERVAL=21', desc: 'Sprawdź: czy robisz przerwę od mocniejszych ziół (szałwia, skrzyp, lukrecja)?' }
  ];
})();
