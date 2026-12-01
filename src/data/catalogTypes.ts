export type CategoryId =
  | 'backets'
  | 'gabies'
  | 'llantes'
  | 'volants'
  | 'monos'
  | 'sabates'
  | 'cascs'
  | 'escapes'
  | 'suspensio'
  | 'frens'
  | 'extincio'
  | 'electronica';

export type VehicleId =
  | 'peugeot-106'
  | 'audi-quattro'
  | 'peugeot-205-t16'
  | 'subaru-impreza'
  | 'ford-escort'
  | 'skoda-fabia-rs'
  | 'peugeot-208'
  | 'hyundai-i20'
  | 'lancia-delta'
  | 'mitsubishi-evo'
  | 'toyota-yaris'
  | 'renault-clio'
  | 'universal';

export type ProductTier = 'estandar' | 'pro';

export interface ShippingInfo {
  cost: number;
  freeFrom?: number;
  deliveryTime: string;
  carrier: string;
}

export interface ProductItem {
  id: string;
  sku: string;
  pairId: string;
  tier: ProductTier;
  tierLabel: string;
  brand: string;
  name: string;
  category: CategoryId;
  categoryLabel: string;
  fiaStandard: string;
  homologationNumber: string;
  validity: string;
  streetLegal: boolean;
  streetLegalLabel: string;
  shortDesc: string;
  fullDesc: string;
  compatibility: string[];
  vehicleIds: VehicleId[];
  isUniversal?: boolean;
  priceEstimate: number;
  shipping: ShippingInfo;
  image: string;
  isRealPhoto: boolean;
  technicalSpecs: {
    label: string;
    value: string;
  }[];
  material: string;
  weight: string;
  disciplines: string[];
  inStockParcAssistencia: boolean;
}

export const UNIVERSAL_CATEGORY_IDS: CategoryId[] = ['monos', 'sabates', 'cascs', 'extincio'];

export const CATALOG_CATEGORIES: { id: CategoryId; label: string; shortDesc: string }[] = [
  { id: 'backets', label: 'Baquets & Seients', shortDesc: 'Seients monocasc FIA i guies específiques' },
  { id: 'gabies', label: 'Gàbies Antivolc', shortDesc: 'Arcs 25CrMo4 i Fe45 soldats o cargolats' },
  { id: 'llantes', label: 'Llantes de Ral·li', shortDesc: 'Asfalt, terra i neu amb PCD específic' },
  { id: 'volants', label: 'Volants & Pinyes', shortDesc: 'Alcantara, pell girada i desconnexió ràpida' },
  { id: 'monos', label: 'Monos & Nomex', shortDesc: 'Granotes multicapa i roba interior ignífuga' },
  { id: 'sabates', label: 'Sabates & Guants', shortDesc: 'Calçat ignífug i guants de màxim tacte' },
  { id: 'cascs', label: 'Cascs & FHR/HANS', shortDesc: 'Cascs amb intercomunicador i protecció cervical' },
  { id: 'escapes', label: 'Escapes & Col·lectors', shortDesc: 'Línies Inox/Inconel, catalitzadors HJS FIA' },
  { id: 'suspensio', label: 'Suspensions & Amortidors', shortDesc: 'Coilovers 1, 2 i 3 vies asfalt i grava' },
  { id: 'frens', label: 'Frens & Pastilles', shortDesc: 'Pinces monobloc, discos flotants i frens hidràulics' },
  { id: 'extincio', label: 'Extinció & Seguretat', shortDesc: 'Novec 1230, tallacorrents, policarbonat i cintes' },
  { id: 'electronica', label: 'Electrònica, ECU & Intercom', shortDesc: 'ECUs programables, displays, tripmasters i ràdio' },
];

export const RALLY_VEHICLES: { id: VehicleId; name: string; era: string }[] = [
  { id: 'peugeot-106', name: 'Peugeot 106 (S16 / Rallye)', era: 'Gr.A / N2' },
  { id: 'audi-quattro', name: 'Audi Quattro (Ur / S1 E2)', era: 'Gr.4 / Gr.B' },
  { id: 'peugeot-205-t16', name: 'Peugeot 205 (Turbo 16 / GTI)', era: 'Gr.B / Gr.A' },
  { id: 'subaru-impreza', name: 'Subaru Impreza (GC8 / STI)', era: 'Gr.A / WRC / N4' },
  { id: 'ford-escort', name: 'Ford Escort (Mk2 / Cosworth)', era: 'Gr.4 / Gr.A' },
  { id: 'skoda-fabia-rs', name: 'Škoda Fabia (R5 / RS Rally2)', era: 'Rally2 Actual' },
  { id: 'peugeot-208', name: 'Peugeot 208 (R2 / Rally4)', era: 'Rally4 / R2' },
  { id: 'hyundai-i20', name: 'Hyundai i20 N (Rally2 / WRC)', era: 'Rally2 / WRC' },
  { id: 'lancia-delta', name: 'Lancia Delta Integrale / 037', era: 'Gr.A / Gr.B' },
  { id: 'mitsubishi-evo', name: 'Mitsubishi Lancer Evo (VI-X)', era: 'Gr.N / R4' },
  { id: 'toyota-yaris', name: 'Toyota GR Yaris (Rally2 / Cup)', era: 'Rally2 / N4' },
  { id: 'renault-clio', name: 'Renault Clio (Williams / Rally4-5)', era: 'Gr.A / Rally5' },
  { id: 'universal', name: 'Universal FIA (No depèn del cotxe)', era: 'Pilot & Seguretat' },
];
