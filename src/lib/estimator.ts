export type CityTier = 'delhi_ncr' | 'metro' | 'tier2';
export type PackageTier = 'standard' | 'premium' | 'luxury';
export type AddonKey = 'modularKitchen' | 'solar' | 'rainwater' | 'interiorDesign';

export interface EstimateInput {
  city: CityTier;
  areaPerFloor: number;
  floors: number;
  packageTier: PackageTier;
  addons: AddonKey[];
}

export interface MilestoneShare {
  id: string;
  labelEn: string;
  labelHi: string;
  percent: number;
  amount: number;
}

export interface EstimateResult {
  totalBuiltUpArea: number;
  baseRatePerSqFt: number;
  cityMultiplier: number;
  effectiveRatePerSqFt: number;
  baseConstructionCost: number;
  structureCost: number;
  finishingCost: number;
  mepCost: number;
  addonsCost: number;
  contingencyCost: number;
  totalCost: number;
  milestones: MilestoneShare[];
}

export const CITY_MULTIPLIERS: Record<CityTier, number> = {
  delhi_ncr: 1.08,
  metro: 1.0,
  tier2: 0.9,
};

export const PACKAGE_BASE_RATES: Record<PackageTier, number> = {
  standard: 1650,
  premium: 2150,
  luxury: 2850,
};

export const ADDON_COSTS: Record<AddonKey, number> = {
  modularKitchen: 240000,
  solar: 295000,
  rainwater: 65000,
  interiorDesign: 180000,
};

const MILESTONE_SCHEDULE = [
  { id: 'design', labelEn: 'Design & Site Mobilization', labelHi: 'डिज़ाइन और साइट तैयारी', percent: 10 },
  { id: 'foundation', labelEn: 'Foundation & Plinth', labelHi: 'नींव और प्लिंथ', percent: 20 },
  { id: 'structure', labelEn: 'RCC Structure & Brickwork', labelHi: 'RCC स्ट्रक्चर और चिनाई', percent: 30 },
  { id: 'mep', labelEn: 'Plumbing, Electrical & Plaster', labelHi: 'प्लंबिंग, इलेक्ट्रिकल और प्लास्टर', percent: 20 },
  { id: 'finishing', labelEn: 'Finishing & Handover', labelHi: 'फिनिशिंग और हैंडओवर', percent: 20 },
] as const;

export function clampArea(area: number): number {
  if (!Number.isFinite(area)) return 1200;
  return Math.min(5000, Math.max(400, Math.round(area)));
}

export function clampFloors(floors: number): number {
  if (!Number.isFinite(floors)) return 2;
  return Math.min(4, Math.max(1, Math.round(floors)));
}

export function calculateEstimate(input: EstimateInput): EstimateResult {
  const areaPerFloor = clampArea(input.areaPerFloor);
  const floors = clampFloors(input.floors);
  const totalBuiltUpArea = areaPerFloor * floors;

  const baseRatePerSqFt = PACKAGE_BASE_RATES[input.packageTier];
  const cityMultiplier = CITY_MULTIPLIERS[input.city];
  const baseConstructionCost = Math.round(totalBuiltUpArea * baseRatePerSqFt * cityMultiplier);

  // Split: 45% structure, 35% finishing, 20% MEP & waterproofing
  const structureCost = Math.round(baseConstructionCost * 0.45);
  const mepCost = Math.round(baseConstructionCost * 0.2);
  const finishingCost = baseConstructionCost - structureCost - mepCost;

  const uniqueAddons = Array.from(new Set(input.addons));
  const addonsCost = uniqueAddons.reduce((sum, key) => sum + ADDON_COSTS[key], 0);

  const subtotal = baseConstructionCost + addonsCost;
  const contingencyCost = Math.round(subtotal * 0.05);
  const totalCost = subtotal + contingencyCost;

  // Ensure milestone amounts sum cleanly to totalCost
  let allocated = 0;
  const milestones: MilestoneShare[] = MILESTONE_SCHEDULE.map((m, idx) => {
    const isLast = idx === MILESTONE_SCHEDULE.length - 1;
    const amount = isLast ? totalCost - allocated : Math.round((totalCost * m.percent) / 100);
    allocated += amount;
    return {
      id: m.id,
      labelEn: m.labelEn,
      labelHi: m.labelHi,
      percent: m.percent,
      amount,
    };
  });

  const effectiveRatePerSqFt = Math.round(totalCost / totalBuiltUpArea);

  return {
    totalBuiltUpArea,
    baseRatePerSqFt,
    cityMultiplier,
    effectiveRatePerSqFt,
    baseConstructionCost,
    structureCost,
    finishingCost,
    mepCost,
    addonsCost,
    contingencyCost,
    totalCost,
    milestones,
  };
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function formatNumberIN(value: number): string {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(Math.round(value));
}

export function formatCompactINR(amount: number, locale: 'en' | 'hi' = 'en'): string {
  if (amount >= 10000000) {
    const cr = (amount / 10000000).toFixed(2);
    return locale === 'hi' ? `₹${cr} करोड़` : `₹${cr} Cr`;
  }
  if (amount >= 100000) {
    const lakh = (amount / 100000).toFixed(2);
    return locale === 'hi' ? `₹${lakh} लाख` : `₹${lakh} L`;
  }
  return formatINR(amount);
}
