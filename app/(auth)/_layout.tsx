// app/(auth)/_layout.tsx
import { Stack } from 'expo-router';

export default function AuthLayout() {
    return (
        <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
            <Stack.Screen name="splash" />
            <Stack.Screen name="sign-in" />
            <Stack.Screen name="sign-up" />
            <Stack.Screen name="confirm-otp" />
            <Stack.Screen name="phone-sign-in" />
            <Stack.Screen name="profile-picture" />
            <Stack.Screen name="success" />
            {/* ── Forgot password flow ── */}
            <Stack.Screen name="forgot-password-otp" />
            <Stack.Screen name="forgot-password-new" />
            <Stack.Screen name="forgot-password-success" />
        </Stack>
    );
}