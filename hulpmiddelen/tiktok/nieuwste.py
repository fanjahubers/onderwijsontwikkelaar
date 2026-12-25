"""Toont TikToks van het profiel die nog niet op de site staan (nieuwste eerst). Exitcode 2: TikTok is niet te lezen."""
import json, re, subprocess, sys, datetime, pathlib
R = pathlib.Path(__file__).resolve().parents[2]
s = subprocess.run(['curl', '-sSL', '-m', '30', '-A', 'Mozilla/5.0', 'https://www.tiktok.com/embed/@onderwijsontwikkelaar'], capture_output=True, text=True).stdout
posts = {m[1]: json.loads('"' + m[2] + '"') for m in re.finditer(r'"id":"(\d{19})","desc":"((?:[^"\\]|\\.)*)"', s)}
if not posts:
    print('TikTok niet te lezen'); sys.exit(2)
site = (R / 'index.html').read_text() + (R / 'lesdias/index.html').read_text() + (R / 'hulpmiddelen/tiktok/verwerkt.txt').read_text()
for i in sorted(posts, reverse=True):
    if i not in site:
        print(i, datetime.datetime.fromtimestamp(int(i) >> 32, datetime.timezone.utc).strftime('%Y-%m-%d %H:%M UTC'), posts[i])
