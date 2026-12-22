import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { getTotalLeaveMonths, getTotalWellPaidMonths } from './calculations';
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

  it('Germany: 14 paid months of parental leave, none well-paid', () => {
    const de = byIso('DE');
    expect(de.parental.durationMonths.paid).toBe(14);
    expect(de.parental.durationMonths.wellPaid).toBe(0);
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

  it('Hungary: maternity is not counted twice (leave ends at 36 months, well-paid at 24)', () => {
    const hu = byIso('HU');
    expect(hu.maternity.durationMonths.paid + hu.parental.durationMonths.paid).toBeCloseTo(36, 5);
    expect(hu.maternity.durationMonths.wellPaid + hu.parental.durationMonths.wellPaid).toBeCloseTo(24, 5);
  });

  it('Slovakia: parental leave excludes paid maternity (36 - 6.5), well-paid parental stays 6.5', () => {
    const sk = byIso('SK');
    expect(sk.parental.durationMonths.paid).toBe(29.5);
    expect(sk.parental.durationMonths.wellPaid).toBe(6.5);
  });
});
