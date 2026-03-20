// app/(tabs)/withdrawal-success.tsx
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

const CONFETTI = [
    { x: 0.05, color: '#F59E0B', size: 10, delay: 0 },
    { x: 0.12, color: '#10B981', size: 8, delay: 80 },
    { x: 0.20, color: '#EF4444', size: 12, delay: 160 },
    { x: 0.28, color: '#60A5FA', size: 9, delay: 40 },
    { x: 0.36, color: '#F59E0B', size: 7, delay: 240 },
    { x: 0.44, color: '#A78BFA', size: 11, delay: 120 },
    { x: 0.52, color: '#34D399', size: 8, delay: 200 },
    { x: 0.60, color: '#F472B6', size: 10, delay: 60 },
    { x: 0.68, color: '#FBBF24', size: 9, delay: 140 },
    { x: 0.76, color: '#818CF8', size: 12, delay: 280 },
    { x: 0.84, color: '#F87171', size: 8, delay: 100 },
    { x: 0.92, color: '#FCD34D', size: 7, delay: 220 },
    { x: 0.10, color: '#60A5FA', size: 7, delay: 320 },
    { x: 0.32, color: '#EF4444', size: 8, delay: 360 },
    { x: 0.56, color: '#A78BFA', size: 10, delay: 300 },
    { x: 0.80, color: '#10B981', size: 7, delay: 400 },
];

function ConfettiPiece({ x, color, size, delay }: {
    x: number; color: string; size: number; delay: number;
}) {
    const ty = useRef(new Animated.Value(-20)).current;
    const op = useRef(new Animated.Value(0)).current;
    const ro = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.sequence([
            Animated.delay(delay),
            Animated.parallel([
                Animated.timing(op, { toValue: 1, duration: 200, useNativeDriver: true }),
                Animated.timing(ty, { toValue: height * 0.38 + Math.random() * 60, duration: 1000, useNativeDriver: true }),
                Animated.timing(ro, { toValue: 1, duration: 1000, useNativeDriver: true }),
            ]),
        ]).start();
    }, []);

    const rot = ro.interpolate({ inputRange: [0, 1], outputRange: ['0deg', `${Math.random() > 0.5 ? '' : '-'}${90 + Math.random() * 180}deg`] });

    return (
        <Animated.View style={{
            position: 'absolute', left: x * width, top: 0,
            width: size * 0.55, height: size * 1.6,
            backgroundColor: color, borderRadius: 2,
            opacity: op, transform: [{ translateY: ty }, { rotate: rot }],
        }} />
    );
}

export default function WithdrawalSuccessScreen() {
    const scale = useRef(new Animated.Value(0)).current;
    const opa = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.sequence([
            Animated.delay(350),
            Animated.parallel([
                Animated.spring(scale, { toValue: 1, tension: 55, friction: 5, useNativeDriver: true }),
                Animated.timing(opa, { toValue: 1, duration: 300, useNativeDriver: true }),
            ]),
        ]).start();
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            {/* Confetti */}
            <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
                {CONFETTI.map((c, i) => <ConfettiPiece key={i} {...c} />)}
            </View>

            <View style={styles.inner}>
                <View style={{ flex: 1 }} />

                {/* Badge */}
                <Animated.View style={[styles.badgeWrapper, { transform: [{ scale }], opacity: opa }]}>
                    <View style={styles.badgeOuter}>
                        <View style={styles.badgeInner}>
                            <Text style={styles.badgeCheck}>✓</Text>
                        </View>
                    </View>
                </Animated.View>

                <Text style={styles.title}>Withdrawal Successful!</Text>
                <Text style={styles.sub}>
                    The transaction has been processed successfully.{'\n'}
                    Your money is heading to you now.
                </Text>

                <View style={{ flex: 1 }} />

                {/* Done button */}
                <TouchableOpacity
                    style={styles.doneBtn}
                    onPress={() => router.replace('/(tabs)/earning')}
                >
                    <Text style={styles.doneBtnText}>Done</Text>
                </TouchableOpacity>

                {/* View Transaction */}
                <TouchableOpacity
                    style={styles.viewTxBtn}
                    onPress={() => router.push('/(tabs)/view-transaction')}
                >
                    <Text style={styles.viewTxText}>View Transaction</Text>
                </TouchableOpacity>

                <View style={styles.homeIndicator} />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0A0015' },
    inner: {
        flex: 1, alignItems: 'center',
        paddingHorizontal: Spacing.xl, paddingBottom: Spacing.lg,
    },
    badgeWrapper: { marginBottom: Spacing.xl },
    badgeOuter: {
        width: 90, height: 90, borderRadius: 45,
        backgroundColor: 'rgba(124,58,237,0.25)',
        justifyContent: 'center', alignItems: 'center',
    },
    badgeInner: {
        width: 70, height: 70, borderRadius: 35,
        backgroundColor: Colors.primary,
        justifyContent: 'center', alignItems: 'center',
        borderWidth: 3, borderColor: Colors.primaryLight,
    },
    badgeCheck: { color: '#fff', fontSize: 32, fontWeight: '800' },
    title: {
        color: '#fff', fontSize: FontSizes.xxl,
        fontWeight: '800', textAlign: 'center', marginBottom: Spacing.sm,
    },
    sub: {
        color: 'rgba(255,255,255,0.60)', fontSize: FontSizes.sm,
        textAlign: 'center', lineHeight: 20,
    },
    doneBtn: {
        width: '100%', backgroundColor: Colors.primary,
        borderRadius: Radius.full, paddingVertical: 17,
        alignItems: 'center', marginBottom: Spacing.md,
    },
    doneBtnText: { color: '#fff', fontSize: FontSizes.md, fontWeight: '700' },
    viewTxBtn: { paddingVertical: Spacing.sm },
    viewTxText: { color: Colors.textSecondary, fontSize: FontSizes.md, fontWeight: '500' },
    homeIndicator: {
        width: 134, height: 5, borderRadius: 3,
        backgroundColor: 'rgba(255,255,255,0.2)',
        marginTop: Spacing.lg,
    },
});