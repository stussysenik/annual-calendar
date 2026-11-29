import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createEmptyYear,
  isYearData,
  seedYear,
  setKeeper as setKeeperInData,
  setNote as setNoteInData,
  type YearData,
} from '@annual-calendar/core';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { pullYear, pushYear } from './api';

type Status = 'loading' | 'local' | 'saving' | 'saved' | 'offline';

type CalendarState = {
  year: number;
  data: YearData;
  status: Status;
  message: string;
  changeYear: (delta: number) => void;
  setNote: (day: string, value: string) => void;
  setKeeper: (week: string, index: number, value: string) => void;
  clearYear: () => void;
  sync: () => Promise<void>;
  loadFromApi: () => Promise<void>;
};

const CalendarContext = createContext<CalendarState | null>(null);
const storageKey = (year: number) => `annual-calendar:${year}`;

export function CalendarProvider({ children }: { children: ReactNode }) {
  const [year, setYear] = useState(2026);
  const [data, setData] = useState<YearData>(() => seedYear(2026));
  const [status, setStatus] = useState<Status>('loading');
  const [message, setMessage] = useState('Reading device storage');

  useEffect(() => {
    let active = true;
    setStatus('loading');
    setMessage('Reading device storage');

    AsyncStorage.getItem(storageKey(year))
      .then((raw) => {
        if (!active) return;
        const loaded = raw ? (JSON.parse(raw) as YearData) : seedYear(year);
        setData(loaded.year === year ? loaded : createEmptyYear(year));
        setStatus('local');
        setMessage(raw ? 'Loaded from device' : 'Example year loaded');
      })
      .catch(() => {
        if (!active) return;
        setData(createEmptyYear(year));
        setStatus('local');
        setMessage('Using an empty year');
      });

    return () => {
      active = false;
    };
  }, [year]);

  useEffect(() => {
    if (status === 'loading') return;
    AsyncStorage.setItem(storageKey(year), JSON.stringify(data)).catch(() => {
      setStatus('offline');
      setMessage('Not saved on device');
    });
  }, [data, status, year]);

  const changeYear = useCallback((delta: number) => {
    setYear((current) => Math.min(2030, Math.max(2026, current + delta)));
  }, []);

  const setNote = useCallback((day: string, value: string) => {
    setData((current) => setNoteInData(current, day, value));
  }, []);

  const setKeeper = useCallback((week: string, index: number, value: string) => {
    setData((current) => setKeeperInData(current, week, index, value));
  }, []);

  const clearYear = useCallback(() => {
    setData((current) => ({ year: current.year, notes: {}, keepers: {} }));
    setStatus('local');
    setMessage('Year cleared');
  }, []);

  const sync = useCallback(async () => {
    setStatus('saving');
    setMessage('Saving to api');
    const result = await pushYear(data);
    if (result.ok) {
      setStatus('saved');
      setMessage(result.persisted ? 'Saved to api' : 'Saved in api memory');
    } else {
      setStatus('offline');
      setMessage(result.message);
    }
  }, [data]);

  const loadFromApi = useCallback(async () => {
    const remote = await pullYear(year);
    if (remote && isYearData(remote) && remote.year === year) {
      setData(remote);
      setStatus('local');
      setMessage('Loaded from api');
    } else {
      setMessage('No api copy');
    }
  }, [year]);

  const value = useMemo<CalendarState>(
    () => ({
      year,
      data,
      status,
      message,
      changeYear,
      setNote,
      setKeeper,
      clearYear,
      sync,
      loadFromApi,
    }),
    [year, data, status, message, changeYear, setNote, setKeeper, clearYear, sync, loadFromApi],
  );

  return <CalendarContext.Provider value={value}>{children}</CalendarContext.Provider>;
}

export function useCalendar(): CalendarState {
  const context = useContext(CalendarContext);
  if (!context) throw new Error('useCalendar requires CalendarProvider');
  return context;
}
