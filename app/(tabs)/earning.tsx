// app/(tabs)/earning.tsx
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Svg, { Ellipse } from 'react-native-svg';

// ── Transaction data ──────────────────────────────────────
type TxStatus = 'Completed' | 'Failed' | 'Processing' | 'Pending';
type TxType = 'out' | 'in';

interface Transaction {
    id: string;
    type: TxType;
    title: string;
    date: string;
    amount: string;
    status: TxStatus;
}

const TRANSACTIONS: Transaction[] = [
    { id: '1', type: 'out', title: 'Transfer to DOMINIC EVANS BU...', date: 'Feb 12th, 11:23 am', amount: '-$50.00', status: 'Completed' },
    { id: '2', type: 'in', title: 'Transfer from EBUBE IDIKA', date: 'Feb 11th, 9:47 pm', amount: '+$50.00', status: 'Failed' },
    { id: '3', type: 'out', title: 'Transfer to DOMINIC EVANS BU...', date: 'Feb 12th, 11:23 am', amount: '-$50.00', status: 'Processing' },
    { id: '4', type: 'in', title: 'Transfer from EBUBE IDIKA', date: 'Feb 11th, 9:47 pm', amount: '+$50.00', status: 'Pending' },
    { id: '5', type: 'out', title: 'Transfer to DOMINIC EVANS BU...', date: 'Feb 12th, 11:23 am', amount: '-$50.00', status: 'Completed' },
    { id: '6', type: 'in', title: 'Transfer from EBUBE IDIKA', date: 'Feb 11th, 9:47 pm', amount: '+$50.00', status: 'Completed' },
];

const STATUS_COLORS: Record<TxStatus, { bg: string; text: string }> = {
    Completed: { bg: '#166534', text: '#4ADE80' },
    Failed: { bg: '#7F1D1D', text: '#F87171' },
    Processing: { bg: '#7C2D12', text: '#FB923C' },
    Pending: { bg: '#4C1D95', text: '#C4B5FD' },
};

export default function EarningScreen() {
    const [historyExpanded, setHistoryExpanded] = useState(true);

    return (
        <SafeAreaView style={styles.container}>
            {/* ── Header ── */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                    <Text style={styles.backIcon}>‹</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Earnings & Monetization</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

                {/* ── Balance Card ── */}
                <View style={styles.balanceCard}>
                    {/* Decorative arc lines */}
                    <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
                        <Svg width="100%" height="100%" viewBox="0 0 340 140">
                            <Ellipse cx="280" cy="30" rx="120" ry="120" stroke="rgba(255,255,255,0.08)" strokeWidth="1" fill="none" />
                            <Ellipse cx="280" cy="30" rx="90" ry="90" stroke="rgba(255,255,255,0.06)" strokeWidth="1" fill="none" />
                            <Ellipse cx="280" cy="30" rx="60" ry="60" stroke="rgba(255,255,255,0.05)" strokeWidth="1" fill="none" />
                        </Svg>
                    </View>

                    {/* Top row */}
                    <View style={styles.cardTopRow}>
                        <Text style={styles.balanceLabel}>Available Balance</Text>
                        <TouchableOpacity style={styles.currencyPill}>
                            <Text style={styles.currencyFlag}>🇺🇸</Text>
                            <Text style={styles.currencyText}>USD</Text>
                            <Text style={styles.currencyArrow}>▾</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Amount */}
                    <Text style={styles.balanceAmount}>$380.50</Text>

                    {/* Buttons */}
                    <View style={styles.cardButtons}>
                        <TouchableOpacity style={styles.withdrawBtn}>
                            <Text style={styles.withdrawBtnText}>Withdraw</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.breakdownBtn}
                            onPress={() => router.push('/(tabs)/view-breakdown')}
                        >
                            <Text style={styles.breakdownBtnText}>View Breakdown →</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* ── Transaction History ── */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Transaction History</Text>
                    <TouchableOpacity onPress={() => setHistoryExpanded(e => !e)}>
                        <Text style={styles.collapseIcon}>{historyExpanded ? '∧' : '∨'}</Text>
                    </TouchableOpacity>
                </View>

                {historyExpanded && (
                    <View style={styles.txList}>
                        {TRANSACTIONS.map(tx => (
                            <TouchableOpacity
                                key={tx.id}
                                style={styles.txRow}
                                onPress={() => router.push('/(tabs)/view-transaction')}
                                activeOpacity={0.75}
                            >
                                {/* Direction icon */}
                                <View style={styles.txIconCircle}>
                                    <Text style={styles.txIconArrow}>{tx.type === 'out' ? '↑' : '↓'}</Text>
                                </View>

                                {/* Title + date */}
                                <View style={styles.txInfo}>
                                    <Text style={styles.txTitle} numberOfLines={1}>{tx.title}</Text>
                                    <Text style={styles.txDate}>{tx.date}</Text>
                                </View>

                                {/* Amount + status */}
                                <View style={styles.txRight}>
                                    <Text style={[
                                        styles.txAmount,
                                        { color: tx.type === 'out' ? '#F87171' : '#4ADE80' },
                                    ]}>
                                        {tx.amount}
                                    </Text>
                                    <View style={[
                                        styles.statusBadge,
                                        { backgroundColor: STATUS_COLORS[tx.status].bg },
                                    ]}>
                                        <Text style={[
                                            styles.statusText,
                                            { color: STATUS_COLORS[tx.status].text },
                                        ]}>
                                            {tx.status}
                                        </Text>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F0F0F',
    },
    scroll: {
        paddingHorizontal: Spacing.lg,
        paddingBottom: 100,
    },

    // Header
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.lg,
        paddingVertical: 12,
    },
    backBtn: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: Colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
    },
    backIcon: {
        color: Colors.textPrimary,
        fontSize: 24,
        fontWeight: '300',
        lineHeight: 28,
        marginTop: -2,
    },
    headerTitle: {
        color: Colors.textPrimary,
        fontSize: FontSizes.lg,
        fontWeight: '700',
    },

    // Balance card
    balanceCard: {
        borderRadius: 20,
        padding: Spacing.lg,
        marginBottom: Spacing.xl,
        overflow: 'hidden',
        // Purple gradient background
        backgroundColor: '#5B21B6',
        // Simulated gradient using a secondary overlay done in-card
        backgroundImage: undefined,
        // We layer the gradient via a LinearGradient wrapper instead
    },
    cardTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.xs,
    },
    balanceLabel: {
        color: 'rgba(255,255,255,0.80)',
        fontSize: FontSizes.sm,
        fontWeight: '500',
    },
    currencyPill: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: 'rgba(255,255,255,0.15)',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: Radius.full,
    },
    currencyFlag: { fontSize: 14 },
    currencyText: { color: '#fff', fontSize: FontSizes.sm, fontWeight: '600' },
    currencyArrow: { color: 'rgba(255,255,255,0.7)', fontSize: 11 },
    balanceAmount: {
        color: '#FFFFFF',
        fontSize: 38,
        fontWeight: '800',
        marginBottom: Spacing.lg,
        letterSpacing: -0.5,
    },
    cardButtons: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.lg,
    },
    withdrawBtn: {
        backgroundColor: '#22C55E',
        paddingHorizontal: Spacing.xl,
        paddingVertical: 12,
        borderRadius: Radius.full,
    },
    withdrawBtnText: {
        color: '#fff',
        fontSize: FontSizes.md,
        fontWeight: '700',
    },
    breakdownBtn: {
        paddingVertical: 12,
    },
    breakdownBtnText: {
        color: '#FFFFFF',
        fontSize: FontSizes.md,
        fontWeight: '500',
    },

    // Section header
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: Spacing.lg,
    },
    sectionTitle: {
        color: Colors.textPrimary,
        fontSize: FontSizes.lg,
        fontWeight: '700',
    },
    collapseIcon: {
        color: Colors.textSecondary,
        fontSize: 18,
    },

    // Transactions
    txList: { gap: 4 },
    txRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        gap: Spacing.md,
        borderBottomWidth: 0.5,
        borderBottomColor: Colors.border,
    },
    txIconCircle: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: 'rgba(124,58,237,0.15)',
        borderWidth: 1,
        borderColor: 'rgba(124,58,237,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    txIconArrow: {
        color: Colors.primary,
        fontSize: 18,
        fontWeight: '700',
    },
    txInfo: { flex: 1 },
    txTitle: {
        color: Colors.textPrimary,
        fontSize: FontSizes.sm,
        fontWeight: '600',
        marginBottom: 3,
    },
    txDate: {
        color: Colors.textSecondary,
        fontSize: FontSizes.xs,
    },
    txRight: { alignItems: 'flex-end', gap: 4 },
    txAmount: {
        fontSize: FontSizes.md,
        fontWeight: '700',
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 6,
    },
    statusText: {
        fontSize: FontSizes.xs,
        fontWeight: '600',
    },
});