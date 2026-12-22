import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { getTotalLeaveMonths, getTotalWellPaidMonths, formatLeaveDuration } from './calculations';
import type { Country } from '../types';

// Corrections fixed against the 2026 International Review (PDF viewer pages):
// Germany, Table 3 p. 22; Iceland, Tables 1 and 2 p. 13 and 16 ("see PL") and p. 15;
// Denmark, Tables 1-3 p. 12, 16, 22 and Table 4 p. 27; Hungary and Slovakia, Table 3 p. 23-24
// (arrow: parental leave reduced by paid maternity leave, key p. 25) and Table 4 p. 27-28.
const root = resolve(__dirname, '../../');
const copies = ['data/countries-2026.json', 'public/data/countries-2026.json'];

describe.each(copies)('2026 corrections held in %s', (file) => {
  const countries: Country[] = JSON.parse(readFileSync(resolve(root, file), 'utf8')).countries;
  const byIso = (iso: string) => countries.find((c) => c.iso2 === iso)!;

  it('Germany: 72 months per couple, 14 paid, none well-paid (Table 3, arrow)', () => {
    const de = byIso('DE');
    expect(de.parental.durationMonths).toEqual({ total: 72, paid: 14, wellPaid: 0 });
    expect(de.parental.reducedByMaternity).toEqual(['total', 'paid']);
    expect(getTotalLeaveMonths(de)).toBe(14);
  });

  it('Iceland: 12 months in total, maternity and paternity not counted again', () => {
    const is = byIso('IS');
    expect(is.maternity.exists).toBe(false);
    expect(is.paternity.exists).toBe(false);
    expect(is.parental.durationMonths.total).toBe(12);
    expect(getTotalLeaveMonths(is)).toBe(12);
    expect(getTotalWellPaidMonths(is)).toBe(12);
  });

  it('Denmark: all leave is well-paid (ceiling only), as in Tables 1 to 3', () => {
    const dk = byIso('DK');
    expect(dk.maternity.durationMonths.wellPaid).toBe(dk.maternity.durationMonths.paid);
    expect(dk.paternity.durationMonths.wellPaid).toBe(0.47);
    expect(dk.parental.durationMonths.wellPaid).toBe(6.5);
  });

  it('Hungary and Slovakia: report values as printed, maternity not counted twice in totals', () => {
    const hu = byIso('HU');
    const sk = byIso('SK');
    expect(hu.parental.durationMonths).toEqual({ total: 36, paid: 36, wellPaid: 24 });
    expect(sk.parental.durationMonths).toEqual({ total: 36, paid: 36, wellPaid: 6.5 });
    expect(getTotalLeaveMonths(hu)).toBeCloseTo(36 + hu.paternity.durationMonths.paid, 5);
    expect(getTotalWellPaidMonths(hu)).toBeCloseTo(24 + hu.paternity.durationMonths.wellPaid, 5);
    expect(getTotalLeaveMonths(sk)).toBeCloseTo(36 + sk.paternity.durationMonths.paid, 5);
  });

  it('Parental leave per couple, as printed in Table 3', () => {
    const expected: Record<string, [number, number, number]> = {
      AU: [24, 5.6, 0], AT: [24, 14.2, 14.2], BE: [8, 8, 0], BG: [24, 24, 0], HR: [8, 8, 8], CY: [8.4, 1.9, 1.9],
      CZ: [36, 6.5, 6.5], DK: [6.5, 6.5, 6.5], EE: [36, 15.8, 15.8], FI: [12.4, 12.4, 12.4], FR: [36, 12, 0],
      DE: [72, 14, 0], GR: [8, 4, 0], HU: [36, 36, 24], IS: [12, 12, 12], IE: [16, 4.2, 0], IT: [10, 9, 2],
      JP: [12, 12, 12], KR: [24, 24, 24], LV: [36, 13, 0], LT: [36, 24, 18], LU: [12, 12, 12], MT: [12, 4, 0],
      NL: [12.1, 4.2, 4.2], NZ: [12, 6, 0], NO: [13.5, 13.5, 13.5], PL: [9.5, 9.5, 9.5], PT: [12, 12, 5],
      RO: [24, 24, 24], RU: [36, 18, 0], SK: [36, 36, 6.5], SI: [10.7, 10.7, 10.7], ZA: [0.3, 0.3, 0.3],
      SE: [18, 16, 13], UY: [6, 3, 2.7],
    };
    for (const [iso, [total, paid, wellPaid]] of Object.entries(expected)) {
      expect(byIso(iso).parental.durationMonths, iso).toEqual({ total, paid, wellPaid });
    }
  });

  it('Ranges of Table 3 keep both bounds; the lower bound is used in totals', () => {
    const ranges: Record<string, [number, number]> = { AT: [14.2, 35.4], DE: [14, 28], LV: [13, 19], CZ: [6.5, 36] };
    for (const [iso, range] of Object.entries(ranges)) {
      const c = byIso(iso);
      expect(c.parental.durationRanges?.paid, iso).toEqual(range);
      expect(c.parental.durationMonths.paid, iso).toBe(range[0]);
    }
    expect(formatLeaveDuration(byIso('AT').parental, 'paid', 'fr')).toBe('14.2 à 35.4 mois');
    expect(formatLeaveDuration(byIso('DE').parental, 'paid', 'en')).toBe('14 to 28 months');
  });

  it('United States: no parental leave in Table 3, FMLA kept as a note', () => {
    const us = byIso('US');
    expect(us.parental.exists).toBe(false);
    expect(us.parental.durationMonths).toEqual({ total: 0, paid: 0, wellPaid: 0 });
    expect(us.parental.notes).toContain('FMLA');
  });
});
