// app/index.tsx
// ─────────────────────────────────────────────────────────────
// ROOT ENTRY POINT
// This file is the very first thing Expo Router loads.
// It immediately redirects to the auth flow.
//
// LATER — when you add real auth state (AsyncStorage / Zustand):
//
//   const isLoggedIn = useAuthStore(s => s.isLoggedIn);
//   return isLoggedIn
//     ? <Redirect href="/(tabs)" />
//     : <Redirect href="/(auth)/splash" />;
//
// For now it always sends new users to splash.
// ─────────────────────────────────────────────────────────────
import { Redirect } from 'expo-router';

export default function Index() {
    return <Redirect href="/(auth)/splash" />;
}