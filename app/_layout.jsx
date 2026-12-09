import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { routeTitles } from '../src/native/routeTitles.js'

export default function Layout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{
        headerStyle: { backgroundColor: '#f6f5ef' },
        headerTintColor: '#19382e',
        headerShadowVisible: false,
        contentStyle: { backgroundColor: '#f6f5ef' },
      }}>
        {Object.entries(routeTitles).map(([name, title]) => (
          <Stack.Screen key={name} name={name} options={{ title }} />
        ))}
      </Stack>
    </>
  )
}
