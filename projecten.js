// ============================================================
// PROJECTEN – waar Onderwijsontwikkelaar aan werkt.
// Teksten mag je vrij aanpassen. url leeg laten = geen link.
// licht / hover = lichte achtergrond van het blok (alleen bij AANBOD).
// kleur / tekstkleur = het kleine label (donkerder, zodat het leesbaar blijft).
// ============================================================
// AANBOD = wat er op economievoorvmbo.nl te vinden is. PROJECTEN = de drie blokken bij Werk.
const AANBOD = [
  {
    titel: 'Ruim 60 lessen',
    rol: 'Voor je les',
    tekst: 'Escaperooms, spellen, rekenlessen, theorie en lessen over het nieuws.',
    url: 'https://www.economievoorvmbo.nl/#/lessen',
    knop: 'Bekijk de lessen',
    kleur: '#E4572E', tekstkleur: '#B8401D', licht: '#FDF3F0', hover: '#FBE9E4',
  },
  {
    titel: 'Zoek op eindterm',
    rol: 'Voor je planning',
    tekst: 'Kies een kerndoel (leerjaar 2) of eindterm (leerjaar 3-4) en zie welke lessen erbij passen.',
    url: 'https://www.economievoorvmbo.nl/#/eindtermen',
    knop: 'Zoek een les',
    kleur: '#1F4F9E', tekstkleur: '#1F4F9E', licht: '#EEF2F9', hover: '#E0E7F3',
  },
  {
    titel: 'Rekenwerkbladen',
    rol: 'Rekenen',
    tekst: 'Kies de sommen en print een werkblad met antwoorden. Steeds nieuwe getallen.',
    url: 'https://www.economievoorvmbo.nl/#/werkblad',
    knop: 'Maak een werkblad',
    kleur: '#1F8A4C', tekstkleur: '#17683A', licht: '#EFF7F2', hover: '#E2F0E8',
  },
  {
    titel: 'Examentraining',
    rol: 'Voor leerlingen',
    tekst: 'Een route op maat, oefenvragen met uitleg en alle examenstof.',
    url: 'https://www.economievoorvmbo.nl/leerling',
    knop: 'Naar de leerlingpagina',
    kleur: '#2B2B2F', tekstkleur: '#2B2B2F', licht: '#EEEEEF', hover: '#E1E1E3',
  },
];

const PROJECTEN = [
  {
    titel: 'Lesideeën economie',
    rol: 'economievoorvmbo.nl',
    tekst: 'Escaperooms, lesopeningen over het nieuws, spellen en rekenlessen, met kant-en-klare LessonUp-lessen.',
    url: 'https://www.economievoorvmbo.nl',
    knop: 'Bekijk de lesideeën',
    kleur: '#0F1B3D',      // navy uit de huisstijl van economievoorvmbo.nl (huisstijl.md)
    tekstkleur: '#0F1B3D',
  },
  {
    titel: 'BeleggerUitlegger.nl',
    rol: 'Auteur',
    tekst: 'Artikelen en lesmateriaal die beleggen begrijpelijk maken: hulp in de online jungle van beleggen.',
    url: 'https://www.beleggeruitlegger.nl',
    knop: 'Naar BeleggerUitlegger.nl',
    kleur: '#1AA3BF',      // blauw van BeleggerUitlegger, gelijk aan de LessonUp-map (Fanja, 20-12-2026)
    tekstkleur: '#137A90',
  },
  {
    titel: 'Malmberg',
    rol: 'Auteur',
    tekst: 'Auteur van lesmateriaal bij educatieve uitgeverij Malmberg.',
    url: 'https://www.malmberg.nl/voortgezet-onderwijs/methodes/mens-maatschappij/economie',
    knop: 'Naar de economiemethodes',
    kleur: '#E01737',      // Malmberg-rood (uit het logo)
    tekstkleur: '#B0122B',
  },
];
