// app/(tabs)/earning.tsx
import { BalanceCard } from '@/components/earnings/BalanceCard';
import { Colors } from '@/constants/Colors';
import { FontSizes, Spacing } from '@/constants/theme';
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

type TxStatus = 'Completed' | 'Failed' | 'Processing' | 'Pending';
type TxType = 'out' | 'in';

interface Transaction {
    id: string; type: TxType; title: string;
    date: string; amount: string; status: TxStatus;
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
    const [expanded, setExpanded] = useState(true);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                    <Text style={styles.backIcon}>‹</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Earnings & Monetization</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

                {/* Balance card — buttons inside, USD pill dark */}
                <BalanceCard
                    showActions
                    onWithdraw={() => router.push('/(tabs)/withdraw')}
                    onViewBreakdown={() => router.push('/(tabs)/view-breakdown')}
                />

                {/* Transaction History */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Transaction History</Text>
                    <TouchableOpacity onPress={() => setExpanded(e => !e)}>
                        <Text style={styles.collapseIcon}>{expanded ? '∧' : '∨'}</Text>
                    </TouchableOpacity>
                </View>

                {expanded && (
                    <View style={styles.txList}>
                        {TRANSACTIONS.map(tx => (
                            <TouchableOpacity
                                key={tx.id}
                                style={styles.txRow}
                                onPress={() => router.push('/(tabs)/view-transaction')}
                                activeOpacity={0.75}
                            >
                                <View style={styles.txIconCircle}>
                                    <Text style={styles.txIconArrow}>{tx.type === 'out' ? '↑' : '↓'}</Text>
                                </View>
                                <View style={styles.txInfo}>
                                    <Text style={styles.txTitle} numberOfLines={1}>{tx.title}</Text>
                                    <Text style={styles.txDate}>{tx.date}</Text>
                                </View>
                                <View style={styles.txRight}>
                                    <Text style={[styles.txAmount, { color: tx.type === 'out' ? '#F87171' : '#4ADE80' }]}>
                                        {tx.amount}
                                    </Text>
                                    <View style={[styles.statusBadge, { backgroundColor: STATUS_COLORS[tx.status].bg }]}>
                                        <Text style={[styles.statusText, { color: STATUS_COLORS[tx.status].text }]}>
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
    container: { flex: 1, backgroundColor: '#0F0F0F' },
    scroll: { paddingHorizontal: Spacing.lg, paddingBottom: 100 },
    header: {
        flexDirection: 'row', alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.lg, paddingVertical: 12,
    },
    backBtn: {
        width: 40, height: 40, borderRadius: 12,
        backgroundColor: Colors.surface,
        justifyContent: 'center', alignItems: 'center',
    },
    backIcon: { color: Colors.textPrimary, fontSize: 24, fontWeight: '300', lineHeight: 28, marginTop: -2 },
    headerTitle: { color: Colors.textPrimary, fontSize: FontSizes.lg, fontWeight: '700' },
    sectionHeader: {
        flexDirection: 'row', alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: Spacing.xl, marginBottom: Spacing.lg,
    },
    sectionTitle: { color: Colors.textPrimary, fontSize: FontSizes.lg, fontWeight: '700' },
    collapseIcon: { color: Colors.textSecondary, fontSize: 18 },
    txList: { gap: 4 },
    txRow: {
        flexDirection: 'row', alignItems: 'center',
        paddingVertical: 14, gap: Spacing.md,
        borderBottomWidth: 0.5, borderBottomColor: Colors.border,
    },
    txIconCircle: {
        width: 42, height: 42, borderRadius: 21,
        backgroundColor: 'rgba(124,58,237,0.15)',
        borderWidth: 1, borderColor: 'rgba(124,58,237,0.3)',
        justifyContent: 'center', alignItems: 'center',
    },
    txIconArrow: { color: Colors.primary, fontSize: 18, fontWeight: '700' },
    txInfo: { flex: 1 },
    txTitle: { color: Colors.textPrimary, fontSize: FontSizes.sm, fontWeight: '600', marginBottom: 3 },
    txDate: { color: Colors.textSecondary, fontSize: FontSizes.xs },
    txRight: { alignItems: 'flex-end', gap: 4 },
    txAmount: { fontSize: FontSizes.md, fontWeight: '700' },
    statusBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
    statusText: { fontSize: FontSizes.xs, fontWeight: '600' },
});