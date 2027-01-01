// ============================================================
// DAGOPENINGEN – een actueel onderwerp uit het nieuws dat jongeren bezighoudt.
// De site toont automatisch die van vandaag; op een dag zonder (weekend, vakantie)
// de eerstvolgende. Nieuwe toevoegen: kopieer een blok en pas alles aan.
// datum = JJJJ-MM-DD. lessonup leeg laten = nog geen LessonUp-les.
// concept: true = nog niet goedgekeurd door Fanja; staat dan niet op de site.
// ============================================================
const DAGOPENINGEN = [
  {
    datum: '2026-12-14',
    onderwerp: 'Geld',
    titel: 'Zo gaan de nieuwe eurobiljetten eruitzien',
    tekst: 'De Europese Centrale Bank heeft gekozen: de nieuwe eurobiljetten krijgen rivieren en vogels als thema. Het is het eerste helemaal nieuwe ontwerp sinds de euro in 2002 kwam. Iedereen in Europa mocht meedenken in een publieksenquête. Het duurt nog wel even: de eerste nieuwe biljetten komen pas over een paar jaar in je portemonnee. De oude blijven gewoon geldig.',
    stelling: 'Over tien jaar betaalt niemand meer met briefgeld.',
    vragen: [
      'Wanneer had jij voor het laatst een briefje in je handen?',
      'Waarom kiest de bank voor rivieren en vogels, en niet voor bekende mensen?',
      'Wie hebben contant geld nog hard nodig?',
      'Wat zou jij op een eurobiljet zetten?',
    ],
    bron: { naam: 'Europese Centrale Bank', url: 'https://www.ecb.europa.eu/euro/banknotes/future_banknotes/selected-design/html/index.nl.html' },
    lessonup: 'https://www.lessonup.com/nl/channel/economievoorvmbo/lesson/2XTswLu3b4MjwhuuJ',
  },
  {
    datum: '2026-12-15',
    onderwerp: 'Sociale media',
    titel: 'Al op je achtste op sociale media',
    tekst: 'Nieuw onderzoek onder 1500 ouders laat zien: de helft van de kinderen van 7 tot 9 jaar zit elke dag op sociale media. Bij 13- tot 15-jarigen is dat bijna iedereen. Dat is opvallend, want de meeste apps zijn pas vanaf 13 jaar. Veel ouders willen dat de techbedrijven kinderen beter beschermen. Ook in Europa wordt gepraat over een leeftijdsgrens.',
    stelling: 'Sociale media moeten verboden worden onder de 15 jaar.',
    vragen: [
      'Hoe oud was jij toen je je eerste account had?',
      'Wat is er leuk aan sociale media, en wat niet?',
      'Moeten ouders kunnen meekijken op je account? Tot welke leeftijd?',
      'Hoe zou je zo\'n leeftijdsgrens kunnen controleren?',
    ],
    bron: { naam: 'Rijksoverheid', url: 'https://www.rijksoverheid.nl/actueel/nieuws/2026/12/14/nieuw-onderzoek-naar-mediaopvoeding-helft-kinderen-van-7-tot-9-jaar-dagelijks-op-sociale-media' },
    lessonup: 'https://www.lessonup.com/nl/channel/economievoorvmbo/lesson/ZtHQv7SDum2hAuukG',
  },
  {
    datum: '2026-12-16',
    onderwerp: 'Muziek',
    titel: 'Wat luisterde Nederland in 2026?',
    tekst: 'Spotify zette de jaarlijstjes weer online. In Nederland werd Lil Kleine het meest beluisterd. De Britse zangeres Olivia Dean was de grootste stijger. Wereldwijd staat Bad Bunny weer bovenaan. Op sociale media delen miljoenen mensen hun eigen Wrapped: hun meest geluisterde nummers en artiesten van het jaar.',
    stelling: 'Je muzieksmaak zegt veel over wie je bent.',
    vragen: [
      'Wat stond er bovenaan in jouw lijstje van dit jaar?',
      'Deel je je Wrapped online? Waarom wel of niet?',
      'Hoe komt het dat veel hits eerst groot worden op TikTok?',
      'Wat weet Spotify allemaal over jou door wat je luistert?',
    ],
    bron: { naam: 'nieuws.nl', url: 'https://nieuws.nl/entertainment/lil-kleine-is-de-meest-beluisterde-artiest-van-2026-op-spotify' },
    lessonup: 'https://www.lessonup.com/nl/channel/economievoorvmbo/lesson/2HogiKLis34DZoapL',
  },
  {
    datum: '2026-12-17',
    onderwerp: 'Online shoppen',
    titel: 'Veel minder pakketjes uit China',
    tekst: 'Er komen veel minder pakketjes uit China naar Nederland dan een jaar geleden. Dat komt door een nieuwe regel van de Europese Unie: sinds de zomer geldt er een extra heffing van een paar euro op goedkope pakketjes van webshops als Temu en Shein. Daardoor zijn goedkope spullen ineens minder goedkoop. Europa wil zo eerlijker concurrentie voor winkels hier en minder afval.',
    stelling: 'Het is goed dat bestellen bij Chinese webshops duurder wordt.',
    vragen: [
      'Bestel jij weleens bij Temu, Shein of AliExpress? Wat dan?',
      'Waarom zijn spullen daar zo goedkoop?',
      'Wie is blij met deze heffing, en wie niet?',
      'Koop je nu iets anders, of ergens anders?',
    ],
    bron: { naam: 'NOS Jeugdjournaal', url: 'https://jeugdjournaal.nl/l/2644313' },
    lessonup: 'https://www.lessonup.com/nl/channel/economievoorvmbo/lesson/Y5GvGvJindKg5uCii',
  },
  {
    datum: '2026-12-18',
    onderwerp: 'Taal',
    titel: 'Faaah is het Kinderwoord van 2026',
    tekst: 'Ruim 150.000 kinderen stemden via het NOS Jeugdjournaal. De winnaar: "faaah". Je roept het als iets misgaat, als je schrikt of als je ergens van baalt. Het won nipt van "huss huss huss", wat je zegt als iemand moet opschieten. Vorig jaar won "67", het jaar daarvoor "bruh".',
    stelling: 'Woorden als faaah maken het Nederlands armer.',
    vragen: [
      'Welk woord had jij gekozen? Waarom?',
      'Hoe komt het dat zo\'n woord in een paar weken overal te horen is?',
      'Zeg je zulke woorden ook tegen je ouders of je docent? Waarom wel of niet?',
      'Welk woord van nu zegt over tien jaar niemand meer?',
    ],
    bron: { naam: 'NOS', url: 'https://nos.nl/artikel/2643917-faaah-is-uitgeroepen-tot-kinderwoord-van-het-jaar-2026' },
    lessonup: 'https://www.lessonup.com/nl/channel/economievoorvmbo/lesson/84KesiA5DLsAFuWit',
  },
  {
    // Vakantieslide: geldt van datum t/m tot. Kan bij elke vakantie opnieuw gebruikt worden.
    datum: '2026-12-19', tot: '2027-01-03', vakantie: true,
    onderwerp: 'Kerstvakantie',
    titel: 'Fijne kerstvakantie!',
    tekst: 'Twee weken vrij. Geniet ervan en rust lekker uit. Tot in het nieuwe jaar!',
    afbeelding: 'img/vakantie-kerst.svg',
    vragen: []
  },
  {
    datum: '2027-01-04',
    onderwerp: 'Nieuw jaar',
    titel: 'Welkom in 2027!',
    tekst: 'Een nieuw jaar is een frisse start. Veel mensen bedenken iets wat ze dit jaar willen doen of leren: een nieuwe sport, beter plannen voor school of vaker iets leuks met vrienden. Het helpt om je voornemen klein en concreet te maken. En gaat het een keer mis? Dan ga je de volgende dag gewoon weer verder.',
    stelling: 'In 2027 ga ik iets nieuws proberen.',
    vragen: [
      'Wat was het leukste moment van je vakantie?',
      'Waar kijk je dit jaar het meest naar uit?',
      'Wat wil jij dit jaar leren of beter doen?',
      'Hoe kunnen we elkaar in de klas helpen om dat vol te houden?',
    ],
    bron: { naam: 'Radboud Universiteit', url: 'https://www.ru.nl/onderzoek/onderzoeksnieuws/vier-tips-om-je-goede-voornemens-ook-in-februari-door-te-zetten' },
    lessonup: 'https://www.lessonup.com/nl/channel/economievoorvmbo/lesson/b2oEpakefs2DdCiqz',
  },
];
