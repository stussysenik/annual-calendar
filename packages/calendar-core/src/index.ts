export const MAX_KEEPERS = 3;

export type YearData = {
  year: number;
  notes: Record<string, string>;
  keepers: Record<string, string[]>;
};

export type Week = {
  key: string;
  days: string[];
  label: string;
  inYear: boolean;
};

export type Month = {
  key: string;
  index: number;
  label: string;
  weeks: string[][];
};

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export function dateKey(date: Date): string {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseKey(key: string): Date {
  const [year = 1970, month = 1, day = 1] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function addDays(key: string, days: number): string {
  const date = parseKey(key);
  date.setDate(date.getDate() + days);
  return dateKey(date);
}

export function mondayOf(key: string): string {
  const date = parseKey(key);
  date.setDate(date.getDate() - ((date.getDay() + 6) % 7));
  return dateKey(date);
}

export function weekdayIndex(key: string): number {
  return (parseKey(key).getDay() + 6) % 7;
}

export function isWeekend(key: string): boolean {
  return weekdayIndex(key) >= 5;
}

export function monthLabel(key: string): string {
  return MONTHS[parseKey(key).getMonth()] ?? '';
}

export function dayLabel(key: string): string {
  return `${parseKey(key).getDate()}`;
}

export function buildWeeks(year: number): Week[] {
  const first = mondayOf(dateKey(new Date(year, 0, 1)));
  const last = mondayOf(dateKey(new Date(year, 11, 31)));
  const weeks: Week[] = [];

  for (let key = first; key <= last; key = addDays(key, 7)) {
    const days = Array.from({ length: 7 }, (_, index) => addDays(key, index));
    const label = `${parseKey(key).getDate()} ${monthLabel(key).slice(0, 3)}`;
    weeks.push({ key, days, label, inYear: days.some((day) => day.startsWith(`${year}-`)) });
  }

  return weeks;
}

export function buildMonths(year: number): Month[] {
  return MONTHS.map((label, index) => {
    const first = dateKey(new Date(year, index, 1));
    const start = mondayOf(first);
    const last = dateKey(new Date(year, index + 1, 0));
    const end = addDays(mondayOf(last), 6);
    const weeks: string[][] = [];

    for (let day = start; day <= end; day = addDays(day, 7)) {
      weeks.push(Array.from({ length: 7 }, (_, offset) => addDays(day, offset)));
    }

    return {
      key: `${year}-${`${index + 1}`.padStart(2, '0')}`,
      index: index + 1,
      label,
      weeks,
    };
  });
}

export function createEmptyYear(year: number): YearData {
  return { year, notes: {}, keepers: {} };
}

export function seedYear(year: number): YearData {
  if (year !== 2026) return createEmptyYear(year);
  const weeks = buildWeeks(year);
  const first = weeks[0]?.key ?? '';
  const travel = weeks[47]?.key ?? '';

  return {
    year,
    notes: {
      '2026-01-01': 'New year',
      '2026-11-29': 'Studio',
      '2026-12-24': 'Travel',
    },
    keepers: {
      [first]: ['Rest', 'Family', 'Deep work'],
      [travel]: ['Ship calendar', 'Walk', 'Read'],
    },
  };
}

export function setNote(data: YearData, day: string, value: string): YearData {
  const notes = { ...data.notes };
  if (value) notes[day] = value;
  else delete notes[day];
  return { ...data, notes };
}

export function setKeeper(data: YearData, week: string, index: number, value: string): YearData {
  if (index < 0 || index >= MAX_KEEPERS) return data;
  const keepers = [...(data.keepers[week] ?? [])];
  while (keepers.length <= index) keepers.push('');
  keepers[index] = value;
  return { ...data, keepers: { ...data.keepers, [week]: keepers } };
}

export function countKeepers(data: YearData): number {
  return Object.values(data.keepers).reduce(
    (total, values) => total + values.filter((value) => value.trim()).length,
    0,
  );
}

export function isYearData(value: unknown): value is YearData {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Partial<YearData>;
  if (typeof candidate.year !== 'number' || !Number.isInteger(candidate.year)) return false;
  if (typeof candidate.notes !== 'object' || candidate.notes === null) return false;
  if (typeof candidate.keepers !== 'object' || candidate.keepers === null) return false;

  const notes = candidate.notes as Record<string, unknown>;
  if (!Object.values(notes).every((entry) => typeof entry === 'string')) return false;

  const keepers = candidate.keepers as Record<string, unknown>;
  return Object.values(keepers).every(
    (entry) =>
      Array.isArray(entry) &&
      entry.length <= MAX_KEEPERS &&
      entry.every((value) => typeof value === 'string'),
  );
}
