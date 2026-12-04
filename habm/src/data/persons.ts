import type { Person } from '../types'
import { personImages } from './personImages.generated'

export function getPersonImages(person: Person): string[] {
  return personImages[person.folder] ?? []
}

export const persons: Person[] = [
  {
    id: 'markus',
    name: 'Markus Hablesreiter',
    role: 'Java CEO an der HTL Wels',
    profileImage: '/HABM.jpg',
    summary:
      'Markus oder Maggus wie ihn seine Freunde nennen, ist wahrscheindlich die modernste Lehrkraft an der HTL Wels. Viel Wert legt er auf die Aktualität seiner Werkzeuge, dies demonstriert er an der Wahl seines Notebooks und der Java Version. Genau deshalb vertritt er auch den legendären Posten des Java CEOs. Mit seiner genössichen Art begeistert er die Schüler der 4. Klasse im Gegenstand Data Science',
    education: [
      {
        title: 'HTL IT-Mechanik',
        institution: 'HTL Wels',
        year: 'Abschluss 2010',
        details:
          'Fundierte Ausbildung in Mechanik, Fertigungstechnik und Konstruktion. Schwerpunkt: Betriebstechnik & Steuerungstechnik.',
      },
      {
        title: 'Studium Mathematik',
        institution: 'Universität (Dipl.-Ing.)',
        year: 'Abschluss 2014',
        details:
          'Mathematische Modellierung, Statistik und numerische Methoden – Basis für präzises Denken im Projektunterricht.',
      },
      {
        title: 'Lehrtätigkeit IT & Mathematik',
        institution: 'HTL Wels',
        year: 'seit 2016',
        details:
          'Unterrichtet IT-Grundlagen, Programmieren, Netzwerktechnik und mathematische Grundlagen für Technikerschüler.',
      },
    ],
    skills: [
      'JavaScript / Webentwicklung',
      'Python & Automatisierung',
      'Mathematik & Statistik',
      'Didaktik & Projektbegleitung',
      'CAD / Konstruktion',
    ],
    highlights: [
      'Teamprojekte mit HTL-Schülern zur digitalen Fertigung',
      'Lehrplanentwicklung im Bereich Informatik',
      'Tutor für Schulwettbewerbe und Hackathons',
    ],
    placeholders: ['Projektdokumentation (Platzhalter)'],
    citations: [
      ['Beim programmiern host so vü Ahnung wie a Kuh beim eislaufen', '- Habelsreitner zu Klaus, 18.11.2024 18:56'],
      ['„Fong ma glei an?“ – „Na wast wir gengan zerst auf a Bier“', '- Nicolas und Habelsreitner, 18.11.2024 12:00'],
      ["Wonn ma bei ana Frau, sogn ma moi, tiaf eini siagt, donn würd i ihr eher a Beförderung gebn."," - Habelsreitner, 16.12.2024"],
      ["Wenn man mit einem teil der diversen redet, konn ma de eh nimma heilen." ,"- Habelsreitner, 16.12.2024"],
      ["I bin jo ned gegen de ehe, OBA denkts do gscheid drüba noch, de konn eich bei da Scheidung gscheid durchnema" ,"- Habelsreitner, 13.01.2025"],
      ["Ois mit mehr ois drei vorn san omas"," - Habelsreitner, 13.01.2025"],
      ["Woast donn mit erm Duschn a?", " - Habelsreitner zu Laurenz. 13.01.2025"],
      ["Is da Laurenz mit seim Gym Chrush unterwegs oda wieso isa ned do?", "- Habelsreitner, 27.01.2025"]

    ],
    folder: '/HABM',
  },
  {
    id: 'ShenZ',
    name: 'ShenZ',
    role: 'NWT Großmeister an der HTL Wels',
    profileImage: '/ShenZ.png',
    summary:
      'ShenZ ist ein erfahrener NWT-Lehrer, der mit seiner ruhigen und geduldigen Art komplexe naturwissenschaftliche und technische Konzepte vermittelt. Er legt großen Wert auf praktische Anwendungen und fördert das kritische Denken seiner Schüler, um sie auf die Herausforderungen der modernen Technik vorzubereiten. Besonderen Wert legt er auf die Sozialen Kompetenzen welche er im SOPK, NWT sowie ITS Unterricht vermittelt.',
    education: [
      {
        title: 'HTL IT-Elek',
        institution: 'HTL Wels',
        year: 'Abschluss 1992',
        details: 'Fundierte Ausbildung in Elektrotechnik, Psychologie',
      },
      {
        title: 'Lehrtätigkeit NWT',
        institution: 'HTL Wels',
        year: 'seit 2002',
        details:
          'Unterrichtet Naturwissenschaft und Technik, mit Fokus auf praktische Anwendungen und kritisches Denken.',
      },
      {
        title: 'Master SOPK & ITS',
        institution: 'HTL Wels',
        year: 'seit 2002',
        details:
          'Fördert soziale Kompetenzen und Teamarbeit durch spezielle Unterrichtseinheiten und Projekte.',
      },
    ],
    skills: [],
    highlights: [
      'Obwohl er schon seit 2002 an der HTL Wels unterrichtet, ist er immer noch der jüngste Lehrer an der Schule.',
    ],
    placeholders: ['Protokoll hier Hochladen', 'Bild 2 (Platzhalter)'],
    citations: [],
    folder: '/ShenZ',
  },
  {
    id: 'laurenz',
    name: 'Lolo',
    role: 'Alias: Ali Mohammed',
    profileImage: '/lolo1.png',
    summary:
      'Lolo ist ein leidenschaftlicher kroatischer Nationalist, der seine Wurzeln stolz vertritt. Als Schüler an der HTL Wels teilt er seine Zeit zwischen intensivem Schlaf in der Schule und aktiven Outdoor-Abenteuern. Wenn er nicht gerade döst, tracktiert er seine Mitschüler mit seinem scharfen Witz und seiner energischen Persönlichkeit. Seine Leidenschaft gilt dem Eisklettern und Felsenklettern, wo er die Herausforderungen der Natur meistert.',
    education: [
      {
        title: 'HTL Wels',
        institution: 'HTL Wels',
        year: 'aktuell',
        details:
          'Besucht die Höhere Technische Lehranstalt Wels, mit Fokus auf technische Fächer und praktische Ausbildung. Die Ausbildung wird voraussichtlich 7 Jahre dauern.',
      },
    ],
    skills: [
      'Kroatisch nationalistische Kultur',
      'Eisklettern & Felsenklettern',
      'Schlafoptimierung (Schule)',
      'Mitschüler-Interaktion',
    ],
    highlights: [
      'Meister im strategischen Schlafen während des Unterrichts',
      'Erfolgreiche Klettertouren in den Alpen',
      'Stolzer Vertreter kroatischer Traditionen',
    ],
    placeholders: [],
    citations: [["Woins Sozialistische Weihnachtskekse?","- Laurenz zu Habelsreitner, 18.11.2024 unknown"],["Kriagn ihre Kinder Geschenke zu Weihnachten","- Laurenz zu Habelsreitner, 18.11.2024 13:16"],
    ["Wonns gscheid pumpn gengan kinnan sie si am nechstn Maturaball a fesche milf klärn"," - Laurenz zu Habelsreitner, 13.01.2025"],
    ["Wonn sie mehr stundn neman kinnans in a boa joa Sugar Daddy werdn"," - Laurenz, 13.01.2025"],

    ],
    folder: '/LOLO',
  },
  {
    id: 'Ayshee',
    name: 'Ayshee Müller',
    role: 'Lolos Affaire',
    profileImage: '/Ayshee_Mueller.png',
    summary:
      'Ayshee ist eine geheimnisvolle und faszinierende Persönlichkeit, die als Lolos Affaire bekannt ist. Sie hat eine enge Beziehung zu Laurenz, dem Schüler an der HTL Wels, und teilt mit ihm eine besondere Verbindung. Ayshee ist für ihre charmante und einnehmende Art bekannt, die sie in sozialen Kreisen beliebt macht. Ihre Interessen und Aktivitäten sind vielfältig, und sie bringt eine einzigartige Dynamik in Laurenzs Leben. Ihr leben verbringt sie ausschließlich zu Hause in der koratischen Botschft wo sie für Lolos wohl sorgt.',
    education: [
      {
        title: 'MaHF (Master of House Frau)',
        institution: 'FH Kabul for Applied IS',
        year: 'Abschluss September 2001',
        details:
          'Fundierte Ausbildung in Mechanik, Fertigungstechnik und Konstruktion. Schwerpunkt: Betriebstechnik & Steuerungstechnik.',
      },
    ],
    skills: [
      'Butzen / Kochen',
      'Python & Automatisierung',
      'Stochastik & Statistik',
      'Didaktik & Gebärung',
      'Kroatischer Charme',
    ],
    highlights: [
      'Wäre Laurenz nicht zeugungsunfähig, hätte Ayshee bereits 10 Kinder mit ihm',
      'Meisterin im Butzen und Kochen für Laurenz',
      'Unschlagbare Fähigkeiten im Stochastischen Denken, besonders in Bezug auf die Wahrscheinlichkeit, dass Laurenz jemals erwachsen wird.',
      'Verteidigerin von Laurenz in sozialen Situationen, insbesondere wenn es um seine Schlafgewohnheiten geht.',
    ],
    placeholders: ['Sichtungen von Ayshee hier hochladen '],
    citations: [],
    folder: '/Ayshee',
  },
  {
    id: 'Erlang',
    name: 'Erlang',
    role: 'Platzhalter',
    profileImage: '',
    summary: 'Platzhalter-Biografie – wird noch ergänzt.',
    education: [
      {
        title: '',
        institution: '',
        year: '',
        details: '',
      },
    ],
    skills: [],
    highlights: [],
    placeholders: [],
    citations: [],
    folder: '/Erlang',
  },
  {
    id: 'Tops',
    name: 'Tops',
    role: '',
    profileImage: '/Tops.jpg',
    summary: '',
    education: [],
    skills: [],
    highlights: [],
    placeholders: [],
    citations: [],
    folder: '/Tops',
  },
]
