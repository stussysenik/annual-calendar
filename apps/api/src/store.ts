import { mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import type { YearData } from '@annual-calendar/core';

const memory = new Map<number, YearData>();
const useFile = !process.env.VERCEL;
const dataDir = fileURLToPath(new URL('../data/', import.meta.url));

function fileFor(year: number): string {
  return join(dataDir, `${year}.json`);
}

export function storageMode(): 'file' | 'memory' {
  return useFile ? 'file' : 'memory';
}

export function readYear(year: number): YearData | null {
  if (!useFile) return memory.get(year) ?? null;
  try {
    return JSON.parse(readFileSync(fileFor(year), 'utf8')) as YearData;
  } catch {
    return null;
  }
}

export function writeYear(data: YearData): void {
  memory.set(data.year, data);
  if (!useFile) return;
  mkdirSync(dataDir, { recursive: true });
  writeFileSync(fileFor(data.year), `${JSON.stringify(data, null, 2)}\n`);
}

export function deleteYear(year: number): void {
  memory.delete(year);
  if (!useFile) return;
  try {
    unlinkSync(fileFor(year));
  } catch {
    return;
  }
}
