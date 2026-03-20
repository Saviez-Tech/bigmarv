// app/(auth)/forgot-password-success.tsx
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import {
    Animated,
    Dimensions,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const { width, height } = Dimensions.get('window');

// ── Confetti pieces matching the design screenshot ──
const CONFETTI_PIECES = [
    { x: 0.05, color: '#F59E0B', size: 10, delay: 0 },
    { x: 0.12, color: '#10B981', size: 8, delay: 100 },
    { x: 0.20, color: '#EF4444', size: 12, delay: 200 },
    { x: 0.28, color: '#60A5FA', size: 9, delay: 50 },
    { x: 0.35, color: '#F59E0B', size: 7, delay: 300 },
    { x: 0.42, color: '#A78BFA', size: 11, delay: 150 },
    { x: 0.50, color: '#10B981', size: 8, delay: 250 },
    { x: 0.58, color: '#F472B6', size: 10, delay: 80 },
    { x: 0.65, color: '#FBBF24', size: 9, delay: 180 },
    { x: 0.72, color: '#34D399', size: 12, delay: 320 },
    { x: 0.80, color: '#818CF8', size: 8, delay: 120 },
    { x: 0.88, color: '#F87171', size: 10, delay: 220 },
    { x: 0.93, color: '#FCD34D', size: 7, delay: 60 },
    { x: 0.08, color: '#60A5FA', size: 7, delay: 400 },
    { x: 0.18, color: '#F59E0B', size: 9, delay: 350 },
    { x: 0.32, color: '#EF4444', size: 8, delay: 450 },
    { x: 0.55, color: '#A78BFA', size: 10, delay: 280 },
    { x: 0.70, color: '#10B981', size: 7, delay: 380 },
    { x: 0.85, color: '#F472B6', size: 9, delay: 420 },
    { x: 0.96, color: '#60A5FA', size: 8, delay: 160 },
];

function ConfettiPiece({ x, color, size, delay }: {
    x: number; color: string; size: number; delay: number;
}) {
    const translateY = useRef(new Animated.Value(-20)).current;
    const opacity = useRef(new Animated.Value(0)).current;
    const rotate = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.sequence([
            Animated.delay(delay),
            Animated.parallel([
                Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
                Animated.timing(translateY, { toValue: height * 0.35 + Math.random() * 60, duration: 900 + Math.random() * 400, useNativeDriver: true }),
                Animated.timing(rotate, { toValue: 1, duration: 900, useNativeDriver: true }),
            ]),
        ]).start();
    }, []);

    const rotateDeg = rotate.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', `${Math.random() > 0.5 ? '' : '-'}${120 + Math.random() * 120}deg`],
    });

    return (
        <Animated.View
            style={{
                position: 'absolute',
                left: x * width,
                top: 0,
                width: size * 0.6,
                height: size * 1.6,
                backgroundColor: color,
                borderRadius: 2,
                opacity,
                transform: [{ translateY }, { rotate: rotateDeg }],
            }}
        />
    );
}

export default function ForgotPasswordSuccessScreen() {
    const badgeScale = useRef(new Animated.Value(0)).current;
    const badgeOpacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.sequence([
            Animated.delay(400),
            Animated.parallel([
                Animated.spring(badgeScale, {
                    toValue: 1, tension: 55, friction: 5, useNativeDriver: true,
                }),
                Animated.timing(badgeOpacity, {
                    toValue: 1, duration: 300, useNativeDriver: true,
                }),
            ]),
        ]).start();
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            {/* Confetti layer */}
            <View style={StyleSheet.absoluteFill} pointerEvents="none">
                {CONFETTI_PIECES.map((p, i) => (
                    <ConfettiPiece key={i} {...p} />
                ))}
            </View>

            <View style={styles.inner}>
                {/* Space for confetti */}
                <View style={styles.confettiSpace} />

                {/* Purple hexagon badge */}
                <Animated.View
                    style={[
                        styles.badgeWrapper,
                        { transform: [{ scale: badgeScale }], opacity: badgeOpacity },
                    ]}
                >
                    <View style={styles.hexOuter}>
                        <View style={styles.hexInner}>
                            <Text style={styles.checkIcon}>✓</Text>
                        </View>
                    </View>
                </Animated.View>

                {/* Text */}
                <Text style={styles.heading}>Password Updated!</Text>
                <Text style={styles.sub}>
                    Your password has been changed. You can now use{'\n'}
                    your new password the next time you sign in.
                </Text>

                <View style={{ flex: 1 }} />

                {/* Continue — goes back to sign in */}
                <TouchableOpacity
                    style={styles.primaryBtn}
                    onPress={() => router.replace('/(auth)/sign-in')}
                >
                    <Text style={styles.primaryBtnText}>Continue</Text>
                </TouchableOpacity>

                {/* Home indicator */}
                <View style={styles.homeIndicator} />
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
        paddingHorizontal: Spacing.xl,
        alignItems: 'center',
    },
    confettiSpace: {
        height: height * 0.25,
    },
    badgeWrapper: {
        marginBottom: Spacing.xl,
    },
    hexOuter: {
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: Colors.primaryDark,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.5,
        shadowRadius: 16,
        elevation: 12,
    },
    hexInner: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: Colors.primaryLight,
    },
    checkIcon: {
        fontSize: 36,
        color: '#fff',
        fontWeight: '900',
    },
    heading: {
        color: Colors.textPrimary,
        fontSize: FontSizes.xxl,
        fontWeight: '800',
        textAlign: 'center',
        marginBottom: Spacing.sm,
    },
    sub: {
        color: Colors.textSecondary,
        fontSize: FontSizes.sm,
        textAlign: 'center',
        lineHeight: 20,
    },
    primaryBtn: {
        backgroundColor: Colors.primary,
        borderRadius: Radius.full,
        paddingVertical: 16,
        alignItems: 'center',
        width: '100%',
        marginBottom: Spacing.md,
    },
    primaryBtnText: {
        color: '#fff',
        fontSize: FontSizes.md,
        fontWeight: '600',
    },
    homeIndicator: {
        width: 134,
        height: 5,
        borderRadius: 3,
        backgroundColor: Colors.border,
        marginBottom: Spacing.sm,
    },
});