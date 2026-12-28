/* Ostrzeżenia sanepidu (GIS): gis.json odświeża GitHub Actions (tools/gis.mjs). Pokazujemy te o ziołach, herbatach, suplementach i podobnych produktach. */
window.ZS = window.ZS || {};
(function () {
  const KEY = 'zs-gis-seen', DAY = 864e5;
  const RX = /zioł|ziel|herbat|napar|suplement|ekstrakt|korze|kurkum|imbir|pestk|nasion|morel|cyjanowod|alkaloid|tropan|pirolizyd|żeń|ashwag|ginseng|szafran|lukrecj|mięt|melis|rumian|pokrzyw|przypraw|miód|grzyb|kawa|matcha|witamin|spiruli|chlorell|konopi|cbd|mak\b|maku|kapsuł|tabletk/i;
  const A = ZS.alerts = { items: [], checked: '' };
  const seen = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(s) ? s : []; } catch (e) { return []; } };
  const age = d => (Date.now() - Date.parse(d)) / DAY;
  A.date = d => d.split('-').reverse().join('.');
  A.short = t => { const s = t.replace(/^(aktualizacja )?ostrzeżenia? publiczne(go)?[^:]*:\s*/i, ''); return s.charAt(0).toUpperCase() + s.slice(1); };
  A.relevant = () => A.items.filter(x => RX.test(x.title));
  A.fresh = () => { const s = seen(); return A.relevant().filter(x => s.indexOf(x.url) < 0 && age(x.date) <= 30); };
  A.read = () => { try { localStorage.setItem(KEY, JSON.stringify(A.items.map(x => x.url))); } catch (e) {} };
  A.stale = () => !!A.checked && age(A.checked) > 4;
  A.load = done => {
    fetch('gis.json', { cache: 'no-cache' }).then(r => r.json()).then(d => {
      const items = (d.items || []).filter(x => x && typeof x.title === 'string' && /^\d{4}-\d\d-\d\d$/.test(x.date) && String(x.url).indexOf('https://www.gov.pl/') === 0);
      const changed = d.checked !== A.checked || JSON.stringify(items) !== JSON.stringify(A.items);
      A.items = items; A.checked = d.checked || '';
      if (changed) done();
    }).catch(() => {});
  };
})();
