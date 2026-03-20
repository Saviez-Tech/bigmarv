// app/(tabs)/view-breakdown.tsx
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const WITHDRAWAL_DATE = new Date('2026-03-29T00:00:00');

function useCountdown(target: Date) {
    const calc = () => {
        const diff = target.getTime() - Date.now();
        if (diff <= 0) return { days: 0, hrs: 0, mins: 0 };
        return {
            days: Math.floor(diff / (1000 * 60 * 60 * 24)),
            hrs: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
            mins: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        };
    };
    const [time, setTime] = useState(calc());
    useEffect(() => {
        const t = setInterval(() => setTime(calc()), 60000);
        return () => clearInterval(t);
    }, []);
    return time;
}

const CATEGORIES = [
    { id: 'views', amount: '$310.00', label: 'Views', sub: 'Earnings from content views.', full: true },
    { id: 'upload', amount: '$9.7', label: 'Upload Bonus', sub: 'Rewards for uploads', full: false },
    { id: 'quizzes', amount: '$18.4', label: 'Quizzes', sub: 'Earnings from quizzes.', full: false },
    { id: 'referrals', amount: '$29.6', label: 'Referrals', sub: 'Bonuses from referrals', full: false },
    { id: 'gifts', amount: '$12.8', label: 'Gifts', sub: 'Gifts from other users.', full: false },
];

export default function ViewBreakdownScreen() {
    const { days, hrs, mins } = useCountdown(WITHDRAWAL_DATE);

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>

                {/* ── Purple top section with back button inside ── */}
                <View style={styles.topSection}>
                    {/* Back button inside the purple section */}
                    <TouchableOpacity
                        style={styles.backBtn}
                        onPress={() => router.back()}
                    >
                        <Text style={styles.backIcon}>‹</Text>
                    </TouchableOpacity>

                    {/* Currency + balance */}
                    <TouchableOpacity style={styles.currencyPill}>
                        <Text style={styles.currencyFlag}>🇺🇸</Text>
                        <Text style={styles.currencyText}>US Dollar</Text>
                        <Text style={styles.currencyArrow}>▾</Text>
                    </TouchableOpacity>

                    <Text style={styles.balanceAmount}>$380.50</Text>
                    <Text style={styles.balanceLabel}>Available Balance</Text>
                </View>

                {/* ── Withdrawal date + countdown ── */}
                <View style={styles.withdrawalRow}>
                    <View>
                        <Text style={styles.withdrawalLabel}>Next Withdrawal Date</Text>
                        <Text style={styles.withdrawalDate}>29th March, 2026</Text>
                    </View>
                    <View style={styles.countdownSection}>
                        <Text style={styles.countdownLabel}>Time remaining</Text>
                        <View style={styles.countdownUnits}>
                            <CountdownUnit value={days} label="Days" />
                            <CountdownUnit value={hrs} label="Hrs" />
                            <CountdownUnit value={mins} label="Mins" />
                        </View>
                    </View>
                </View>

                {/* ── Category Earnings Breakdown pill ── */}
                <View style={styles.breakdownHeader}>
                    <Text style={styles.breakdownHeaderText}>Category Earnings Breakdown</Text>
                </View>

                {/* ── Grid ── */}
                <View style={styles.grid}>
                    {/* Views — full width */}
                    <TouchableOpacity style={styles.cardFull} activeOpacity={0.8}>
                        <View style={styles.cardContent}>
                            <Text style={styles.cardAmount}>{CATEGORIES[0].amount}</Text>
                            <Text style={styles.cardLabel}>{CATEGORIES[0].label}</Text>
                            <Text style={styles.cardSub}>{CATEGORIES[0].sub}</Text>
                        </View>
                        <Text style={styles.cardArrow}>›</Text>
                    </TouchableOpacity>

                    {/* 2-column rows */}
                    <View style={styles.gridRow}>
                        {CATEGORIES.slice(1, 3).map(cat => (
                            <View key={cat.id} style={styles.cardHalf}>
                                <Text style={styles.cardAmount}>{cat.amount}</Text>
                                <Text style={styles.cardLabel}>{cat.label}</Text>
                                <Text style={styles.cardSub}>{cat.sub}</Text>
                            </View>
                        ))}
                    </View>

                    <View style={styles.gridRow}>
                        {CATEGORIES.slice(3, 5).map(cat => (
                            <View key={cat.id} style={styles.cardHalf}>
                                <Text style={styles.cardAmount}>{cat.amount}</Text>
                                <Text style={styles.cardLabel}>{cat.label}</Text>
                                <Text style={styles.cardSub}>{cat.sub}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                <View style={styles.homeIndicator} />
            </ScrollView>
        </SafeAreaView>
    );
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
    return (
        <View style={styles.countdownUnit}>
            <Text style={styles.countdownValue}>{String(value).padStart(2, '0')}</Text>
            <Text style={styles.countdownUnitLabel}>{label}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F0F0F',
    },

    // Purple top section — back button lives here
    topSection: {
        backgroundColor: '#2D0A6B',
        paddingTop: Spacing.md,
        paddingBottom: Spacing.xl,
        paddingHorizontal: Spacing.lg,
        alignItems: 'center',
    },
    backBtn: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.15)',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'flex-start',          // left-aligned
        marginBottom: Spacing.lg,
    },
    backIcon: {
        color: '#fff',
        fontSize: 24,
        fontWeight: '300',
        lineHeight: 28,
        marginTop: -2,
    },
    currencyPill: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        backgroundColor: 'rgba(255,255,255,0.12)',
        paddingHorizontal: 14,
        paddingVertical: 7,
        borderRadius: Radius.full,
        marginBottom: Spacing.md,
    },
    currencyFlag: { fontSize: 16 },
    currencyText: { color: '#fff', fontSize: FontSizes.sm, fontWeight: '600' },
    currencyArrow: { color: 'rgba(255,255,255,0.65)', fontSize: 12 },
    balanceAmount: {
        color: '#fff',
        fontSize: 36,
        fontWeight: '800',
        letterSpacing: -0.5,
        marginBottom: 4,
    },
    balanceLabel: {
        color: 'rgba(255,255,255,0.65)',
        fontSize: FontSizes.sm,
    },

    // Withdrawal row
    withdrawalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.lg,
        backgroundColor: '#1A0A3A',
        marginBottom: Spacing.md,
    },
    withdrawalLabel: {
        color: 'rgba(255,255,255,0.55)',
        fontSize: FontSizes.xs,
        marginBottom: 4,
    },
    withdrawalDate: {
        color: '#fff',
        fontSize: FontSizes.md,
        fontWeight: '700',
    },
    countdownSection: { alignItems: 'flex-end' },
    countdownLabel: { color: 'rgba(255,255,255,0.55)', fontSize: FontSizes.xs, marginBottom: 4 },
    countdownUnits: { flexDirection: 'row', gap: 10 },
    countdownUnit: { alignItems: 'center' },
    countdownValue: { color: '#fff', fontSize: FontSizes.xl, fontWeight: '800', lineHeight: 26 },
    countdownUnitLabel: { color: 'rgba(255,255,255,0.55)', fontSize: 10 },

    // Breakdown header pill
    breakdownHeader: {
        marginHorizontal: Spacing.lg,
        marginBottom: Spacing.lg,
        backgroundColor: 'rgba(167,139,250,0.18)',
        borderRadius: Radius.lg,
        paddingVertical: 14,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(167,139,250,0.25)',
    },
    breakdownHeaderText: {
        color: '#fff',
        fontSize: FontSizes.md,
        fontWeight: '700',
    },

    // Grid
    grid: {
        paddingHorizontal: Spacing.lg,
        gap: Spacing.md,
    },
    gridRow: {
        flexDirection: 'row',
        gap: Spacing.md,
    },
    cardFull: {
        backgroundColor: Colors.surface,
        borderRadius: Radius.lg,
        padding: Spacing.lg,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 0.5,
        borderColor: Colors.border,
    },
    cardContent: { flex: 1 },
    cardArrow: { color: Colors.textSecondary, fontSize: 22 },
    cardHalf: {
        flex: 1,
        backgroundColor: Colors.surface,
        borderRadius: Radius.lg,
        padding: Spacing.md,
        borderWidth: 0.5,
        borderColor: Colors.border,
    },
    cardAmount: { color: '#fff', fontSize: FontSizes.xl, fontWeight: '800', marginBottom: 3 },
    cardLabel: { color: Colors.textPrimary, fontSize: FontSizes.sm, fontWeight: '600', marginBottom: 2 },
    cardSub: { color: Colors.textSecondary, fontSize: FontSizes.xs, lineHeight: 15 },

    homeIndicator: {
        width: 134,
        height: 5,
        borderRadius: 3,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignSelf: 'center',
        marginTop: Spacing.xl,
        marginBottom: Spacing.xl,
    },
});