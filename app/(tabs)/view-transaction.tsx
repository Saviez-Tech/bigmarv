// app/(tabs)/view-transaction.tsx
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { router } from 'expo-router';
import React from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const TX = {
    id: '274927236329723',
    date: 'Feb 17th, 2026 | 11:23 am',
    recipientName: 'Dominic Evans Buchi',
    recipientBank: 'First Bank Nigeria',
    recipientAcc: '1029384756',
    amount: '$100',
    serviceFee: '$0.50',
    total: '$100.50',
};

const DETAIL_ROWS = [
    { label: 'Transaction ID:', value: TX.id, purple: false },
    { label: 'Transaction Date:', value: TX.date, purple: false },
    { label: 'Recipient Name:', value: TX.recipientName, purple: true },
    { label: 'Recipient Bank:', value: TX.recipientBank, purple: true },
    { label: 'Recipient Acc No:', value: TX.recipientAcc, purple: false },
    { label: 'Amount', value: TX.amount, purple: false },
    { label: 'Service Fee', value: TX.serviceFee, purple: false },
];

export default function ViewTransactionScreen() {
    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                    <Text style={styles.backIcon}>‹</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>View Transaction</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scroll}
            >
                {/* ── Badge sits above the card, overlapping its top edge ── */}
                <View style={styles.badgeWrapper}>
                    <View style={styles.badgeOuter}>
                        <View style={styles.badgeInner}>
                            <Text style={styles.badgeCheck}>✓</Text>
                        </View>
                    </View>
                </View>

                {/* ── Single card — contains everything ── */}
                <View style={styles.card}>

                    {/* Status text */}
                    <Text style={styles.successTitle}>Successful</Text>
                    <Text style={styles.successSub}>Transaction was completed successfully</Text>

                    {/* Amount */}
                    <View style={styles.amountRow}>
                        <Text style={styles.amountValue}>{TX.total}</Text>
                        <Text style={styles.amountCurrency}>USD</Text>
                    </View>

                    {/* Status pill */}
                    <View style={styles.statusPill}>
                        <Text style={styles.statusPillText}>Transactions Status: Completed</Text>
                    </View>

                    {/* Divider */}
                    <View style={styles.divider} />

                    {/* Transaction Details */}
                    <Text style={styles.detailsTitle}>Transaction Details</Text>
                    {DETAIL_ROWS.map((row, i) => (
                        <View
                            key={i}
                            style={[
                                styles.detailRow,
                                i === DETAIL_ROWS.length - 1 && { borderBottomWidth: 0 },
                            ]}
                        >
                            <Text style={styles.detailLabel}>{row.label}</Text>
                            <Text style={[
                                styles.detailValue,
                                row.purple && styles.detailValuePurple,
                            ]}>
                                {row.value}
                            </Text>
                        </View>
                    ))}
                </View>

                {/* Download Receipt button */}
                <TouchableOpacity style={styles.downloadBtn}>
                    <Text style={styles.downloadBtnText}>Download Receipt</Text>
                </TouchableOpacity>

                <View style={styles.homeIndicator} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1A0A35',
    },
    scroll: {
        paddingHorizontal: Spacing.lg,
        paddingBottom: Spacing.xxl,
        alignItems: 'center',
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
        backgroundColor: 'rgba(255,255,255,0.12)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    backIcon: {
        color: '#fff',
        fontSize: 24,
        fontWeight: '300',
        lineHeight: 28,
        marginTop: -2,
    },
    headerTitle: {
        color: '#fff',
        fontSize: FontSizes.lg,
        fontWeight: '700',
    },

    // Badge — overlaps top of card
    badgeWrapper: {
        zIndex: 10,
        marginBottom: -36, // pulls card up behind badge
        alignItems: 'center',
    },
    badgeOuter: {
        width: 76,
        height: 76,
        borderRadius: 38,
        backgroundColor: 'rgba(124,58,237,0.30)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    badgeInner: {
        width: 58,
        height: 58,
        borderRadius: 29,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: Colors.primaryLight,
    },
    badgeCheck: {
        color: '#fff',
        fontSize: 26,
        fontWeight: '800',
    },

    // Main card
    card: {
        width: '100%',
        backgroundColor: '#231640',
        borderRadius: 20,
        paddingTop: 48,   // space for badge overlap
        paddingHorizontal: Spacing.lg,
        paddingBottom: Spacing.xl,
        alignItems: 'center',
    },

    successTitle: {
        color: '#fff',
        fontSize: FontSizes.xl,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 5,
    },
    successSub: {
        color: 'rgba(255,255,255,0.55)',
        fontSize: FontSizes.sm,
        textAlign: 'center',
        marginBottom: Spacing.lg,
    },

    amountRow: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        gap: 4,
        marginBottom: Spacing.md,
    },
    amountValue: {
        color: '#fff',
        fontSize: 36,
        fontWeight: '800',
        letterSpacing: -0.5,
    },
    amountCurrency: {
        color: 'rgba(255,255,255,0.55)',
        fontSize: FontSizes.lg,
        fontWeight: '600',
        paddingBottom: 5,
    },

    statusPill: {
        backgroundColor: 'rgba(22,101,52,0.6)',
        borderWidth: 1,
        borderColor: '#166534',
        paddingHorizontal: Spacing.lg,
        paddingVertical: 8,
        borderRadius: Radius.md,
        marginBottom: Spacing.xl,
    },
    statusPillText: {
        color: '#4ADE80',
        fontSize: FontSizes.sm,
        fontWeight: '600',
    },

    divider: {
        width: '100%',
        height: 0.5,
        backgroundColor: 'rgba(255,255,255,0.10)',
        marginBottom: Spacing.lg,
    },

    detailsTitle: {
        color: '#fff',
        fontSize: FontSizes.md,
        fontWeight: '700',
        alignSelf: 'flex-start',
        marginBottom: Spacing.sm,
    },

    detailRow: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 9,
        borderBottomWidth: 0.5,
        borderBottomColor: 'rgba(255,255,255,0.07)',
    },
    detailLabel: {
        color: 'rgba(255,255,255,0.50)',
        fontSize: FontSizes.sm,
        flex: 1,
    },
    detailValue: {
        color: '#fff',
        fontSize: FontSizes.sm,
        fontWeight: '500',
        textAlign: 'right',
        flex: 1,
    },
    detailValuePurple: {
        color: Colors.primaryLight,
    },

    // Download button
    downloadBtn: {
        width: '100%',
        backgroundColor: Colors.primary,
        borderRadius: Radius.full,
        paddingVertical: 17,
        alignItems: 'center',
        marginTop: Spacing.xl,
        marginBottom: Spacing.lg,
    },
    downloadBtnText: {
        color: '#fff',
        fontSize: FontSizes.md,
        fontWeight: '700',
    },

    homeIndicator: {
        width: 134,
        height: 5,
        borderRadius: 3,
        backgroundColor: 'rgba(255,255,255,0.22)',
    },
});