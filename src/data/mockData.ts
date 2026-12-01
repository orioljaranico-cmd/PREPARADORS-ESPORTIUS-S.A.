import { CATALOG_PART_1 } from './catalogPart1';
import { CATALOG_PART_2 } from './catalogPart2';
import { CATALOG_PART_3 } from './catalogPart3';

export type { CategoryId, VehicleId, ShippingInfo, ProductItem } from './catalogTypes';
export { CATALOG_CATEGORIES, RALLY_VEHICLES, UNIVERSAL_CATEGORY_IDS } from './catalogTypes';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  date: string;
  readTime: string;
  category: string;
  author: {
    name: string;
    role: string;
  };
  summary: string;
  content: string[];
  fiaDocRef?: string;
}

export const ALL_PRODUCTS = [
  ...CATALOG_PART_1,
  ...CATALOG_PART_2,
  ...CATALOG_PART_3,
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'normativa-fia-8855-2021',
    title: 'Actualització FIA 8855-2021: Requisits i caducitat dels baquets en competició de ral·li',
    slug: 'actualitzacio-fia-8855-2021-baquets',
    date: '14 d’octubre de 2026',
    readTime: '5 min de lectura',
    category: 'Reglamentació FIA',
    author: {
      name: 'Marc Rovira',
      role: 'Enginyer Cap d’Homologacions FIA'
    },
    summary: 'Analitzem el canvi normatiu que introdueix la validesa de 10 anys en seients homologats 8855-2021 i els assajos de xoc dinàmic a 42G.',
    content: [
      "La Federació Internacional de l'Automòbil (FIA) va introduir l'estàndard 8855-2021 per elevar dràsticament la integritat estructural dels baquets en cas d'impacte lateral i bolcada severa a ral·lis.",
      "A diferència de l'anterior norma 8855-1999 (amb 5 anys de vigència), la nova homologació estén la vida útil fins a 10 anys naturals, sempre que no hagi sofert un accident amb deformació visible o fractura.",
      "Punts clau a tenir en compte en les verificacions tècniques:",
      "1. Els suports del seient han de ser obligatòriament els testats pel fabricant juntament amb el model de baquet.",
      "2. No s'admeten adaptadors ni forats addicionals a les bases.",
      "3. L'ús de proteccions de cap (ales HANS / cervicals) és mandatori en tots els vehicles de categories Rally2, Rally3 i Rally4.",
      "A PreparadorsEsportius S.A. oferim el servei oficial de revisió de xassís i control dimensional per garantir que el vostre habitacle compleix al 100% abans de cada ral·li."
    ],
    fiaDocRef: 'FIA Technical Bulletin No. 2026-08 / Safety Appendix J'
  },
  {
    id: 'passaport-tecnic-rally4',
    title: 'Com tramitar el Passaport Tècnic FIA d’un vehicle Rally4 pas a pas',
    slug: 'guia-passaport-tecnic-fia-rally4',
    date: '28 de setembre de 2026',
    readTime: '7 min de lectura',
    category: 'Preparació de Competició',
    author: {
      name: 'Carles Fontanals',
      role: 'Responsable Tècnic de Taller & Geometria'
    },
    summary: 'Tot el procediment des del disseny de l’arc segons Annex J fins a les verificacions de pes mínim, brida d’admissió i precintat de components.',
    content: [
      "El passaport tècnic és el document oficial d'identitat esportiva del vostre vehicle de competició. Sense ell, cap comissari tècnic permetrà la presa de sortida.",
      "A l'hora de construir o transformar una carrosseria, els passos fonamentals són:",
      "1. Disseny i conformat de l'arc de seguretat segons l'Art. 253 de l'Annex J FIA.",
      "2. Emissió de la fitxa de soldador homologat i comprovació per ultrasons o radiografia de les unions estructurals.",
      "3. Verificació del pes en buit segons la fitxa d'homologació de la marca (mínim reglamentari de la categoria Rally4: 1.080 kg amb la tripulació).",
      "4. Instal·lació dels dispositius d'extinció i tallacorrents amb accés exterior degudament senyalitzat amb els adhesius reglamentaris FIA (lletra E vermella sobre cercle blanc i llamp negre sobre fons blau).",
      "El nostre departament d'enginyeria s'encarrega de tot el tràmit amb la federació catalana i estatal perquè el cotxe arribi verificat i a punt per competir."
    ],
    fiaDocRef: 'Guia Homologacions FCA / RFEDA 2026'
  },
  {
    id: 'manteniment-extincio-novec',
    title: 'Protocol de manteniment i verificació periòdica dels sistemes d’extinció Novec 1230',
    slug: 'protocol-manteniment-extincio-novec',
    date: '10 de setembre de 2026',
    readTime: '4 min de lectura',
    category: 'Seguretat en Cursa',
    author: {
      name: 'Laura Soler',
      role: 'Tècnica Especialista en Sistemes de Seguretat Activa'
    },
    summary: 'Per què el gas Novec ha desplaçat l’escuma tradicional i com evitar penalitzacions en verificacions administratives per caducitat de càrrega.',
    content: [
      "Els sistemes d'extinció automàtica amb gas net Novec 1230 (FIA 8865-2015) han esdevingut el referent a totes les categories FIA.",
      "Els seus principals avantatges són l'extinció en menys de 3 segons per refredament tèrmic, zero residus que facin malbé l'electrònica o el motor, i un pes d'ampolla molt més contingut.",
      "Punts crítics que revisem a les nostres instal·lacions:",
      "- Comprovació de pressió del manòmetre compensat per temperatura.",
      "- Estat de la bateria de la centraleta de disparament elèctric (revisió del led de continuïtat del cablejat).",
      "- Inspecció dels difusors orientats als col·lectors d'escapament i al pedalier de l'habitacle.",
      "- Segellat i etiqueta d'homologació amb codi de verificació QR per als comissaris tècnics."
    ],
    fiaDocRef: 'FIA Standard 8865-2015 Regulations Bulletin'
  }
];

export const COMPANY_STATS = [
  { value: '+22', label: 'Anys de Trajectòria', detail: 'Fundada el 2004 al costat del Circuit de Barcelona-Catalunya' },
  { value: '100%', label: 'Certificació FIA', detail: 'Tots els components compten amb fitxa i segell homologat vigent' },
  { value: '+540', label: 'Vehicles Preparats', detail: 'Des de copes de promoció fins a WRC2 i Campionats d’Espanya' },
  { value: '24/48h', label: 'Assistència a Trams', detail: 'Unitat mòbil de recanvis oficials al parc d’assistència' }
];

export const COMPANY_VALUES = [
  {
    title: 'Rigor Reglamentari Absolut',
    desc: 'Coneixem al detall cada línia de l’Annex J de la FIA i els butlletins tècnics més recents. Zero sorpreses a les verificacions de cursa.',
    iconName: 'ShieldCheck'
  },
  {
    title: 'Enginyeria de Competició',
    desc: 'Banc de potència 4x4 de 1.200 CV, calibratge làser de xassís i desenvolupament d’estructures soldades per TIG d’alta precisió.',
    iconName: 'Gauge'
  },
  {
    title: 'Servei Directe al Parc d’Assistència',
    desc: 'Camions taller propis presents als principals ral·lis d’asfalt i terra del país amb recanvi homologat immediat.',
    iconName: 'Wrench'
  },
  {
    title: 'Assessorament a Mida',
    desc: 'Ajudem tant a pilots privats com a grans escuderies a optimitzar el pressupost complint les màximes exigències de seguretat.',
    iconName: 'Award'
  }
];
