// Single source of truth for this wedding's details.
// Every component (and the /admin link generator) reads from here.
// Each piece of text has an English (en) and a Sinhala (si) version.

export const WEDDING = {
  groom: {
    name: 'Tharindu',
    nameSi: 'තරිඳු',
    father: { en: 'Mr. Sagara Kankanamge Sugathapala', si: 'සාගර කංකානම්ගේ සුගතපාල මහතා' },
    mother: { en: 'Mrs. Munamalpe Gamage Shanthi', si: 'මූණමල්පේ ගමගේ ශාන්ති මහත්මිය' },
  },
  bride: {
    name: 'Hashini',
    nameSi: 'හෂිනි',
    father: { en: 'Mr. Samarawickrama Gamachchige Piyasena', si: 'සමරවික්‍රම ගමාච්චිගේ පියසේන මහතා' },
    mother: { en: 'Mrs. Oruwalage Damayanthi Perera', si: 'ඔරුවලගේ දමයන්ති පෙරේරා මහත්මිය' },
  },

  // Friday, 15 January 2027. The countdown runs to the Poruwa ceremony (9:20 AM Sri Lanka time).
  date: new Date('2027-01-15T09:20:00+05:30'),
  dateLong: { en: 'Friday, 15th of January 2027', si: '2027 ජනවාරි 15 වන සිකුරාදා' },
  dateShort: '15/01/2027',
  dateDots: '15 . 01 . 2027',

  poruwaTime: { en: '9.20 AM', si: 'පෙ.ව. 9.20' },
  receptionTime: { en: '9 AM – 4 PM', si: 'පෙ.ව. 9.00 – ප.ව. 4.00' },

  venue: {
    // The hotel name already includes the city, so don't append `city` after it.
    // Sinhala leaves out "by Wyndham" (client's request).
    hotel: { en: 'Ramada by Wyndham Colombo', si: 'කොළඹ රමාඩා හෝටලය' },
    city: { en: 'Colombo', si: 'කොළඹ' },
    /** "at the Ramada Hotel premises, Colombo" as used inside a Sinhala sentence */
    atSi: 'කොළඹ රමාඩා හෝටල් පරිශ්‍රයේදී',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent('Ramada by Wyndham Colombo, 30 Sir Mohamed Macan Markar Mawatha, Colombo 03'),
  },
} as const;

/** "Hashini & Tharindu" (bride first) */
export const COUPLE_NAMES = `${WEDDING.bride.name} & ${WEDDING.groom.name}`;

/** "හෂිනි & තරිඳු" (bride first) */
export const COUPLE_NAMES_SI = `${WEDDING.bride.nameSi} & ${WEDDING.groom.nameSi}`;
