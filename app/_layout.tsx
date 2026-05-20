import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: 'red',
        },
        headerTintColor: 'blue',
        contentStyle: {
          backgroundColor: 'white',
        },
      }}
    />
  );
}