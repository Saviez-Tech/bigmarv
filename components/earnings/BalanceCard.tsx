// components/earnings/BalanceCard.tsx
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface Props {
    onWithdraw?: () => void;
    onViewBreakdown?: () => void;
    showActions?: boolean; // true on earning screen, false on withdraw screen
}

export const BalanceCard: React.FC<Props> = ({
    onWithdraw,
    onViewBreakdown,
    showActions = false,
}) => {
    return (
        <LinearGradient
            colors={['#7C3AED', '#6D28D9', '#4F46E5', '#3B82F6']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.card}
        >
            {/* Faded D logo — large, left side, very low opacity */}
            <Text style={styles.fadedLogo}>D</Text>

            {/* Top row: Available Balance label LEFT, USD pill RIGHT */}
            <View style={styles.topRow}>
                <Text style={styles.balanceLabel}>Available Balance</Text>
                {showActions && (
                    <TouchableOpacity style={styles.currencyPill}>
                        <Text style={styles.currencyFlag}>🇺🇸</Text>
                        <Text style={styles.currencyText}>USD</Text>
                        <Text style={styles.currencyArrow}>▾</Text>
                    </TouchableOpacity>
                )}
            </View>

            {/* Amount */}
            <Text style={styles.balanceAmount}>$380.50</Text>

            {/* Minimum withdrawal */}
            <Text style={styles.minWithdrawal}>Minimum Withdrawal: $30</Text>

            {/* Buttons — INSIDE the card, only on earning screen */}
            {showActions && (
                <View style={styles.cardButtons}>
                    <TouchableOpacity style={styles.withdrawBtn} onPress={onWithdraw}>
                        <Text style={styles.withdrawBtnText}>Withdraw</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.breakdownBtn} onPress={onViewBreakdown}>
                        <Text style={styles.breakdownBtnText}>View Breakdown →</Text>
                    </TouchableOpacity>
                </View>
            )}
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    card: {
        borderRadius: Radius.lg,
        padding: Spacing.lg,
        overflow: 'hidden',
        position: 'relative',
    },
    fadedLogo: {
        position: 'absolute',
        left: 8,
        top: '10%',
        fontSize: 100,
        fontWeight: '900',
        color: 'rgba(255,255,255,0.10)',
        letterSpacing: -4,
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    balanceLabel: {
        color: 'rgba(255,255,255,0.80)',
        fontSize: FontSizes.sm,
        fontWeight: '500',
    },
    // USD pill — dark background, NOT white
    currencyPill: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: 'rgba(0,0,0,0.30)',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: Radius.full,
    },
    currencyFlag: { fontSize: 13 },
    currencyText: { color: '#fff', fontSize: FontSizes.xs, fontWeight: '600' },
    currencyArrow: { color: 'rgba(255,255,255,0.7)', fontSize: 10 },
    balanceAmount: {
        color: '#FFFFFF',
        fontSize: 34,
        fontWeight: '800',
        letterSpacing: -0.5,
        marginBottom: 2,
    },
    minWithdrawal: {
        color: 'rgba(255,255,255,0.55)',
        fontSize: FontSizes.xs,
        marginBottom: Spacing.lg,
    },
    // Buttons inside the card
    cardButtons: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.lg,
        marginTop: 4,
    },
    withdrawBtn: {
        backgroundColor: '#22C55E',
        paddingHorizontal: Spacing.xl,
        paddingVertical: 11,
        borderRadius: Radius.full,
    },
    withdrawBtnText: {
        color: '#fff',
        fontSize: FontSizes.md,
        fontWeight: '700',
    },
    breakdownBtn: {
        paddingVertical: 11,
    },
    breakdownBtnText: {
        color: '#FFFFFF',
        fontSize: FontSizes.sm,
        fontWeight: '500',
    },
});