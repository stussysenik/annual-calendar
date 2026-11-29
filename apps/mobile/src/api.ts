import type { YearData } from '@annual-calendar/core';
import { Platform } from 'react-native';

const base =
  Platform.OS === 'web' ? '' : (process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8787');

export type SyncResult = { ok: true; persisted: boolean } | { ok: false; message: string };

export async function pushYear(data: YearData): Promise<SyncResult> {
  try {
    const response = await fetch(`${base}/api/years/${data.year}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) return { ok: false, message: `Api returned ${response.status}` };
    const body = (await response.json()) as { persisted?: boolean };
    return { ok: true, persisted: body.persisted === true };
  } catch (error) {
    return { ok: false, message: error instanceof Error ? error.message : 'Api unavailable' };
  }
}

export async function pullYear(year: number): Promise<YearData | null> {
  try {
    const response = await fetch(`${base}/api/years/${year}`);
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`Api returned ${response.status}`);
    return (await response.json()) as YearData;
  } catch {
    return null;
  }
}
