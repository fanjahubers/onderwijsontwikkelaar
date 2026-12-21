// Bezoekersteller (GoatCounter): anoniem en zonder cookies. Vul de code in (het stuk vóór .goatcounter.com).
// Zonder code wordt er niets verstuurd. De uitleg voor bezoekers staat bij Over (index.html).
const TELLER = 'fanjahubers';
(() => {
  const test = /^(localhost|127\.0\.0\.1)$/.test(location.hostname); // op de eigen computer niet tellen, alleen bewaren om te testen
  const test_lijst = window.__geteld = [];
  let eerste = true;
  // Eigen bezoeken uitzetten: open de site één keer met ?niet-tellen erachter (per apparaat en browser). Weer aan: ?wel-tellen.
  let uit = false;
  try {
    const q = new URLSearchParams(location.search);
    if (q.has('niet-tellen')) localStorage.setItem('niet-tellen', '1');
    if (q.has('wel-tellen')) localStorage.removeItem('niet-tellen');
    uit = localStorage.getItem('niet-tellen') === '1';
  } catch (e) { /* opslag geblokkeerd: gewoon tellen */ }
  // pad = naam van de pagina of klik; klik = true voor een klik in plaats van een bezoek.
  window.tel = (pad, klik) => {
    if (uit) return;
    const p = new URLSearchParams({ p: pad, t: klik ? pad : document.title, rnd: Math.random().toString(36).slice(2) });
    if (klik) p.set('e', 'true');
    else if (eerste) { eerste = false; if (document.referrer && !document.referrer.startsWith(location.origin)) p.set('r', document.referrer); }
    p.set('s', [screen.width, screen.height, devicePixelRatio || 1].join(','));
    if (test) { test_lijst.push((klik ? 'klik ' : '') + pad); return; }
    if (!TELLER || navigator.webdriver) return;
    new Image().src = `https://${TELLER}.goatcounter.com/count?${p}`;
  };
  // Kliks op bijdrage, LessonUp en materiaal.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]'); if (!a) return;
    if (a.closest('.bijdrage')) tel(a.href.includes('paypal') ? 'bijdrage-paypal' : 'bijdrage-ideal', true);
    else if (a.hostname.endsWith('lessonup.com')) tel('lessonup ' + a.pathname, true);
    else if (a.pathname.includes('/materiaal/')) tel('materiaal ' + a.pathname.split('/').pop(), true);
  });
})();
