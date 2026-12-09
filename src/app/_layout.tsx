import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { farben } from '../theme'

export default function Layout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{
        headerStyle: { backgroundColor: farben.hintergrund },
        headerTintColor: farben.text,
        contentStyle: { backgroundColor: farben.hintergrund },
      }}>
        <Stack.Screen name="index" options={{ title: 'Zooh!' }} />
        <Stack.Screen name="besuch-planen" options={{ title: 'Besuch planen' }} />
        <Stack.Screen name="karte" options={{ title: 'Karte' }} />
        <Stack.Screen name="tiere/elefant/index" options={{ title: 'Elefanten' }} />
        <Stack.Screen name="tiere/elefant/alternative" options={{ title: 'Beobachtungsauftrag' }} />
        <Stack.Screen name="pausen" options={{ title: 'Pause' }} />
        <Stack.Screen name="rueckweg" options={{ title: 'Rückweg' }} />
        <Stack.Screen name="klassenplan" options={{ title: 'Klassenplan' }} />
        <Stack.Screen name="ticket" options={{ title: 'Demo-Ticket' }} />
      </Stack>
    </>
  )
}
