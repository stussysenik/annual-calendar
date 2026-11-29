import { Stack } from 'expo-router';

import { CalendarProvider } from '@/src/state';

export { ErrorBoundary } from 'expo-router';

export default function RootLayout() {
  return (
    <CalendarProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </CalendarProvider>
  );
}
