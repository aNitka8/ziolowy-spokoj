# Pobiera zdjecia ziol z Wikimedia Commons (tylko wolne licencje) i zapisuje autorow w js/images.js
import json, re, sys, time, urllib.parse, urllib.request, pathlib, html
ROOT = pathlib.Path(__file__).resolve().parent.parent
UA = {'User-Agent': 'ZiolowySpokoj/1.0 (edukacyjna apka o ziolach)'}
FREE = re.compile(r'^(CC0|CC BY( |-SA )?[\d.]*|CC BY-SA[ \d.]*|Public domain|PD.*|CC BY[ \d.]*)$', re.I)
OKLIC = ('cc0', 'cc by', 'cc by-sa', 'public domain', 'pd')

def get(url, binary=False):
    for i in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r:
                d = r.read(); return d if binary else json.loads(d)
        except Exception as e:
            time.sleep(4 * (i + 1))
    return None

def ok_license(s):
    s = (s or '').lower().replace('-', ' ')
    return any(s.startswith(x.replace('-', ' ')) for x in OKLIC) and 'nc' not in s.split() and ' nd' not in s

def find(lat):
    t = lat.replace('×', '').replace('  ', ' ').strip()
    q = 'https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages&piprop=name&titles=' + urllib.parse.quote(t)
    d = get(q)
    if not d: return None
    for p in d['query']['pages'].values():
        if p.get('pageimage'): return 'File:' + p['pageimage']
    return None

def info(fname):
    q = ('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=480&titles='
         + urllib.parse.quote(fname))
    d = get(q)
    if not d: return None
    for p in d['query']['pages'].values():
        ii = (p.get('imageinfo') or [None])[0]
        if not ii: return None
        m = ii['extmetadata']
        lic = m.get('LicenseShortName', {}).get('value', '')
        art = re.sub(r'<[^>]+>', '', m.get('Artist', {}).get('value', '')).strip()
        return dict(thumb=ii['thumburl'], page=ii['descriptionurl'], license=html.unescape(lic), author=html.unescape(art) or 'nieznany autor')
    return None

# lista ziol z herbs.js + herbs2.js
src = ''.join((ROOT / 'js' / f).read_text(encoding='utf-8') for f in ('herbs.js', 'herbs2.js'))
herbs = re.findall(r"id: '([a-z0-9]+)', n: '([^']+)', lat: '([^']+)'", src) + re.findall(r"H\('([a-z0-9]+)', '([^']+)', '([^']+)'", src)
manual = json.loads((ROOT / 'tools' / 'reczne.json').read_text(encoding='utf-8')) if (ROOT / 'tools' / 'reczne.json').exists() else {}
out = {}; miss = []
old = ROOT / 'js' / 'images.js'
if old.exists():
    m = re.search(r'ZS.imgs = (\{.*\});', old.read_text(encoding='utf-8'), re.S)
    if m:
        for k, v in json.loads(m.group(1)).items():
            if (ROOT / 'img' / v['file']).exists(): out[k] = v
for hid, n, lat in herbs[:int(__import__("os").environ.get("LIM","999"))]:
    if hid in out: continue
    time.sleep(1.0)
    fn = manual.get(hid) or find(lat)
    inf = info(fn) if fn else None
    if not inf or not ok_license(inf['license']):
        miss.append((hid, n, lat, fn, inf and inf['license'])); continue
    data = get(inf['thumb'], True)
    if not data: miss.append((hid, n, lat, fn, 'pobieranie')); continue
    (ROOT / 'img' / (hid + '.jpg')).write_bytes(data)
    out[hid] = dict(file=hid + '.jpg', title=fn.replace('File:', ''), author=inf['author'][:120], license=inf['license'], url=inf['page'])
    print('OK', hid, inf['license'], len(data) // 1024, 'KB'); time.sleep(0.25)
(ROOT / 'js' / 'images.js').write_text('/* Zdjecia ziol: Wikimedia Commons (wolne licencje). Autorzy: tez w CREDITS.md. */\nwindow.ZS = window.ZS || {};\nZS.imgs = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n', encoding='utf-8')
json.dump(miss, open(ROOT / 'tools' / 'brak-zdjec.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ZDJEC', len(out), 'BRAK', len(miss))
