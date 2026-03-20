// app/(tabs)/quiz-result.tsx
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import {
    Animated,
    Dimensions,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Svg, { Circle } from 'react-native-svg';

const { width: W, height: H } = Dimensions.get('window');

// ── Confetti ────────────────────────────────────────────────
const CONFETTI = [
    { x: 0.05, color: '#F59E0B', size: 10, delay: 0 },
    { x: 0.12, color: '#10B981', size: 8, delay: 80 },
    { x: 0.20, color: '#EF4444', size: 12, delay: 160 },
    { x: 0.30, color: '#60A5FA', size: 9, delay: 40 },
    { x: 0.38, color: '#F472B6', size: 7, delay: 240 },
    { x: 0.48, color: '#A78BFA', size: 11, delay: 120 },
    { x: 0.57, color: '#34D399', size: 8, delay: 200 },
    { x: 0.65, color: '#FBBF24', size: 10, delay: 60 },
    { x: 0.74, color: '#818CF8', size: 9, delay: 140 },
    { x: 0.82, color: '#F87171', size: 12, delay: 280 },
    { x: 0.90, color: '#4ADE80', size: 7, delay: 100 },
    { x: 0.96, color: '#FCD34D', size: 8, delay: 220 },
    { x: 0.08, color: '#60A5FA', size: 7, delay: 320 },
    { x: 0.25, color: '#EF4444', size: 8, delay: 360 },
    { x: 0.52, color: '#A78BFA', size: 10, delay: 300 },
    { x: 0.78, color: '#10B981', size: 7, delay: 400 },
    { x: 0.42, color: '#F59E0B', size: 9, delay: 180 },
    { x: 0.68, color: '#F472B6', size: 6, delay: 260 },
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
                Animated.timing(ty, { toValue: H * 0.35 + Math.random() * 80, duration: 1000 + Math.random() * 300, useNativeDriver: true }),
                Animated.timing(ro, { toValue: 1, duration: 1000, useNativeDriver: true }),
            ]),
        ]).start();
    }, []);

    const rot = ro.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', `${Math.random() > 0.5 ? '' : '-'}${90 + Math.random() * 180}deg`],
    });

    return (
        <Animated.View style={{
            position: 'absolute',
            left: x * W, top: 0,
            width: size * 0.55, height: size * 1.6,
            backgroundColor: color, borderRadius: 2,
            opacity: op,
            transform: [{ translateY: ty }, { rotate: rot }],
        }} />
    );
}

// ── Circular progress ring ──────────────────────────────────
function CircularProgress({
    score, total,
}: { score: number; total: number }) {
    const SIZE = 160;
    const STROKE = 12;
    const RADIUS = (SIZE - STROKE) / 2;
    const CIRCUMF = 2 * Math.PI * RADIUS;
    const progress = score / total;
    const strokeDash = CIRCUMF * progress;
    const strokeGap = CIRCUMF * (1 - progress);

    const animValue = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(animValue, {
            toValue: progress, duration: 1200,
            useNativeDriver: false,
            delay: 400,
        }).start();
    }, []);

    return (
        <View style={circStyles.wrapper}>
            <Svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
                {/* Background track */}
                <Circle
                    cx={SIZE / 2} cy={SIZE / 2} r={RADIUS}
                    stroke="#2D2D3A" strokeWidth={STROKE} fill="none"
                />
                {/* Progress arc — starts at top (-90 deg rotation applied via transform) */}
                <Circle
                    cx={SIZE / 2} cy={SIZE / 2} r={RADIUS}
                    stroke="#22C55E"
                    strokeWidth={STROKE}
                    fill="none"
                    strokeDasharray={`${strokeDash} ${strokeGap}`}
                    strokeDashoffset={CIRCUMF * 0.25}
                    strokeLinecap="round"
                />
            </Svg>
            {/* Center text */}
            <View style={circStyles.centerText}>
                <Text style={circStyles.scoreText}>{score} of {total}</Text>
                <Text style={circStyles.scoreLabel}>Questions{'\n'}correctly answered</Text>
            </View>
        </View>
    );
}

const circStyles = StyleSheet.create({
    wrapper: {
        width: 160, height: 160,
        justifyContent: 'center', alignItems: 'center',
        alignSelf: 'center',
        marginBottom: Spacing.lg,
        position: 'relative',
    },
    centerText: {
        position: 'absolute',
        alignItems: 'center',
    },
    scoreText: {
        color: '#fff',
        fontSize: FontSizes.xl,
        fontWeight: '800',
        textAlign: 'center',
    },
    scoreLabel: {
        color: Colors.textSecondary,
        fontSize: 11,
        textAlign: 'center',
        lineHeight: 15,
        marginTop: 2,
    },
});

// ── Main screen ─────────────────────────────────────────────
export default function QuizResultScreen() {
    const score = 8;
    const total = 10;

    const badgeScale = useRef(new Animated.Value(0)).current;
    const cardSlide = useRef(new Animated.Value(60)).current;
    const cardOpacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.sequence([
            Animated.delay(300),
            Animated.parallel([
                Animated.spring(badgeScale, { toValue: 1, tension: 55, friction: 5, useNativeDriver: true }),
                Animated.timing(cardOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
                Animated.spring(cardSlide, { toValue: 0, tension: 55, friction: 10, useNativeDriver: true }),
            ]),
        ]).start();
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            {/* Confetti layer */}
            <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
                {CONFETTI.map((c, i) => <ConfettiPiece key={i} {...c} />)}
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scroll}
            >
                {/* Space for confetti at top */}
                <View style={{ height: H * 0.08 }} />

                {/* Badge — overlaps card top */}
                <Animated.View style={[styles.badgeWrapper, { transform: [{ scale: badgeScale }] }]}>
                    <View style={styles.badgeOuter}>
                        <View style={styles.badgeInner}>
                            <Text style={styles.badgeCheck}>✓</Text>
                        </View>
                    </View>
                </Animated.View>

                {/* Card */}
                <Animated.View style={[
                    styles.card,
                    { opacity: cardOpacity, transform: [{ translateY: cardSlide }] },
                ]}>
                    {/* Space for badge overlap */}
                    <View style={{ height: 40 }} />

                    {/* Congratulations */}
                    <Text style={styles.congrats}>Congratulations!</Text>
                    <Text style={styles.congratsSub}>
                        You've successfully completed the Quiz!
                    </Text>

                    {/* Circular progress */}
                    <CircularProgress score={score} total={total} />

                    {/* Review answers pill */}
                    <TouchableOpacity style={styles.reviewBtn}>
                        <Text style={styles.reviewBtnText}>Review your answers now →</Text>
                    </TouchableOpacity>

                    {/* Amount Earned */}
                    <Text style={styles.amountLabel}>Amount Earned</Text>
                    <View style={styles.amountRow}>
                        <Text style={styles.amountCoin}>🪙</Text>
                        <Text style={styles.amountValue}>$20.35</Text>
                        <Text style={styles.amountCurrency}>USD</Text>
                    </View>

                    {/* Retake */}
                    <TouchableOpacity style={styles.retakeBtn} onPress={() => router.replace('/(tabs)/quiz')}>
                        <Text style={styles.retakeBtnText}>Retake Quiz</Text>
                    </TouchableOpacity>
                </Animated.View>

                {/* Buttons */}
                <TouchableOpacity
                    style={styles.continueBtn}
                    onPress={() => router.replace('/(tabs)/profile')}
                >
                    <Text style={styles.continueBtnText}>Continue</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.shareBtn}>
                    <Text style={styles.shareBtnText}>Share</Text>
                </TouchableOpacity>

                <View style={styles.homeIndicator} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0015',
    },
    scroll: {
        paddingHorizontal: Spacing.lg,
        paddingBottom: Spacing.xl,
        alignItems: 'center',
    },

    // Badge
    badgeWrapper: {
        zIndex: 10,
        marginBottom: -44,
    },
    badgeOuter: {
        width: 80, height: 80, borderRadius: 40,
        backgroundColor: 'rgba(124,58,237,0.30)',
        justifyContent: 'center', alignItems: 'center',
    },
    badgeInner: {
        width: 62, height: 62, borderRadius: 31,
        backgroundColor: Colors.primary,
        justifyContent: 'center', alignItems: 'center',
        borderWidth: 3, borderColor: Colors.primaryLight,
    },
    badgeCheck: {
        color: '#fff', fontSize: 28, fontWeight: '800',
    },

    // Card
    card: {
        width: '100%',
        backgroundColor: '#1C1030',
        borderRadius: 20,
        paddingHorizontal: Spacing.xl,
        paddingBottom: Spacing.xl,
        alignItems: 'center',
        marginBottom: Spacing.lg,
    },

    congrats: {
        color: '#fff',
        fontSize: FontSizes.xl,
        fontWeight: '800',
        textAlign: 'center',
        marginBottom: 4,
    },
    congratsSub: {
        color: Colors.textSecondary,
        fontSize: FontSizes.sm,
        textAlign: 'center',
        marginBottom: Spacing.xl,
    },

    // Review btn — green outlined pill
    reviewBtn: {
        borderWidth: 1.5,
        borderColor: '#22C55E',
        borderRadius: Radius.full,
        paddingHorizontal: Spacing.xl,
        paddingVertical: 9,
        marginBottom: Spacing.xl,
    },
    reviewBtnText: {
        color: '#22C55E',
        fontSize: FontSizes.sm,
        fontWeight: '600',
    },

    // Amount
    amountLabel: {
        color: Colors.textPrimary,
        fontSize: FontSizes.md,
        fontWeight: '700',
        marginBottom: Spacing.sm,
    },
    amountRow: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        gap: 4,
        marginBottom: Spacing.lg,
    },
    amountCoin: { fontSize: 24, lineHeight: 36 },
    amountValue: { color: '#fff', fontSize: 32, fontWeight: '800', letterSpacing: -0.5 },
    amountCurrency: { color: 'rgba(255,255,255,0.55)', fontSize: FontSizes.lg, fontWeight: '600', paddingBottom: 3 },

    // Retake
    retakeBtn: { paddingVertical: 4 },
    retakeBtnText: {
        color: Colors.primaryLight,
        fontSize: FontSizes.sm,
        fontWeight: '600',
    },

    // Bottom buttons
    continueBtn: {
        width: '100%',
        backgroundColor: Colors.primary,
        borderRadius: Radius.full,
        paddingVertical: 16,
        alignItems: 'center',
        marginBottom: Spacing.md,
    },
    continueBtnText: { color: '#fff', fontSize: FontSizes.md, fontWeight: '700' },

    shareBtn: {
        width: '100%',
        backgroundColor: 'rgba(196,181,253,0.15)',
        borderRadius: Radius.full,
        paddingVertical: 16,
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: 'rgba(196,181,253,0.30)',
    },
    shareBtnText: {
        color: Colors.primaryLight,
        fontSize: FontSizes.md,
        fontWeight: '600',
    },

    homeIndicator: {
        width: 134, height: 5, borderRadius: 3,
        backgroundColor: 'rgba(255,255,255,0.2)',
        marginTop: Spacing.lg,
    },
});