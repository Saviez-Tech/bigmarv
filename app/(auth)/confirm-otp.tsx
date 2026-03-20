// app/(auth)/confirm-otp.tsx
import { OtpInput } from '@/components/auth/OtpInput';
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// Countdown timer — 4 minutes 59 seconds like in the design
const TIMER_START = 4 * 60 + 59;

function useCountdown(start: number) {
    const [seconds, setSeconds] = useState(start);
    const ref = useRef<ReturnType<typeof setInterval> | null>(null);

    useEffect(() => {
        ref.current = setInterval(() => {
            setSeconds(s => {
                if (s <= 1) {
                    clearInterval(ref.current!);
                    return 0;
                }
                return s - 1;
            });
        }, 1000);
        return () => clearInterval(ref.current!);
    }, []);

    const reset = () => setSeconds(start);

    const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
    const ss = String(seconds % 60).padStart(2, '0');

    return { display: `${mm}:${ss}`, expired: seconds === 0, reset };
}

export default function ConfirmOtpScreen() {
    const { display, expired, reset } = useCountdown(TIMER_START);

    const handleComplete = (otp: string) => {
        console.log('OTP entered:', otp);
        router.push('/(auth)/profile-picture');
    };

    const handleResend = () => {
        reset();
        // TODO: call your resend OTP API here
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.inner}>

                {/* ── Logo ── */}
                {/* ── Logo ── */}
                <View style={styles.logoWrapper}>
                    <Image
                        source={require('@/assets/images/logo.jpg')}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                </View>
                {/* ── Heading ── */}
                <Text style={styles.heading}>Confirm Email Address</Text>
                <Text style={styles.sub}>
                    An OTP has been sent to your email.{'\n'}
                    Check your inbox or spam folder if you don't see it.
                </Text>

                {/* ── Countdown timer ── */}
                <Text style={styles.timerLabel}>
                    Code expires in:{' '}
                    <Text style={[styles.timerValue, expired && styles.timerExpired]}>
                        {display}
                    </Text>
                </Text>

                {/* ── OTP boxes ── */}
                <View style={styles.otpWrapper}>
                    <OtpInput length={6} onComplete={handleComplete} />
                </View>

                {/* ── Verify button ── */}
                <TouchableOpacity
                    style={styles.primaryBtn}
                    onPress={() => router.push('/(auth)/profile-picture')}
                >
                    <Text style={styles.primaryBtnText}>Verify</Text>
                </TouchableOpacity>

                {/* ── Resend ── */}
                <View style={styles.resendRow}>
                    <Text style={styles.resendText}>Didn't get the code? </Text>
                    <TouchableOpacity onPress={handleResend} disabled={!expired}>
                        <Text style={[styles.resendLink, !expired && styles.resendDisabled]}>
                            Resend OTP
                        </Text>
                    </TouchableOpacity>
                </View>

            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    inner: {
        flex: 1,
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
    // ── Heading ──
    heading: {
        color: Colors.textPrimary,
        fontSize: FontSizes.xl,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: Spacing.sm,
    },
    sub: {
        color: Colors.textSecondary,
        fontSize: FontSizes.sm,
        textAlign: 'center',
        lineHeight: 20,
        marginBottom: Spacing.lg,
    },
    // ── Timer ──
    timerLabel: {
        color: Colors.textSecondary,
        fontSize: FontSizes.sm,
        marginBottom: Spacing.xl,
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
});