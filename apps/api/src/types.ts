export const MAX_KEEPERS = 3;

export type YearData = {
  year: number;
  notes: Record<string, string>;
  keepers: Record<string, string[]>;
};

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
      entry.every((item) => typeof item === 'string'),
  );
}
