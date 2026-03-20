// app/(tabs)/confirm-withdrawal.tsx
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
import Svg, { Path } from 'react-native-svg';

export default function ConfirmWithdrawalScreen() {
    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                    <Text style={styles.backIcon}>‹</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Confirm Withdrawal</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scroll}
            >
                {/* Upload arrow icon — outside the card, above it */}
                <View style={styles.iconWrapper}>
                    <View style={styles.iconCircle}>
                        <Svg width={26} height={26} viewBox="0 0 24 24" fill="none">
                            <Path
                                d="M12 19V5M5 12l7-7 7 7"
                                stroke="#fff" strokeWidth={2.2}
                                strokeLinecap="round" strokeLinejoin="round"
                            />
                        </Svg>
                    </View>
                </View>

                {/* Single card — contains everything */}
                <View style={styles.card}>
                    <Text style={styles.reviewTitle}>Review Withdrawal Details</Text>
                    <Text style={styles.reviewSub}>
                        BigMarv Inc. is not responsible for errors or loss{'\n'}
                        caused by incorrect withdrawal details provided by{'\n'}
                        users.
                    </Text>

                    {/* Pending status pill */}
                    <View style={styles.pendingPill}>
                        <Text style={styles.pendingText}>Transactions Status: Pending</Text>
                    </View>

                    {/* Account section */}
                    <Text style={styles.sectionLabel}>Account</Text>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Recipient Name:</Text>
                        <Text style={styles.detailValuePurple}>Dominic Evans Buchi</Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Recipient Bank:</Text>
                        <Text style={styles.detailValuePurple}>First Bank Nigeria</Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Recipient Acc No:</Text>
                        <Text style={styles.detailValue}>1029384756</Text>
                    </View>

                    {/* Amount section */}
                    <Text style={[styles.sectionLabel, { marginTop: Spacing.md }]}>Amount</Text>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Amount</Text>
                        <Text style={styles.detailValue}>$100</Text>
                    </View>
                    <View style={[styles.detailRow, { borderBottomWidth: 0 }]}>
                        <Text style={styles.detailLabel}>Service Fee</Text>
                        <Text style={styles.detailValue}>$0.50</Text>
                    </View>

                    {/* Total */}
                    <View style={styles.totalRow}>
                        <Text style={styles.totalAmount}>$100.50</Text>
                        <Text style={styles.totalCurrency}>USD</Text>
                    </View>
                </View>

                {/* Confirm button — outside card */}
                <TouchableOpacity
                    style={styles.confirmBtn}
                    onPress={() => router.push('/(tabs)/withdrawal-success')}
                >
                    <Text style={styles.confirmBtnText}>Confirm Withdrawal</Text>
                </TouchableOpacity>

                <View style={styles.homeIndicator} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0F0F0F' },
    scroll: {
        paddingHorizontal: Spacing.lg,
        paddingBottom: 100,
        alignItems: 'center',
    },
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

    // Upload icon — above card
    iconWrapper: { marginTop: Spacing.lg, marginBottom: Spacing.lg },
    iconCircle: {
        width: 56, height: 56, borderRadius: 28,
        backgroundColor: 'rgba(124,58,237,0.35)',
        borderWidth: 1.5, borderColor: Colors.primaryLight,
        justifyContent: 'center', alignItems: 'center',
    },

    // Main card
    card: {
        width: '100%',
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 0.5,
        borderColor: Colors.border,
        padding: Spacing.lg,
        marginBottom: Spacing.xl,
    },
    reviewTitle: {
        color: Colors.textPrimary, fontSize: FontSizes.lg,
        fontWeight: '700', textAlign: 'center', marginBottom: Spacing.sm,
    },
    reviewSub: {
        color: Colors.textSecondary, fontSize: FontSizes.xs,
        textAlign: 'center', lineHeight: 17, marginBottom: Spacing.lg,
    },

    // Pending pill
    pendingPill: {
        backgroundColor: 'rgba(124,45,12,0.45)',
        borderWidth: 1, borderColor: '#92400E',
        paddingHorizontal: Spacing.lg, paddingVertical: 8,
        borderRadius: Radius.md, alignSelf: 'center',
        marginBottom: Spacing.lg,
    },
    pendingText: { color: '#FB923C', fontSize: FontSizes.sm, fontWeight: '600' },

    // Detail rows
    sectionLabel: {
        color: Colors.textPrimary, fontSize: FontSizes.sm,
        fontWeight: '700', marginBottom: Spacing.xs,
    },
    detailRow: {
        flexDirection: 'row', justifyContent: 'space-between',
        alignItems: 'center', paddingVertical: 8,
        borderBottomWidth: 0.5, borderBottomColor: 'rgba(255,255,255,0.07)',
    },
    detailLabel: { color: Colors.textSecondary, fontSize: FontSizes.sm, flex: 1 },
    detailValue: { color: Colors.textPrimary, fontSize: FontSizes.sm, fontWeight: '500', textAlign: 'right' },
    detailValuePurple: { color: Colors.primaryLight, fontSize: FontSizes.sm, fontWeight: '500', textAlign: 'right' },

    // Total inside card
    totalRow: {
        flexDirection: 'row', alignItems: 'flex-end',
        gap: 4, marginTop: Spacing.lg,
    },
    totalAmount: { color: '#fff', fontSize: 32, fontWeight: '800', letterSpacing: -0.5 },
    totalCurrency: { color: 'rgba(255,255,255,0.55)', fontSize: FontSizes.lg, fontWeight: '600', paddingBottom: 4 },

    // Confirm button
    confirmBtn: {
        width: '100%', backgroundColor: Colors.primary,
        borderRadius: Radius.full, paddingVertical: 17, alignItems: 'center',
    },
    confirmBtnText: { color: '#fff', fontSize: FontSizes.md, fontWeight: '700' },

    homeIndicator: {
        width: 134, height: 5, borderRadius: 3,
        backgroundColor: Colors.border, marginTop: Spacing.xl,
    },
});