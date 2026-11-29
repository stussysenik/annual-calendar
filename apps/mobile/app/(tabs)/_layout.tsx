import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: 'rgba(0, 0, 0, 0.92)',
        tabBarInactiveTintColor: 'rgba(0, 0, 0, 0.44)',
        tabBarStyle: { backgroundColor: '#FFFFFF', borderTopColor: 'rgba(0, 0, 0, 0.10)' },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Year' }} />
      <Tabs.Screen name="month" options={{ title: 'Month' }} />
      <Tabs.Screen name="keepers" options={{ title: 'Keepers' }} />
    </Tabs>
  );
}
