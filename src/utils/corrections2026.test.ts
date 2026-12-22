import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { getTotalLeaveMonths, getTotalWellPaidMonths } from './calculations';
import type { Country } from '../types';

// Corrections fixed against the 2026 International Review (PDF viewer pages):
// Germany, Table 3 p. 22; Iceland, Tables 1 and 2 p. 13 and 16 ("see PL") and p. 15.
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
});
