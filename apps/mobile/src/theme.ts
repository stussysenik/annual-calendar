import { StyleSheet } from 'react-native';

export const paper = '#FFFFFF';

export const ink = {
  dates: 'rgba(0, 0, 0, 0.92)',
  notes: 'rgba(0, 0, 0, 0.88)',
  labels: 'rgba(0, 0, 0, 0.64)',
  meta: 'rgba(0, 0, 0, 0.44)',
  separator: 'rgba(0, 0, 0, 0.30)',
  hairline: 'rgba(0, 0, 0, 0.10)',
  weekend: 'rgba(0, 0, 0, 0.035)',
};

export const weekdays = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: paper,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  headerTitle: {
    fontSize: 14,
    color: ink.dates,
    fontWeight: '600',
  },
  headerMeta: {
    fontSize: 11,
    color: ink.meta,
    marginTop: 2,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: ink.hairline,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    gap: 6,
  },
  button: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: ink.separator,
  },
  buttonText: {
    fontSize: 11,
    color: ink.labels,
  },
  sheet: {
    marginTop: 12,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderColor: ink.hairline,
  },
  weekdayRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: ink.separator,
  },
  weekdayLabel: {
    width: 150,
    paddingVertical: 6,
    paddingHorizontal: 6,
    fontSize: 11,
    color: ink.labels,
    borderRightWidth: 1,
    borderColor: ink.hairline,
  },
  weekdayName: {
    width: 96,
    paddingVertical: 6,
    textAlign: 'center',
    fontSize: 10,
    color: ink.labels,
    borderRightWidth: 1,
    borderColor: ink.hairline,
  },
  weekRow: {
    flexDirection: 'row',
    minHeight: 92,
    borderBottomWidth: 1,
    borderColor: ink.hairline,
  },
  weekMeta: {
    width: 150,
    paddingHorizontal: 6,
    paddingVertical: 5,
    borderRightWidth: 1,
    borderColor: ink.hairline,
  },
  weekLabel: {
    fontSize: 10,
    color: ink.meta,
    marginBottom: 3,
  },
  keeperInput: {
    height: 20,
    fontSize: 10,
    color: ink.notes,
    borderBottomWidth: 1,
    borderBottomColor: ink.hairline,
    paddingVertical: 0,
  },
  dayCell: {
    width: 96,
    paddingHorizontal: 6,
    paddingVertical: 5,
    borderRightWidth: 1,
    borderColor: ink.hairline,
  },
  dayWeekend: {
    backgroundColor: ink.weekend,
  },
  dayMuted: {
    opacity: 0.35,
  },
  dayNumber: {
    fontSize: 11,
    color: ink.dates,
    marginBottom: 2,
  },
  dayInput: {
    minHeight: 40,
    fontSize: 11,
    color: ink.notes,
    padding: 0,
    textAlignVertical: 'top',
  },
  monthNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderColor: ink.hairline,
  },
  monthTitle: {
    fontSize: 14,
    color: ink.dates,
  },
  monthRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: ink.hairline,
  },
  monthCell: {
    flex: 1,
    minHeight: 84,
    paddingHorizontal: 6,
    paddingVertical: 5,
    borderRightWidth: 1,
    borderColor: ink.hairline,
  },
  keeperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderColor: ink.hairline,
  },
  keeperWeek: {
    width: 88,
    fontSize: 11,
    color: ink.labels,
  },
  keeperSlots: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
  },
  keeperSlot: {
    flex: 1,
    height: 28,
    paddingHorizontal: 6,
    fontSize: 11,
    color: ink.notes,
    borderWidth: 1,
    borderColor: ink.hairline,
    borderRadius: 2,
  },
  empty: {
    paddingTop: 32,
    fontSize: 12,
    color: ink.meta,
    textAlign: 'center',
  },
});
