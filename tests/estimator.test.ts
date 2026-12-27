import { describe, expect, it } from 'vitest';
import {
  ADDON_COSTS,
  calculateEstimate,
  clampArea,
  clampFloors,
  formatCompactINR,
  formatINR,
} from '@/lib/estimator';

describe('cost estimator', () => {
  it('clamps area and floors within valid residential bounds', () => {
    expect(clampArea(100)).toBe(400);
    expect(clampArea(9000)).toBe(5000);
    expect(clampArea(Number.NaN)).toBe(1200);
    expect(clampFloors(0)).toBe(1);
    expect(clampFloors(8)).toBe(4);
  });

  it('computes built-up area, breakdown, contingency, and exact milestone sums', () => {
    const result = calculateEstimate({
      city: 'delhi_ncr',
      areaPerFloor: 1200,
      floors: 2,
      packageTier: 'premium',
      addons: ['modularKitchen', 'solar'],
    });

    expect(result.totalBuiltUpArea).toBe(2400);
    expect(result.structureCost + result.finishingCost + result.mepCost).toBe(
      result.baseConstructionCost
    );
    expect(result.addonsCost).toBe(ADDON_COSTS.modularKitchen + ADDON_COSTS.solar);
    expect(result.totalCost).toBe(
      result.baseConstructionCost + result.addonsCost + result.contingencyCost
    );

    const milestoneSum = result.milestones.reduce((sum, m) => sum + m.amount, 0);
    const percentSum = result.milestones.reduce((sum, m) => sum + m.percent, 0);
    expect(milestoneSum).toBe(result.totalCost);
    expect(percentSum).toBe(100);
  });

  it('deduplicates repeated add-on keys', () => {
    const once = calculateEstimate({
      city: 'metro',
      areaPerFloor: 1000,
      floors: 1,
      packageTier: 'standard',
      addons: ['rainwater'],
    });
    const twice = calculateEstimate({
      city: 'metro',
      areaPerFloor: 1000,
      floors: 1,
      packageTier: 'standard',
      addons: ['rainwater', 'rainwater'],
    });
    expect(twice.totalCost).toBe(once.totalCost);
  });

  it('ranks Delhi NCR > Metro > Tier-2 for identical build inputs', () => {
    const common = { areaPerFloor: 1000, floors: 2, packageTier: 'standard' as const, addons: [] };
    const delhi = calculateEstimate({ ...common, city: 'delhi_ncr' });
    const metro = calculateEstimate({ ...common, city: 'metro' });
    const tier2 = calculateEstimate({ ...common, city: 'tier2' });
    expect(delhi.totalCost).toBeGreaterThan(metro.totalCost);
    expect(metro.totalCost).toBeGreaterThan(tier2.totalCost);
  });

  it('formats INR with Indian grouping and compact units', () => {
    expect(formatINR(1250000)).toContain('12,50,000');
    expect(formatCompactINR(2500000, 'en')).toBe('₹25.00 L');
    expect(formatCompactINR(12500000, 'en')).toBe('₹1.25 Cr');
    expect(formatCompactINR(12500000, 'hi')).toBe('₹1.25 करोड़');
  });
});
