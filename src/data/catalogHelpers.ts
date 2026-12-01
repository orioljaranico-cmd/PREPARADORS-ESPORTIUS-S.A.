import { getPhotoByKey, type ProductPhotoKey } from './catalogImages';
import type { CategoryId, ProductItem, ShippingInfo, VehicleId } from './catalogTypes';
import { VEHICLE_PROFILES, type VehicleTechProfile } from './catalogVehicleSpecs';

export const SHIP_STD: ShippingInfo = {
  cost: 12,
  freeFrom: 350,
  deliveryTime: '24/48h peninsular',
  carrier: 'SEUR Motorsport Express',
};

export const SHIP_LARGE: ShippingInfo = {
  cost: 28,
  freeFrom: 950,
  deliveryTime: '48/72h transport especial',
  carrier: 'DHL Freight / TNT',
};

export const SHIP_PALLET: ShippingInfo = {
  cost: 55,
  deliveryTime: '3-5 dies hàbils (Palet assegurat)',
  carrier: 'DB Schenker Taller Directe',
};

export const SHIP_HAZMAT: ShippingInfo = {
  cost: 24,
  deliveryTime: '48/72h ADR homologat',
  carrier: 'SEUR ADR Mercaderies Pressuritzades',
};

export interface SpecificProductSpec {
  idSuffix: string;
  skuCode: string;
  tierLabel: string;
  brand: string;
  name: string;
  fiaStandard: string;
  homologationNumber: string;
  validity: string;
  streetLegal: boolean;
  streetLegalLabel: string;
  shortDesc: string;
  fullDesc: string;
  compatibility: string[];
  priceEstimate: number;
  shipping: ShippingInfo;
  photoKey: ProductPhotoKey;
  technicalSpecs: { label: string; value: string }[];
  material: string;
  weight: string;
  inStockParcAssistencia: boolean;
}

const VEHICLE_MAP = new Map<VehicleId, VehicleTechProfile>(
  VEHICLE_PROFILES.map((v) => [v.id, v])
);

export function getVehicleProfile(vehId: VehicleId): VehicleTechProfile {
  const v = VEHICLE_MAP.get(vehId);
  if (!v) throw new Error(`Unknown VehicleId: ${vehId}`);
  return v;
}

export function buildVehicleCategoryPair(
  vehId: VehicleId,
  category: CategoryId,
  categoryLabel: string,
  std: SpecificProductSpec,
  pro: SpecificProductSpec
): ProductItem[] {
  const veh = getVehicleProfile(vehId);
  const pairId = `${vehId}__${category}`;
  const isUniversal = vehId === 'universal';

  return [
    {
      id: `${std.idSuffix}-${vehId}`,
      sku: std.skuCode,
      pairId,
      tier: 'estandar',
      tierLabel: std.tierLabel,
      brand: std.brand,
      name: std.name,
      category,
      categoryLabel,
      fiaStandard: std.fiaStandard,
      homologationNumber: std.homologationNumber,
      validity: std.validity,
      streetLegal: std.streetLegal,
      streetLegalLabel: std.streetLegalLabel,
      shortDesc: std.shortDesc,
      fullDesc: std.fullDesc,
      compatibility: std.compatibility,
      vehicleIds: [vehId],
      isUniversal,
      priceEstimate: std.priceEstimate,
      shipping: std.shipping,
      image: getPhotoByKey(std.photoKey),
      isRealPhoto: true,
      technicalSpecs: std.technicalSpecs,
      material: std.material,
      weight: std.weight,
      disciplines: veh.disciplines,
      inStockParcAssistencia: std.inStockParcAssistencia,
    },
    {
      id: `${pro.idSuffix}-${vehId}`,
      sku: pro.skuCode,
      pairId,
      tier: 'pro',
      tierLabel: pro.tierLabel,
      brand: pro.brand,
      name: pro.name,
      category,
      categoryLabel,
      fiaStandard: pro.fiaStandard,
      homologationNumber: pro.homologationNumber,
      validity: pro.validity,
      streetLegal: pro.streetLegal,
      streetLegalLabel: pro.streetLegalLabel,
      shortDesc: pro.shortDesc,
      fullDesc: pro.fullDesc,
      compatibility: pro.compatibility,
      vehicleIds: [vehId],
      isUniversal,
      priceEstimate: pro.priceEstimate,
      shipping: pro.shipping,
      image: getPhotoByKey(pro.photoKey),
      isRealPhoto: true,
      technicalSpecs: pro.technicalSpecs,
      material: pro.material,
      weight: pro.weight,
      disciplines: veh.disciplines,
      inStockParcAssistencia: pro.inStockParcAssistencia,
    },
  ];
}

export function buildUniversalCategoryPair(
  category: CategoryId,
  categoryLabel: string,
  pairKey: string,
  std: SpecificProductSpec,
  pro: SpecificProductSpec
): ProductItem[] {
  const veh = getVehicleProfile('universal');
  const pairId = `univ__${category}__${pairKey}`;

  return [
    {
      id: `${std.idSuffix}-${pairKey}`,
      sku: std.skuCode,
      pairId,
      tier: 'estandar',
      tierLabel: std.tierLabel,
      brand: std.brand,
      name: std.name,
      category,
      categoryLabel,
      fiaStandard: std.fiaStandard,
      homologationNumber: std.homologationNumber,
      validity: std.validity,
      streetLegal: std.streetLegal,
      streetLegalLabel: std.streetLegalLabel,
      shortDesc: std.shortDesc,
      fullDesc: std.fullDesc,
      compatibility: std.compatibility,
      vehicleIds: ['universal'],
      isUniversal: true,
      priceEstimate: std.priceEstimate,
      shipping: std.shipping,
      image: getPhotoByKey(std.photoKey),
      isRealPhoto: true,
      technicalSpecs: std.technicalSpecs,
      material: std.material,
      weight: std.weight,
      disciplines: veh.disciplines,
      inStockParcAssistencia: std.inStockParcAssistencia,
    },
    {
      id: `${pro.idSuffix}-${pairKey}`,
      sku: pro.skuCode,
      pairId,
      tier: 'pro',
      tierLabel: pro.tierLabel,
      brand: pro.brand,
      name: pro.name,
      category,
      categoryLabel,
      fiaStandard: pro.fiaStandard,
      homologationNumber: pro.homologationNumber,
      validity: pro.validity,
      streetLegal: pro.streetLegal,
      streetLegalLabel: pro.streetLegalLabel,
      shortDesc: pro.shortDesc,
      fullDesc: pro.fullDesc,
      compatibility: pro.compatibility,
      vehicleIds: ['universal'],
      isUniversal: true,
      priceEstimate: pro.priceEstimate,
      shipping: pro.shipping,
      image: getPhotoByKey(pro.photoKey),
      isRealPhoto: true,
      technicalSpecs: pro.technicalSpecs,
      material: pro.material,
      weight: pro.weight,
      disciplines: veh.disciplines,
      inStockParcAssistencia: pro.inStockParcAssistencia,
    },
  ];
}
