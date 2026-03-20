// constants/Colors.ts

export const Colors = {
    // ── Brand (used directly in our custom components) ──
    primary: '#7C3AED',
    primaryLight: '#A78BFA',
    primaryDark: '#5B21B6',
    background: '#0F0F0F',
    surface: '#1A1A1A',
    surfaceElevated: '#242424',
    textPrimary: '#FFFFFF',
    textSecondary: '#9CA3AF',
    textPlaceholder: '#4B5563',
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',
    border: '#2D2D2D',
    divider: '#1F1F1F',
    overlay: 'rgba(0,0,0,0.6)',
    tabIconDefault: '#6B7280',
    tabIconSelected: '#7C3AED',

    // ── These two objects are used by Expo's ThemedText/ThemedView hooks ──
    // ── Keys MUST match exactly on both light and dark ──
    light: {
        text: '#11181C',
        background: '#fff',
        tint: '#7C3AED',
        icon: '#687076',
        tabIconDefault: '#687076',
        tabIconSelected: '#7C3AED',
    },
    dark: {
        text: '#ECEDEE',
        background: '#0F0F0F',
        tint: '#A78BFA',
        icon: '#9BA1A6',
        tabIconDefault: '#9BA1A6',
        tabIconSelected: '#A78BFA',
    },
};