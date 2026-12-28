"""Toont TikToks van het profiel die nog niet op de site staan (nieuwste eerst). Exitcode 2: TikTok is niet te lezen."""
import json, re, subprocess, sys, datetime, pathlib, time
R = pathlib.Path(__file__).resolve().parents[2]
posts = {}
for wacht in (0, 20, 40):  # TikTok weigert soms even (429 ratelimit): rustig wachten en opnieuw proberen
    time.sleep(wacht)
    r = subprocess.run(['curl', '-sSL', '-m', '30', '-w', '\n%{http_code}', '-A', 'Mozilla/5.0', 'https://www.tiktok.com/embed/@onderwijsontwikkelaar'], capture_output=True, text=True)
    s, _, code = r.stdout.rpartition('\n')
    posts = {m[1]: json.loads('"' + m[2] + '"') for m in re.finditer(r'"id":"(\d{19})","desc":"((?:[^"\\]|\\.)*)"', s)}
    if posts:
        break
else:
    print('TikTok niet te lezen, code', code, r.stderr.strip()); sys.exit(2)
site = (R / 'index.html').read_text() + (R / 'lesdias/index.html').read_text() + (R / 'hulpmiddelen/tiktok/verwerkt.txt').read_text()
for i in sorted(posts, reverse=True):
    if i not in site:
        print(i, datetime.datetime.fromtimestamp(int(i) >> 32, datetime.timezone.utc).strftime('%Y-%m-%d %H:%M UTC'), posts[i])
