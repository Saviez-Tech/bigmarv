// app/(auth)/sign-in.tsx
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SignInScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPw, setShowPw] = useState(false);
    const [remember, setRemember] = useState(true); // checked by default per design

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={{ flex: 1 }}
            >
                <ScrollView
                    contentContainerStyle={styles.scroll}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    {/* ── Logo ── */}
                    <View style={styles.logoWrapper}>
                        <Image
                            source={require('@/assets/images/logo.jpg')}
                            style={styles.logo}
                            resizeMode="contain"
                        />
                    </View>

                    {/* ── Heading ── */}
                    <Text style={styles.heading}>Welcome Back!</Text>
                    <Text style={styles.sub}>
                        Pick up right where you left off and keep earning.
                    </Text>

                    {/* ── Email ── */}
                    <Text style={styles.label}>Email</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter email address"
                        placeholderTextColor={Colors.textPlaceholder}
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                    />

                    {/* ── Password ── */}
                    <Text style={styles.label}>Password</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter Password"
                            placeholderTextColor={Colors.textPlaceholder}
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry={!showPw}
                        />
                        <TouchableOpacity
                            style={styles.eyeBtn}
                            onPress={() => setShowPw(p => !p)}
                        >
                            {/* Eye icon — swap with your icon lib (e.g. Ionicons) */}
                            <Text style={styles.eyeIcon}>{showPw ? '🙈' : '👁'}</Text>
                        </TouchableOpacity>
                    </View>

                    {/* ── Remember Me + Forgot Password on same row ── */}
                    <View style={styles.rememberRow}>
                        <TouchableOpacity
                            style={styles.checkRow}
                            onPress={() => setRemember(r => !r)}
                        >
                            <View style={[styles.checkbox, remember && styles.checkboxOn]}>
                                {remember && <Text style={styles.tick}>✓</Text>}
                            </View>
                            <Text style={styles.rememberText}>Remember Me</Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => router.push('/(auth)/forgot-password-otp')}>
                            <Text style={styles.forgotText}>Forgot Password?</Text>
                        </TouchableOpacity>
                    </View>

                    {/* ── Sign In Button ── */}
                    <TouchableOpacity
                        style={styles.primaryBtn}
                        onPress={() => router.push('/(auth)/success')}
                    >
                        <Text style={styles.primaryBtnText}>Sign In</Text>
                    </TouchableOpacity>

                    {/* ── Don't have an account ── */}
                    <View style={styles.signUpRow}>
                        <Text style={styles.signUpText}>Don't have an account? </Text>
                        <TouchableOpacity onPress={() => router.push('/(auth)/sign-up')}>
                            <Text style={styles.signUpLink}>Sign up</Text>
                        </TouchableOpacity>
                    </View>

                    {/* ── Or Login with ── */}
                    <View style={styles.orRow}>
                        <View style={styles.orLine} />
                        <Text style={styles.orText}>Or Login with</Text>
                        <View style={styles.orLine} />
                    </View>

                    {/* ── Social buttons ── */}
                    <View style={styles.socialRow}>
                        {/* Apple */}
                        <TouchableOpacity style={styles.socialBtn}>
                            <Text style={styles.socialIcon}>🍎</Text>
                            <Text style={styles.socialLabel}>Apple</Text>
                        </TouchableOpacity>

                        {/* Google */}
                        <TouchableOpacity style={styles.socialBtn}>
                            {/* Replace with Google 'G' icon from your icon lib */}
                            <Text style={[styles.socialIcon, { color: '#4285F4' }]}>G</Text>
                            <Text style={styles.socialLabel}>Google</Text>
                        </TouchableOpacity>

                        {/* Phone */}
                        <TouchableOpacity
                            style={styles.socialBtn}
                            onPress={() => router.push('/(auth)/phone-sign-in')}
                        >
                            <View style={styles.phoneIconBg}>
                                <Text style={styles.phoneIconText}>📱</Text>
                            </View>
                            <Text style={styles.socialLabel}>Phone</Text>
                        </TouchableOpacity>
                    </View>

                    {/* ── Terms + Privacy at bottom ── */}
                    <View style={styles.termsRow}>
                        <TouchableOpacity>
                            <Text style={styles.termsLink}>Terms of Service</Text>
                        </TouchableOpacity>
                        <Text style={styles.termsSep}> | </Text>
                        <TouchableOpacity>
                            <Text style={styles.termsLink}>Privacy Policy</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    scroll: {
        padding: Spacing.xl,
        paddingTop: Spacing.lg,
    },

    // ── Logo ──
    logoWrapper: {
        alignItems: 'center',
        marginBottom: Spacing.lg,
        marginTop: Spacing.sm,
    },
    logo: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    // and remove this:
    logoText: {
        color: '#fff',
        fontSize: 24,
        fontWeight: '800',
    },

    // ── Heading ──
    heading: {
        color: Colors.textPrimary,
        fontSize: FontSizes.xxl,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: Spacing.xs,
    },
    sub: {
        color: Colors.textSecondary,
        fontSize: FontSizes.sm,
        textAlign: 'center',
        lineHeight: 20,
        marginBottom: Spacing.xl,
    },

    // ── Fields ──
    label: {
        color: Colors.textSecondary,
        fontSize: FontSizes.sm,
        marginBottom: Spacing.xs,
    },
    input: {
        backgroundColor: Colors.surface,
        borderRadius: Radius.md,
        borderWidth: 1,
        borderColor: Colors.border,
        color: Colors.textPrimary,
        paddingHorizontal: Spacing.md,
        paddingVertical: 14,
        fontSize: FontSizes.md,
        marginBottom: Spacing.md,
    },
    inputWrapper: {
        position: 'relative',
    },
    eyeBtn: {
        position: 'absolute',
        right: 14,
        top: 14,
    },
    eyeIcon: {
        fontSize: 18,
    },

    // ── Remember Me + Forgot Password row ──
    rememberRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.xl,
        marginTop: Spacing.xs,
    },
    checkRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    checkbox: {
        width: 18,
        height: 18,
        borderRadius: 4,
        borderWidth: 1.5,
        borderColor: Colors.border,
        backgroundColor: Colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxOn: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    tick: {
        color: '#fff',
        fontSize: 11,
        fontWeight: '700',
    },
    rememberText: {
        color: Colors.textSecondary,
        fontSize: FontSizes.sm,
    },
    forgotText: {
        color: Colors.textSecondary,
        fontSize: FontSizes.sm,
    },

    // ── Primary button ──
    primaryBtn: {
        backgroundColor: Colors.primary,
        borderRadius: Radius.full,
        paddingVertical: 16,
        alignItems: 'center',
        marginBottom: Spacing.md,
    },
    primaryBtnText: {
        color: '#fff',
        fontSize: FontSizes.md,
        fontWeight: '600',
    },

    // ── Sign up link ──
    signUpRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: Spacing.xl,
    },
    signUpText: {
        color: Colors.textSecondary,
        fontSize: FontSizes.sm,
    },
    signUpLink: {
        color: Colors.primary,
        fontSize: FontSizes.sm,
        fontWeight: '600',
    },

    // ── Or Login with ──
    orRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
        marginBottom: Spacing.lg,
    },
    orLine: {
        flex: 1,
        height: 1,
        backgroundColor: Colors.border,
    },
    orText: {
        color: Colors.textSecondary,
        fontSize: FontSizes.xs,
    },

    // ── Social buttons ──
    socialRow: {
        flexDirection: 'row',
        gap: Spacing.md,
        marginBottom: Spacing.xxl,
    },
    socialBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingVertical: 12,
        borderRadius: Radius.md,
        borderWidth: 1,
        borderColor: Colors.border,
        backgroundColor: Colors.surface,
    },
    socialIcon: {
        fontSize: 15,
        color: Colors.textPrimary,
        fontWeight: '700',
    },
    socialLabel: {
        color: Colors.textPrimary,
        fontSize: FontSizes.sm,
        fontWeight: '500',
    },
    phoneIconBg: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    phoneIconText: {
        fontSize: 11,
    },

    // ── Terms ──
    termsRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    termsLink: {
        color: Colors.primary,
        fontSize: FontSizes.sm,
    },
    termsSep: {
        color: Colors.textSecondary,
        fontSize: FontSizes.sm,
    },
});