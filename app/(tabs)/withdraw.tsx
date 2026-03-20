// app/(tabs)/withdraw.tsx
import { BalanceCard } from '@/components/earnings/BalanceCard';
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    KeyboardAvoidingView,
    Modal,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from 'react-native';

const { height: SCREEN_H } = Dimensions.get('window');
const QUICK_AMOUNTS = ['$30', '$50', '$100', '$150', '$200', '$400'];

interface BankAccount {
    id: string;
    name: string;
    bank: string;
    bankColor: string;
    bankInitial: string;
}

const DUMMY_ACCOUNTS: BankAccount[] = [
    { id: '1', name: 'Dominic Evans Buchi', bank: 'First Bank Nigeria', bankColor: '#EF4444', bankInitial: 'GTC' },
    { id: '2', name: 'Dominic Evans Buchi', bank: 'Moniepoint MFB Nigeria', bankColor: '#3B82F6', bankInitial: 'M' },
];

const BANKS = ['Select Bank', 'First Bank Nigeria', 'Access Bank', 'GTBank', 'Zenith Bank', 'UBA', 'Moniepoint MFB Nigeria', 'OPay', 'Kuda Bank'];

export default function WithdrawScreen() {
    const [amount, setAmount] = useState('');
    const [selectedAcc, setSelectedAcc] = useState<string | null>(null);

    // Bottom sheet: account selector
    const [showAccSheet, setShowAccSheet] = useState(false);
    // Bottom sheet: add bank account
    const [showAddBank, setShowAddBank] = useState(false);

    // Add bank form
    const [selectedBank, setSelectedBank] = useState('Select Bank');
    const [showBankList, setShowBankList] = useState(false);
    const [accNumber, setAccNumber] = useState('');
    const [accName, setAccName] = useState('');

    const accSheetAnim = useRef(new Animated.Value(SCREEN_H)).current;
    const addBankAnim = useRef(new Animated.Value(SCREEN_H)).current;

    const openSheet = (anim: Animated.Value) => {
        Animated.spring(anim, { toValue: 0, tension: 65, friction: 12, useNativeDriver: true }).start();
    };
    const closeSheet = (anim: Animated.Value, cb: () => void) => {
        Animated.timing(anim, { toValue: SCREEN_H, duration: 250, useNativeDriver: true }).start(cb);
    };

    const handleOpenAccSheet = () => {
        setShowAccSheet(true);
        setTimeout(() => openSheet(accSheetAnim), 10);
    };
    const handleCloseAccSheet = () => closeSheet(accSheetAnim, () => setShowAccSheet(false));

    const handleOpenAddBank = () => {
        setShowAddBank(true);
        setTimeout(() => openSheet(addBankAnim), 10);
    };
    const handleCloseAddBank = () => closeSheet(addBankAnim, () => setShowAddBank(false));

    const handleAccNumber = (v: string) => {
        setAccNumber(v);
        setAccName(v.length === 10 ? 'DOMINIC EVANS BUCHI' : '');
    };

    const handleConfirmBank = () => {
        handleCloseAddBank();
    };

    const handleWithdraw = () => {
        if (!amount || !selectedAcc) return;
        router.push('/(tabs)/confirm-withdrawal');
    };

    const selectedAccObj = DUMMY_ACCOUNTS.find(a => a.id === selectedAcc);

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                    <Text style={styles.backIcon}>‹</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Withdraw Earnings</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
                {/* Balance card — no actions, just shows balance */}
                <BalanceCard showActions={false} />

                {/* How to Earn More */}
                <TouchableOpacity style={styles.howToEarnRow}>
                    <Text style={styles.howToEarnText}>How to Earn More →</Text>
                </TouchableOpacity>

                {/* Dark divider */}
                <View style={styles.dividerSection} />

                {/* Amount */}
                <Text style={styles.sectionLabel}>Amount</Text>
                <View style={styles.amountInputRow}>
                    <TextInput
                        style={styles.amountInput}
                        placeholder="Enter Amount to Withdraw"
                        placeholderTextColor={Colors.textPlaceholder}
                        value={amount}
                        onChangeText={setAmount}
                        keyboardType="numeric"
                    />
                    <TouchableOpacity style={styles.maxBtn} onPress={() => setAmount('380.50')}>
                        <Text style={styles.maxBtnText}>Max</Text>
                    </TouchableOpacity>
                </View>

                {/* Quick amount pills — 3 per row */}
                <View style={styles.quickGrid}>
                    {QUICK_AMOUNTS.map(a => {
                        const val = a.replace('$', '');
                        const active = amount === val;
                        return (
                            <TouchableOpacity
                                key={a}
                                style={[styles.quickPill, active && styles.quickPillActive]}
                                onPress={() => setAmount(val)}
                            >
                                <Text style={[styles.quickPillText, active && styles.quickPillTextActive]}>{a}</Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {/* Choose Withdrawal Account */}
                <Text style={styles.sectionLabel}>Choose Withdrawal Account</Text>
                <TouchableOpacity style={styles.accountDropdown} onPress={handleOpenAccSheet}>
                    <Text style={[
                        styles.accountDropdownText,
                        selectedAccObj && styles.accountDropdownTextSelected,
                    ]}>
                        {selectedAccObj ? selectedAccObj.name : 'Select Bank Account'}
                    </Text>
                    <Text style={styles.dropdownArrow}>▾</Text>
                </TouchableOpacity>

                <View style={{ height: Spacing.xxl }} />

                {/* Withdraw button */}
                <TouchableOpacity
                    style={[styles.withdrawBtn, (!amount || !selectedAcc) && styles.withdrawBtnDisabled]}
                    onPress={handleWithdraw}
                >
                    <Text style={styles.withdrawBtnText}>Withdraw</Text>
                </TouchableOpacity>

                <View style={styles.homeIndicator} />
            </ScrollView>

            {/* ── Account selection bottom sheet ── */}
            {showAccSheet && (
                <Modal transparent animationType="none" onRequestClose={handleCloseAccSheet} statusBarTranslucent>
                    <TouchableWithoutFeedback onPress={handleCloseAccSheet}>
                        <View style={styles.modalBackdrop} />
                    </TouchableWithoutFeedback>
                    <Animated.View style={[styles.bottomSheet, { transform: [{ translateY: accSheetAnim }] }]}>
                        <View style={styles.sheetHandle} />
                        <Text style={styles.sheetTitle}>Select Bank Account</Text>

                        {DUMMY_ACCOUNTS.map(acc => (
                            <TouchableOpacity
                                key={acc.id}
                                style={styles.accRow}
                                onPress={() => { setSelectedAcc(acc.id); handleCloseAccSheet(); }}
                            >
                                {/* Radio */}
                                <View style={[styles.radioOuter, selectedAcc === acc.id && styles.radioActive]}>
                                    {selectedAcc === acc.id && <View style={styles.radioInner} />}
                                </View>

                                {/* Bank logo icon */}
                                <View style={[styles.bankIcon, { backgroundColor: acc.bankColor }]}>
                                    <Text style={styles.bankIconText}>{acc.bankInitial}</Text>
                                </View>

                                {/* Name + bank */}
                                <View style={styles.accInfo}>
                                    <Text style={styles.accName}>{acc.name}</Text>
                                    <Text style={styles.accBank}>{acc.bank}</Text>
                                </View>

                                {/* Delete */}
                                <TouchableOpacity style={styles.deleteBtn}>
                                    <Text style={styles.deleteIcon}>🗑</Text>
                                </TouchableOpacity>
                            </TouchableOpacity>
                        ))}

                        {/* Add Bank Account */}
                        <TouchableOpacity
                            style={styles.addBankRow}
                            onPress={() => { handleCloseAccSheet(); setTimeout(() => handleOpenAddBank(), 300); }}
                        >
                            <Text style={styles.addBankText}>+ Add Bank Account</Text>
                        </TouchableOpacity>
                    </Animated.View>
                </Modal>
            )}

            {/* ── Add Bank Account bottom sheet ── */}
            {showAddBank && (
                <Modal transparent animationType="none" onRequestClose={handleCloseAddBank} statusBarTranslucent>
                    <TouchableWithoutFeedback onPress={handleCloseAddBank}>
                        <View style={styles.modalBackdrop} />
                    </TouchableWithoutFeedback>
                    <KeyboardAvoidingView
                        style={styles.addBankSheetWrapper}
                        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    >
                        <Animated.View style={[styles.addBankSheet, { transform: [{ translateY: addBankAnim }] }]}>
                            <View style={styles.sheetHandle} />
                            <Text style={styles.sheetTitle}>Add Bank Account</Text>

                            {/* Bank dropdown */}
                            <Text style={styles.fieldLabel}>Bank</Text>
                            <TouchableOpacity
                                style={styles.bankDropdown}
                                onPress={() => setShowBankList(v => !v)}
                            >
                                <Text style={[
                                    styles.bankDropdownText,
                                    selectedBank !== 'Select Bank' && styles.bankDropdownTextSelected,
                                ]}>
                                    {selectedBank}
                                </Text>
                                <Text style={styles.dropdownArrow}>▾</Text>
                            </TouchableOpacity>

                            {showBankList && (
                                <View style={styles.bankList}>
                                    <ScrollView style={{ maxHeight: 160 }}>
                                        {BANKS.slice(1).map(b => (
                                            <TouchableOpacity
                                                key={b}
                                                style={styles.bankListItem}
                                                onPress={() => { setSelectedBank(b); setShowBankList(false); }}
                                            >
                                                <Text style={styles.bankListItemText}>{b}</Text>
                                            </TouchableOpacity>
                                        ))}
                                    </ScrollView>
                                </View>
                            )}

                            {/* Account Number */}
                            <Text style={styles.fieldLabel}>Account Number</Text>
                            <TextInput
                                style={styles.accNumberInput}
                                placeholder="Account Number"
                                placeholderTextColor={Colors.textPlaceholder}
                                value={accNumber}
                                onChangeText={handleAccNumber}
                                keyboardType="number-pad"
                                maxLength={10}
                            />

                            {/* Auto-filled name */}
                            {accName !== '' && (
                                <View style={styles.namePill}>
                                    <Text style={styles.namePillText}>{accName}</Text>
                                </View>
                            )}

                            {/* Confirm */}
                            <TouchableOpacity
                                style={[
                                    styles.confirmBtn,
                                    !(selectedBank !== 'Select Bank' && accNumber.length === 10 && accName) && styles.confirmBtnDisabled,
                                ]}
                                onPress={handleConfirmBank}
                            >
                                <Text style={styles.confirmBtnText}>Confirm</Text>
                            </TouchableOpacity>
                        </Animated.View>
                    </KeyboardAvoidingView>
                </Modal>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#1A0A35' },
    scroll: { paddingHorizontal: Spacing.lg, paddingBottom: 120 },
    header: {
        flexDirection: 'row', alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.lg, paddingVertical: 12,
    },
    backBtn: {
        width: 40, height: 40, borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.12)',
        justifyContent: 'center', alignItems: 'center',
    },
    backIcon: { color: '#fff', fontSize: 24, fontWeight: '300', lineHeight: 28, marginTop: -2 },
    headerTitle: { color: '#fff', fontSize: FontSizes.lg, fontWeight: '700' },

    howToEarnRow: { paddingVertical: Spacing.sm },
    howToEarnText: { color: 'rgba(255,255,255,0.7)', fontSize: FontSizes.sm, fontWeight: '600' },

    dividerSection: {
        height: 12,
        backgroundColor: '#0F0F0F',
        marginHorizontal: -Spacing.lg,
        marginBottom: Spacing.lg,
    },

    sectionLabel: {
        color: Colors.textSecondary, fontSize: FontSizes.sm,
        fontWeight: '500', marginBottom: Spacing.sm,
    },
    amountInputRow: {
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: Colors.surface,
        borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border,
        paddingHorizontal: Spacing.md, marginBottom: Spacing.md,
    },
    amountInput: {
        flex: 1, color: Colors.textPrimary,
        fontSize: FontSizes.md, paddingVertical: 13,
    },
    maxBtn: {
        paddingHorizontal: 10, paddingVertical: 4,
        backgroundColor: 'rgba(124,58,237,0.15)', borderRadius: 6,
    },
    maxBtnText: { color: Colors.primary, fontSize: FontSizes.xs, fontWeight: '700' },

    quickGrid: {
        flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: Spacing.xl,
    },
    quickPill: {
        width: '31%',
        paddingVertical: 11,
        borderRadius: Radius.md,
        backgroundColor: 'rgba(124,58,237,0.12)',
        borderWidth: 1, borderColor: 'rgba(124,58,237,0.25)',
        alignItems: 'center',
    },
    quickPillActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
    quickPillText: { color: 'rgba(255,255,255,0.75)', fontSize: FontSizes.sm, fontWeight: '600' },
    quickPillTextActive: { color: '#fff' },

    accountDropdown: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        backgroundColor: Colors.surface, borderRadius: Radius.md,
        borderWidth: 1, borderColor: Colors.border,
        paddingHorizontal: Spacing.md, paddingVertical: 14,
    },
    accountDropdownText: { color: Colors.textPlaceholder, fontSize: FontSizes.md },
    accountDropdownTextSelected: { color: Colors.textPrimary },
    dropdownArrow: { color: Colors.textSecondary, fontSize: 14 },

    withdrawBtn: {
        backgroundColor: Colors.primary, borderRadius: Radius.full,
        paddingVertical: 16, alignItems: 'center',
    },
    withdrawBtnDisabled: { opacity: 0.5 },
    withdrawBtnText: { color: '#fff', fontSize: FontSizes.md, fontWeight: '700' },

    homeIndicator: {
        width: 134, height: 5, borderRadius: 3,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignSelf: 'center', marginTop: Spacing.xl,
    },

    // ── Bottom sheet shared ──
    modalBackdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.55)',
    },
    bottomSheet: {
        position: 'absolute',
        bottom: 0, left: 0, right: 0,
        backgroundColor: '#1C1030',
        borderTopLeftRadius: 24, borderTopRightRadius: 24,
        paddingHorizontal: Spacing.lg,
        paddingBottom: Platform.OS === 'ios' ? 36 : 24,
        paddingTop: 12,
    },
    sheetHandle: {
        width: 40, height: 4, borderRadius: 2,
        backgroundColor: 'rgba(255,255,255,0.25)',
        alignSelf: 'center', marginBottom: Spacing.lg,
    },
    sheetTitle: {
        color: '#fff', fontSize: FontSizes.md,
        fontWeight: '700', textAlign: 'center', marginBottom: Spacing.lg,
    },

    // Account rows
    accRow: {
        flexDirection: 'row', alignItems: 'center', gap: 12,
        paddingVertical: 14,
        borderBottomWidth: 0.5, borderBottomColor: 'rgba(255,255,255,0.08)',
    },
    radioOuter: {
        width: 20, height: 20, borderRadius: 10,
        borderWidth: 2, borderColor: Colors.border,
        justifyContent: 'center', alignItems: 'center',
    },
    radioActive: { borderColor: Colors.primary },
    radioInner: {
        width: 10, height: 10, borderRadius: 5,
        backgroundColor: Colors.primary,
    },
    bankIcon: {
        width: 36, height: 36, borderRadius: 8,
        justifyContent: 'center', alignItems: 'center',
    },
    bankIconText: { color: '#fff', fontSize: 10, fontWeight: '800' },
    accInfo: { flex: 1 },
    accName: { color: '#fff', fontSize: FontSizes.sm, fontWeight: '600' },
    accBank: { color: 'rgba(255,255,255,0.55)', fontSize: FontSizes.xs, marginTop: 2 },
    deleteBtn: { padding: 8 },
    deleteIcon: { fontSize: 16 },

    addBankRow: { paddingVertical: 16 },
    addBankText: { color: Colors.primary, fontSize: FontSizes.sm, fontWeight: '600' },

    // ── Add bank sheet ──
    addBankSheetWrapper: {
        position: 'absolute',
        bottom: 0, left: 0, right: 0,
    },
    addBankSheet: {
        backgroundColor: '#1C1030',
        borderTopLeftRadius: 24, borderTopRightRadius: 24,
        paddingHorizontal: Spacing.lg,
        paddingBottom: Platform.OS === 'ios' ? 36 : 24,
        paddingTop: 12,
    },
    fieldLabel: {
        color: 'rgba(255,255,255,0.60)', fontSize: FontSizes.sm,
        fontWeight: '500', marginBottom: Spacing.xs,
    },
    bankDropdown: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        backgroundColor: '#0F0F1A', borderRadius: Radius.md,
        borderWidth: 1, borderColor: Colors.border,
        paddingHorizontal: Spacing.md, paddingVertical: 13, marginBottom: Spacing.md,
    },
    bankDropdownText: { color: 'rgba(255,255,255,0.40)', fontSize: FontSizes.md },
    bankDropdownTextSelected: { color: '#fff' },
    bankList: {
        backgroundColor: '#0F0F1A', borderRadius: Radius.md,
        borderWidth: 1, borderColor: Colors.border,
        marginBottom: Spacing.md, overflow: 'hidden',
    },
    bankListItem: {
        paddingHorizontal: Spacing.md, paddingVertical: 12,
        borderBottomWidth: 0.5, borderBottomColor: Colors.border,
    },
    bankListItemText: { color: '#fff', fontSize: FontSizes.sm },
    accNumberInput: {
        backgroundColor: '#0F0F1A', borderRadius: Radius.md,
        borderWidth: 1, borderColor: Colors.border,
        color: '#fff', paddingHorizontal: Spacing.md,
        paddingVertical: 13, fontSize: FontSizes.md, marginBottom: Spacing.md,
    },
    namePill: {
        backgroundColor: Colors.primary, borderRadius: Radius.md,
        paddingVertical: 12, alignItems: 'center', marginBottom: Spacing.md,
    },
    namePillText: { color: '#fff', fontSize: FontSizes.sm, fontWeight: '700', letterSpacing: 0.5 },
    confirmBtn: {
        backgroundColor: Colors.primary, borderRadius: Radius.md,
        paddingVertical: 14, alignItems: 'center',
    },
    confirmBtnDisabled: { opacity: 0.4 },
    confirmBtnText: { color: '#fff', fontSize: FontSizes.md, fontWeight: '700' },
});