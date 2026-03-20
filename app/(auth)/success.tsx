// app/(auth)/success.tsx
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import {
    Animated,
    Dimensions,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

// ── Confetti pieces — colors from the design screenshot ──
const CONFETTI_PIECES = [
    { x: 0.05, color: '#F59E0B', size: 10, shape: 'rect', delay: 0 },
    { x: 0.12, color: '#10B981', size: 8, shape: 'rect', delay: 100 },
    { x: 0.20, color: '#EF4444', size: 12, shape: 'square', delay: 200 },
    { x: 0.28, color: '#60A5FA', size: 9, shape: 'rect', delay: 50 },
    { x: 0.35, color: '#F59E0B', size: 7, shape: 'square', delay: 300 },
    { x: 0.42, color: '#A78BFA', size: 11, shape: 'rect', delay: 150 },
    { x: 0.50, color: '#10B981', size: 8, shape: 'square', delay: 250 },
    { x: 0.58, color: '#F472B6', size: 10, shape: 'rect', delay: 80 },
    { x: 0.65, color: '#FBBF24', size: 9, shape: 'square', delay: 180 },
    { x: 0.72, color: '#34D399', size: 12, shape: 'rect', delay: 320 },
    { x: 0.80, color: '#818CF8', size: 8, shape: 'square', delay: 120 },
    { x: 0.88, color: '#F87171', size: 10, shape: 'rect', delay: 220 },
    { x: 0.93, color: '#FCD34D', size: 7, shape: 'square', delay: 60 },
    // Second layer — scattered higher
    { x: 0.08, color: '#60A5FA', size: 7, shape: 'square', delay: 400 },
    { x: 0.18, color: '#F59E0B', size: 9, shape: 'rect', delay: 350 },
    { x: 0.32, color: '#EF4444', size: 8, shape: 'square', delay: 450 },
    { x: 0.55, color: '#A78BFA', size: 10, shape: 'rect', delay: 280 },
    { x: 0.70, color: '#10B981', size: 7, shape: 'square', delay: 380 },
    { x: 0.85, color: '#F472B6', size: 9, shape: 'rect', delay: 420 },
    { x: 0.96, color: '#60A5FA', size: 8, shape: 'square', delay: 160 },
];

function ConfettiPiece({
    x, color, size, shape, delay,
}: {
    x: number; color: string; size: number; shape: string; delay: number;
}) {
    const translateY = useRef(new Animated.Value(-20)).current;
    const opacity = useRef(new Animated.Value(0)).current;
    const rotate = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.sequence([
            Animated.delay(delay),
            Animated.parallel([
                Animated.timing(opacity, {
                    toValue: 1, duration: 200, useNativeDriver: true,
                }),
                Animated.timing(translateY, {
                    toValue: Math.random() * (height * 0.38) + 20,
                    duration: 900 + Math.random() * 400,
                    useNativeDriver: true,
                }),
                Animated.timing(rotate, {
                    toValue: 1, duration: 900, useNativeDriver: true,
                }),
            ]),
        ]).start();
    }, []);

    const rotateDeg = rotate.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', `${Math.random() > 0.5 ? '' : '-'}${120 + Math.random() * 120}deg`],
    });

    const isRect = shape === 'rect';

    return (
        <Animated.View
            style={{
                position: 'absolute',
                left: x * width,
                top: 0,
                width: isRect ? size / 2 : size,
                height: isRect ? size * 1.8 : size,
                backgroundColor: color,
                borderRadius: isRect ? 2 : 2,
                opacity,
                transform: [{ translateY }, { rotate: rotateDeg }],
            }}
        />
    );
}

export default function SuccessScreen() {
    const badgeScale = useRef(new Animated.Value(0)).current;
    const badgeOpacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.sequence([
            Animated.delay(400),
            Animated.parallel([
                Animated.spring(badgeScale, {
                    toValue: 1,
                    tension: 55,
                    friction: 5,
                    useNativeDriver: true,
                }),
                Animated.timing(badgeOpacity, {
                    toValue: 1,
                    duration: 300,
                    useNativeDriver: true,
                }),
            ]),
        ]).start();
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            {/* ── Confetti — fills the top half ── */}
            <View style={styles.confettiContainer} pointerEvents="none">
                {CONFETTI_PIECES.map((p, i) => (
                    <ConfettiPiece key={i} {...p} />
                ))}
            </View>

            <View style={styles.inner}>
                {/* Spacer — confetti occupies top ~40% */}
                <View style={styles.confettiSpace} />

                {/* ── Purple hexagon badge with checkmark ── */}
                <Animated.View
                    style={[
                        styles.badgeWrapper,
                        { transform: [{ scale: badgeScale }], opacity: badgeOpacity },
                    ]}
                >
                    {/* Outer hexagon shape using layered Views */}
                    <View style={styles.hexOuter}>
                        <View style={styles.hexInner}>
                            <Text style={styles.checkIcon}>✓</Text>
                        </View>
                    </View>
                </Animated.View>

                {/* ── Text ── */}
                <Text style={styles.heading}>You're in!</Text>
                <Text style={styles.sub}>
                    You've successfully signed in.{'\n'}
                    Let's get you back to creating and earning.
                </Text>

                {/* Spacer pushes button to bottom */}
                <View style={{ flex: 1 }} />

                {/* ── Continue button ── */}
                <TouchableOpacity
                    style={styles.primaryBtn}
                    onPress={() => router.replace('/(tabs)')}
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
    // Confetti lives in absolute layer behind content
    confettiContainer: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 0,
    },
    confettiSpace: {
        height: height * 0.28,
    },
    inner: {
        flex: 1,
        paddingHorizontal: Spacing.xl,
        paddingTop: 0,
        alignItems: 'center',
        zIndex: 1,
    },
    // ── Hexagon badge ──
    // Approximated as a circle with strong shadow — swap for SVG for pixel-perfect hex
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
        color: '#FFFFFF',
        fontWeight: '900',
    },
    // ── Text ──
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
    // ── Button ──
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