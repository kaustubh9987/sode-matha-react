/**
 * Parampara (Lineage) data – Sode Matha.
 * Order must be preserved as per tradition.
 */

export type ParamparaEntry = {
  id: string;
  name: string;
  years?: string;
};

function entry(name: string, years?: string): ParamparaEntry {
  return { id: name.replace(/\s+/g, '-'), name, years };
}

export const PARAMPARA_LIST: ParamparaEntry[] = [
  entry('Sri Vishnutirtha'),
  entry('Sri Vyaasatirtha'),
  entry('Sri Vedyatirtha'),
  entry('Sri Vedagarbhatirtha'),
  entry('Sri Vareshatirtha'),
  entry('Sri Vamanatirtha'),
  entry('Sri Vasudevatirtha'),
  entry('Sri Vedavyasatirtha'),
  entry('Sri Varahatirtha'),
  entry('Sri Vedatmatirtha'),
  entry('Sri Vishwavandyatirtha – I'),
  entry('Sri Ratnagarbhatirtha'),
  entry('Sri Vedangatirtha'),
  entry('Sri Vidyapatitirtha'),
  entry('Sri Vishwavandyatirtha – II'),
  entry('Sri Vishwatirtha'),
  entry('Sri Vitthalatirtha'),
  entry('Sri Varadarajatirtha – I'),
  entry('Sri Vagishatirtha'),
  entry('Sri Vadirajatirtharu'),
  entry('Sri Vedavedyatirtha', '1530–1616'),
  entry('Sri Vidyanidhitirtha'),
  entry('Sri Vedanidhitirtha'),
  entry('Sri Varadarajatirtha – II'),
  entry('Sri Vishwadhirajatirtha'),
  entry('Sri Vadivandyatirtha'),
  entry('Sri Vishwavandyatirtha – III'),
  entry('Sri Vibudhavaryatirtha'),
  entry('Sri Vishwanidhitirtha'),
  entry('Sri Vishwadhishwaratirtha'),
  entry('Sri Vishweshatirtha'),
  entry('Sri Vishwapriyatirtha', '1774–1865'),
  entry('Sri Vishwadhishatirtha'),
  entry('Sri Vishwendratirtha'),
  entry('Sri Vishwottamatirtha', '1934–2007'),
  entry('Sri Vishwavallabhatirtha', 'Present Pontiff'),
];
