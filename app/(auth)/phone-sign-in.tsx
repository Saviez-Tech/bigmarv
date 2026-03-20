// app/(auth)/phone-sign-in.tsx
import { OtpInput } from '@/components/auth/OtpInput';
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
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

const TIMER_START = 10 * 60; // 10:00 like in the design

function useCountdown(start: number, active: boolean) {
    const [seconds, setSeconds] = useState(start);
    const ref = useRef<ReturnType<typeof setInterval> | null>(null);

    useEffect(() => {
        if (!active) return;
        setSeconds(start);
        ref.current = setInterval(() => {
            setSeconds(s => {
                if (s <= 1) { clearInterval(ref.current!); return 0; }
                return s - 1;
            });
        }, 1000);
        return () => clearInterval(ref.current!);
    }, [active]);

    const reset = () => {
        clearInterval(ref.current!);
        setSeconds(start);
        ref.current = setInterval(() => {
            setSeconds(s => {
                if (s <= 1) { clearInterval(ref.current!); return 0; }
                return s - 1;
            });
        }, 1000);
    };

    const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
    const ss = String(seconds % 60).padStart(2, '0');
    return { display: `${mm}:${ss}`, expired: seconds === 0, reset };
}

export default function PhoneSignInScreen() {
    const [phone, setPhone] = useState('');
    const [otpSent, setOtpSent] = useState(false);
    const { display, expired, reset } = useCountdown(TIMER_START, otpSent);

    const handleSend = () => {
        if (phone.length < 6) return;
        setOtpSent(true);
    };

    const handleResend = () => {
        reset();
        // TODO: call resend OTP API
    };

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
                    {/* ── Logo ── */}
                    <View style={styles.logoWrapper}>
                        <Image
                            source={require('@/assets/images/logo.jpg')}
                            style={styles.logo}
                            resizeMode="contain"
                        />
                    </View>

                    {!otpSent ? (
                        /* ════════════════════════════════
                           STATE 1 — Enter phone number
                           ════════════════════════════════ */
                        <>
                            <Text style={styles.heading}>Sign in with Phone Number</Text>
                            <Text style={styles.sub}>
                                We'll send a one-time code to verify you.
                            </Text>

                            <Text style={styles.label}>Phone Number</Text>
                            <View style={styles.phoneRow}>
                                <TouchableOpacity style={styles.countryPicker}>
                                    <Text style={styles.flagEmoji}>🇳🇬</Text>
                                    <Text style={styles.dropdownArrow}>▾</Text>
                                </TouchableOpacity>
                                <TextInput
                                    style={styles.phoneInput}
                                    placeholder="Enter Phone Number"
                                    placeholderTextColor={Colors.textPlaceholder}
                                    value={phone}
                                    onChangeText={setPhone}
                                    keyboardType="phone-pad"
                                />
                            </View>

                            <TouchableOpacity
                                style={[
                                    styles.primaryBtn,
                                    phone.length < 6 && styles.primaryBtnDisabled,
                                ]}
                                onPress={handleSend}
                            >
                                <Text style={styles.primaryBtnText}>Continue</Text>
                            </TouchableOpacity>
                        </>
                    ) : (
                        /* ════════════════════════════════
                           STATE 2 — Enter OTP
                           ════════════════════════════════ */
                        <>
                            <Text style={styles.heading}>Enter OTP here</Text>
                            <Text style={styles.sub}>
                                Enter the 6-Digit Code sent to your Phone Number
                            </Text>

                            {/* Countdown timer */}
                            <Text style={styles.timerLabel}>
                                Code expires in:{' '}
                                <Text style={[styles.timerValue, expired && styles.timerExpired]}>
                                    {display}
                                </Text>
                            </Text>

                            {/* OTP input */}
                            <View style={styles.otpWrapper}>
                                <OtpInput
                                    length={6}
                                    onComplete={() => router.push('/(auth)/success')}
                                />
                            </View>

                            <TouchableOpacity
                                style={styles.primaryBtn}
                                onPress={() => router.push('/(auth)/success')}
                            >
                                <Text style={styles.primaryBtnText}>Verify</Text>
                            </TouchableOpacity>

                            {/* Resend OTP */}
                            <View style={styles.resendRow}>
                                <Text style={styles.resendText}>Didn't get the code? </Text>
                                <TouchableOpacity onPress={handleResend} disabled={!expired}>
                                    <Text style={[styles.resendLink, !expired && styles.resendDisabled]}>
                                        Resend OTP
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </>
                    )}

                    {/* Home indicator */}
                    <View style={styles.homeIndicator} />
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
        flexGrow: 1,
        padding: Spacing.xl,
        paddingTop: Spacing.lg,
        alignItems: 'center',
    },
    // ── Logo ──
    logoWrapper: {
        marginBottom: Spacing.xl,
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
    logoText: {
        color: '#fff',
        fontSize: 24,
        fontWeight: '800',
    },
    // ── Text ──
    heading: {
        color: Colors.textPrimary,
        fontSize: FontSizes.xl,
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
    label: {
        color: Colors.textSecondary,
        fontSize: FontSizes.sm,
        marginBottom: Spacing.xs,
        alignSelf: 'flex-start',
        width: '100%',
    },
    // ── Phone row ──
    phoneRow: {
        flexDirection: 'row',
        gap: 8,
        width: '100%',
        marginBottom: Spacing.xl,
    },
    countryPicker: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: Colors.surface,
        borderRadius: Radius.md,
        borderWidth: 1,
        borderColor: Colors.border,
        paddingHorizontal: Spacing.sm,
        paddingVertical: 14,
    },
    flagEmoji: { fontSize: 18 },
    dropdownArrow: { color: Colors.textSecondary, fontSize: 12 },
    phoneInput: {
        flex: 1,
        backgroundColor: Colors.surface,
        borderRadius: Radius.md,
        borderWidth: 1,
        borderColor: Colors.border,
        color: Colors.textPrimary,
        paddingHorizontal: Spacing.md,
        paddingVertical: 14,
        fontSize: FontSizes.md,
    },
    // ── Timer ──
    timerLabel: {
        color: Colors.textSecondary,
        fontSize: FontSizes.sm,
        marginBottom: Spacing.xl,
        alignSelf: 'flex-start',
    },
    timerValue: {
        color: Colors.primary,
        fontWeight: '700',
    },
    timerExpired: {
        color: Colors.error,
    },
    // ── OTP ──
    otpWrapper: {
        width: '100%',
        marginBottom: Spacing.xxl,
    },
    // ── Button ──
    primaryBtn: {
        backgroundColor: Colors.primary,
        borderRadius: Radius.full,
        paddingVertical: 16,
        alignItems: 'center',
        width: '100%',
        marginBottom: Spacing.lg,
    },
    primaryBtnDisabled: {
        opacity: 0.5,
    },
    primaryBtnText: {
        color: '#fff',
        fontSize: FontSizes.md,
        fontWeight: '600',
    },
    // ── Resend ──
    resendRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    resendText: {
        color: Colors.textSecondary,
        fontSize: FontSizes.sm,
    },
    resendLink: {
        color: Colors.primary,
        fontSize: FontSizes.sm,
        fontWeight: '600',
    },
    resendDisabled: {
        opacity: 0.4,
    },
    homeIndicator: {
        width: 134,
        height: 5,
        borderRadius: 3,
        backgroundColor: Colors.border,
        marginTop: Spacing.xxl,
    },
});