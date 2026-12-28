/* Nagłówek dnia: święta, imieniny, przysłowie i porada – codziennie inne. */
(function () {
  var FIXED = {
    '01-01': 'Nowy Rok', '01-06': 'Trzech Króli', '01-21': 'Dzień Babci', '01-22': 'Dzień Dziadka', '02-02': 'Dzień Mokradeł', '02-14': 'Walentynki', '02-17': 'Dzień Kota',
    '03-03': 'Dzień Dzikiej Przyrody', '03-08': 'Dzień Kobiet', '03-21': 'Pierwszy dzień wiosny i Dzień Lasów', '03-22': 'Dzień Wody',
    '04-01': 'Prima Aprilis', '04-07': 'Światowy Dzień Zdrowia', '04-22': 'Dzień Ziemi',
    '05-01': 'Święto Pracy', '05-03': 'Święto Konstytucji 3 Maja', '05-20': 'Dzień Pszczół', '05-22': 'Dzień Różnorodności Biologicznej', '05-26': 'Dzień Matki',
    '06-01': 'Dzień Dziecka', '06-05': 'Dzień Środowiska', '06-21': 'Pierwszy dzień lata', '06-23': 'Dzień Ojca',
    '07-01': 'Dzień Psa', '08-08': 'Dzień Kota (międzynarodowy)', '08-15': 'Matki Boskiej Zielnej i Święto Wojska Polskiego',
    '09-23': 'Pierwszy dzień jesieni', '10-04': 'Dzień Zwierząt', '11-01': 'Wszystkich Świętych', '11-11': 'Święto Niepodległości', '11-30': 'Andrzejki',
    '12-04': 'Barbórka', '12-06': 'Mikołajki', '12-15': 'Dzień Herbaty', '12-21': 'Pierwszy dzień zimy', '12-24': 'Wigilia', '12-25': 'Boże Narodzenie', '12-26': 'Drugi dzień świąt', '12-31': 'Sylwester'
  };
  var PROVERBS = [
    'Kwiecień plecień, bo przeplata trochę zimy, trochę lata.', 'W marcu jak w garncu.', 'Gdy luty, obuj buty.', 'Styczeń mrozi, lipiec skwarzy.', 'Suchy marzec, mokry maj, będzie żyto niby gaj.',
    'Deszcz majowy – chleb gotowy.', 'Czerwiec mokry po zimnym maju, chłopom w żniwa jakby w raju.', 'Gdy w lipcu słońce dopieka, urodzaj dobry nas czeka.', 'W sierpniu każdy kwiat woła: weź mnie do kościoła.', 'Wrzesień chłodny, obfity, już zboża zżęte.',
    'W październiku chodź po lesie, boć on grzyby jeszcze niesie.', 'Gdy w listopadzie liść nie spada, ostrą zimę zapowiada.', 'Grudzień ziemię grudzi.', 'Na świętego Grzegorza idzie zima do morza.', 'Święta Anka – chłodne wieczory i ranki.',
    'Na Gromnicę masz zimy połowicę.', 'Od świętej Anki zimne wieczory i ranki.', 'Po świętym Michale można paść na zagonie śmiało.', 'Barbara po wodzie, Boże Narodzenie po lodzie.', 'Jedna jaskółka wiosny nie czyni.',
    'Nie ma róży bez kolców.', 'Niedaleko pada jabłko od jabłoni.', 'Czego Jaś się nie nauczy, tego Jan nie będzie umiał.', 'Kto sieje wiatr, ten zbiera burzę.', 'Jak sobie posiejesz, tak będziesz zbierać.',
    'Złego diabli nie biorą.', 'Cicha woda brzegi rwie.', 'Ziarnko do ziarnka, a zbierze się miarka.', 'Kropla drąży skałę.', 'Nie od razu Kraków zbudowano.',
    'Gdzie drwa rąbią, tam wióry lecą.', 'Nie wywołuj wilka z lasu.', 'Im dalej w las, tym więcej drzew.', 'Apetyt rośnie w miarę jedzenia.', 'Lepszy wróbel w garści niż gołąb na dachu.',
    'Kto rano wstaje, temu Pan Bóg daje.', 'Śmiech to zdrowie.', 'Ruch to zdrowie.', 'Co nagle, to po diable.', 'Dla chcącego nic trudnego.',
    'Trawa u sąsiada zawsze zieleńsza.', 'Stary, a jary.', 'Kot w rękawiczkach myszy nie łowi.', 'Gdy kota nie ma, myszy harcują.', 'Nosił wilk razy kilka, ponieśli i wilka.',
    'Pies, który dużo szczeka, mało gryzie.', 'Uderz w stół, a nożyce się odezwą.', 'Bez pracy nie ma kołaczy.', 'Zgoda buduje, niezgoda rujnuje.', 'Nie chwal dnia przed zachodem słońca.',
    'Jaki początek, taki koniec.', 'Lepiej późno niż wcale.', 'Czym chata bogata, tym rada.', 'Prawdziwych przyjaciół poznaje się w biedzie.', 'Co ma wisieć, nie utonie.',
    'Z dużej chmury mały deszcz.', 'Po burzy zawsze wychodzi słońce.', 'Kto pyta, nie błądzi.', 'Jedno jabłko dziennie trzyma lekarza z daleka.', 'Uśmiech nic nie kosztuje, a wiele daje.'
  ];
  var TIPS = [
    'Zioła zbieraj rano, gdy obeschnie rosa.', 'Susz zioła w cieniu i przewiewie, nie na słońcu.', 'Opisz słoik z ziołami: nazwa i data zbioru.',
    'Zalewaj zioła wodą po zagotowaniu i parz pod przykryciem 10 minut.', 'Wypij dziś szklankę wody – ciało też potrzebuje podlewania.', 'Zrób trzy spokojne oddechy przy otwartym oknie.',
    'Nie zbieraj roślin przy ruchliwej drodze.', 'Zbieraj tylko to, co na pewno rozpoznajesz.', 'Przed nowym ziołem zapytaj lekarza lub farmaceutę, jeśli bierzesz leki.',
    'Nie pij jednego rodzaju ziół bez przerwy – rób przerwy co kilka tygodni.', 'Wieczorem wybierz melisę lub rumianek, rano miętę.', 'Napar najlepiej pić ciepły, małymi łykami.',
    'Wyjdź na 10 minut na spacer – ruch to zdrowie.', 'Rozciągnij dziś kark i barki, minuta wystarczy.', 'Zapisz w apce ulubione zioła, żeby szybko do nich wracać.',
    'Przechowuj suszone zioła w szczelnych słoikach, z dala od światła.', 'Po kilku dniach picia ziół zobacz, jak się czujesz, i zanotuj.', 'Ruch dwa razy w tygodniu wzmacnia mięśnie i kości.'
  ];
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function easter(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
    var l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - c % 4) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
    return new Date(y, Math.floor(n / 31) - 1, n % 31 + 1);
  }
  ZS.dzis = function (now) {
    var d = new Date(now.getFullYear(), now.getMonth(), now.getDate()), n = Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
    var key = pad(d.getMonth() + 1) + '-' + pad(d.getDate()), e = easter(d.getFullYear()), out = [];
    [[-52, 'Tłusty Czwartek'], [-46, 'Środa Popielcowa'], [0, 'Wielkanoc'], [1, 'Poniedziałek Wielkanocny'], [60, 'Boże Ciało']].forEach(function (x) {
      var m = new Date(e.getFullYear(), e.getMonth(), e.getDate() + x[0]);
      if (m.getTime() === d.getTime()) out.push(x[1]);
    });
    if (FIXED[key]) out.push(FIXED[key]);
    var day = (ZS.daysData || {})[key];
    var stem = function (s) { return s.toLowerCase().replace(/międzynarodowy|światowy|ogólnopolski|narodowy|dzień|święto/g, '').replace(/\s+/g, ' ').trim().slice(0, 9); };
    (day ? day[0] : []).forEach(function (s) { if (!out.some(function (o) { return stem(o) === stem(s); })) out.push(s + (day[1] ? ' (święto od apki)' : '')); });
    return { date: d, names: out, saints: (ZS.names || {})[key] || '', proverb: PROVERBS[n % PROVERBS.length], tip: TIPS[n % TIPS.length] };
  };
})();
