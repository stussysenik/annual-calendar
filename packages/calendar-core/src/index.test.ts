import { describe, expect, it } from 'vitest';

import {
  buildMonths,
  buildWeeks,
  countKeepers,
  createEmptyYear,
  isWeekend,
  isYearData,
  MAX_KEEPERS,
  seedYear,
  setKeeper,
} from './index';

describe('calendar core', () => {
  it('builds 53 Monday-start weeks for 2026', () => {
    const weeks = buildWeeks(2026);
    expect(weeks).toHaveLength(53);
    expect(weeks[0]?.key).toBe('2025-12-29');
    expect(weeks[52]?.key).toBe('2026-12-28');
    expect(weeks.every((week) => week.days.length === 7)).toBe(true);
  });

  it('marks Saturday and Sunday as weekend', () => {
    expect(isWeekend('2026-11-28')).toBe(true);
    expect(isWeekend('2026-11-29')).toBe(true);
    expect(isWeekend('2026-11-27')).toBe(false);
  });

  it('builds 12 months with 5 or 6 rows', () => {
    const months = buildMonths(2026);
    expect(months).toHaveLength(12);
    expect(months.every((month) => month.weeks.length === 5 || month.weeks.length === 6)).toBe(
      true,
    );
  });

  it('caps keepers at three filled slots', () => {
    let data = createEmptyYear(2026);
    for (let index = 0; index < MAX_KEEPERS + 1; index += 1) {
      data = setKeeper(data, '2026-01-05', index, `Keeper ${index}`);
    }
    expect(data.keepers['2026-01-05']).toHaveLength(MAX_KEEPERS);
    expect(countKeepers(data)).toBe(MAX_KEEPERS);
  });

  it('validates year payloads at the boundary', () => {
    expect(isYearData(seedYear(2026))).toBe(true);
    expect(isYearData({ year: 2026, notes: {}, keepers: { a: ['1', '2', '3', '4'] } })).toBe(false);
    expect(isYearData({ year: '2026', notes: {}, keepers: {} })).toBe(false);
  });
});
