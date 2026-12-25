"""Zet een TikTok met lesdia's op de site. Gebruik: python3 toevoegen.py post.json <map met png's>
post.json: {"naam","titel","soort": "economie"|"rekenen"|"taal","zin","stand" (alleen bij nieuws),"tiktok" (url),
 "dias": [["naam","titel"],["naam-oefen","titel"]], "nota": ["<p>html per dia</p>", ...]}
Zonder lesdia's: "dias": [] en "nota": []; dan komt de TikTok alleen op de voorpagina.
De map bevat <dia>.png voor elke dia en tiktok.png (eerste TikTok-dia)."""
import html, json, pathlib, re, sys
from PIL import Image
R = pathlib.Path(__file__).resolve().parents[2]
SOORT = {'economie': ('Economie en nieuws', 'Economie en nieuws'), 'rekenen': ('Rekentip', 'Rekentips'), 'taal': ('Taaltip', 'Taaltips')}
p, U = json.load(open(sys.argv[1])), pathlib.Path(sys.argv[2])
n, titel, url = p['naam'], html.escape(p['titel'], quote=True).replace('&#x27;', "'"), p['tiktok']
assert re.fullmatch(r'[a-z0-9-]+', n) and re.fullmatch(r'https://www\.tiktok\.com/@onderwijsontwikkelaar/(photo|video)/\d{19}', url)
assert len(p['nota']) == len(p['dias'])

def een(s, a, b):
    assert s.count(a) == 1, (s.count(a), a)
    return s.replace(a, b)

def plus(s, naam):
    s, k = re.subn(re.escape(naam) + r' \((\d+)\)', lambda m: f'{naam} ({int(m[1]) + 1})', s)
    assert k == 1, naam
    return s

les, voor = (R / 'lesdias/index.html').read_text(), (R / 'index.html').read_text()
assert f'"{n}": {{"titel"' not in les and url not in voor, 'staat al op de site'
if p['dias']:
    label, knop = SOORT[p['soort']]
    obj = {'titel': p['titel'], 'soort': label, **({'stand': p['stand']} if p.get('stand') else {}), 'dias': p['dias'], 'nota': p['nota'], 'tiktok': url}
    les = een(les, 'const LESDIAS = {', 'const LESDIAS = {' + json.dumps(n) + ': ' + json.dumps(obj, ensure_ascii=False).replace('</', '<\\/') + ', ')
    les = plus(plus(les, 'Alles'), knop)
    klein = f"{len(p['dias'])} dia's: uitleg en oefenen" if len(p['dias']) > 1 else '1 dia'
    m = re.search(r'<small>(1 dia[^<]*)</small>', les)
    if len(p['dias']) == 1 and m: klein = m[1]
    les = een(les, 'id="lijst">\n', f'''id="lijst">
      <li data-soort="{p['soort']}"><a href="#{n}"><img src="dia/klein/{n}.jpg" width="640" height="360" loading="lazy" alt=""><span class="label">{label}</span><b>{titel}</b><span class="st">{html.escape(p['zin'], quote=False)}</span><small>{klein}</small></a></li>
''')
blok = re.search(r'<div class="tiktoks">\n(.*?)    </div>\n', voor, re.S)
kaarten = re.findall(r'      <a .*?</a>\n', blok[1], re.S)
nieuw = f'''      <a href="{url}" target="_blank" rel="noopener">
        <img src="img/tiktok-{n}.jpg" width="540" height="960" loading="lazy" alt="TikTok: {titel}">
        <span>{titel}</span>
      </a>
'''
voor = voor.replace(blok[1], nieuw + ''.join(kaarten[:3]))
if p['dias']:
    voor, k = re.subn(r'(<a class="ld-verwijs".*?lesdias/dia/klein/)[a-z0-9-]+\.jpg', rf'\g<1>{n}.jpg', voor, count=1, flags=re.S)
    assert k == 1
for d, _ in p['dias']:
    im = Image.open(U / f'{d}.png').convert('RGB')
    im.save(R / f'lesdias/dia/{d}.jpg', quality=90)
    im.resize((640, 360), Image.LANCZOS).save(R / f'lesdias/dia/klein/{d}.jpg', quality=90)
Image.open(U / 'tiktok.png').convert('RGB').resize((540, 960), Image.LANCZOS).save(R / f'img/tiktok-{n}.jpg', quality=90)
(R / 'lesdias/index.html').write_text(les); (R / 'index.html').write_text(voor)
verwerkt = R / 'hulpmiddelen/tiktok/verwerkt.txt'
verwerkt.write_text(url[-19:] + '\n' + verwerkt.read_text())
i = les.index('const LESDIAS = ') + 16
d, _ = json.JSONDecoder().raw_decode(les[i:])
assert len(d) == les.count('<li data-soort=')
print('klaar:', len(d), "onderwerpen; controleer het resultaat in de browser")
