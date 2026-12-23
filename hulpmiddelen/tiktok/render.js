// Gebruik: node render.js <uitmap> <naam>=<bronbestand> ...  (.dc.html = TikTok-dia 1080x1920, anders lesdia 1920x1080)
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const fonts = path.resolve(__dirname, '../../fonts'), sys = '/usr/share/fonts/opentype/inter/';
const b64 = (f) => fs.readFileSync(f).toString('base64');
let css = fs.readFileSync(fonts + '/lettertypen.css', 'utf8').replace(/url\(([^)]+)\)/g, (m, u) => `url(data:font/woff2;base64,${b64(path.join(fonts, u))})`);
for (const [w, n] of [[700, 'Bold'], [800, 'ExtraBold']]) if (fs.existsSync(`${sys}Inter-${n}.otf`)) css += `@font-face{font-family:Inter;font-weight:${w};src:url(data:font/otf;base64,${b64(`${sys}Inter-${n}.otf`)})}`;
(async () => {
  const [uit, ...lijst] = process.argv.slice(2), b = await chromium.launch();
  for (const x of lijst) {
    const [naam, bron] = x.split('='), tt = bron.endsWith('.dc.html'), s = fs.readFileSync(bron, 'utf8');
    const html = tt ? s.match(/<\/helmet>([\s\S]*)<\/x-dc>/)[1] : s.replace(/<aside>[\s\S]*?<\/aside>/g, '');
    const [w, h] = tt ? [1080, 1920] : [1920, 1080];
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.setContent(`<!doctype html><meta charset="utf-8"><style>${css}*{box-sizing:border-box}body{margin:0}${tt ? '' : 'section{width:1920px;height:1080px}h1,h2,h3,p{margin:0}'}</style>${html}`);
    await p.evaluate(() => document.fonts.ready);
    const hoog = await p.evaluate(() => document.documentElement.scrollHeight);
    if (hoog > h) console.log(`LET OP: ${naam} loopt over (${hoog} > ${h})`);
    await p.screenshot({ path: `${uit}/${naam}.png` }); await p.close();
  }
  await b.close();
})();
