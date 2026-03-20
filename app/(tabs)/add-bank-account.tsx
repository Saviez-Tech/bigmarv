// app/(tabs)/add-bank-account.tsx
import { BalanceCard } from '@/components/earnings/BalanceCard';
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const BANKS = [
    'Select Bank',
    'First Bank Nigeria',
    'Access Bank',
    'GTBank',
    'Zenith Bank',
    'UBA',
    'Moniepoint MFB Nigeria',
    'OPay',
    'Kuda Bank',
];

export default function AddBankAccountScreen() {
    const [bank, setBank] = useState('Select Bank');
    const [accNumber, setAccNumber] = useState('');
    const [accName, setAccName] = useState('');
    const [showBanks, setShowBanks] = useState(false);

    // Simulate account name lookup
    const handleAccNumber = (v: string) => {
        setAccNumber(v);
        if (v.length === 10) {
            setAccName('DOMINIC EVANS BUCHI'); // simulate lookup
        } else {
            setAccName('');
        }
    };

    const canConfirm = bank !== 'Select Bank' && accNumber.length === 10 && accName;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                    <Text style={styles.backIcon}>‹</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Withdraw Earnings</Text>
                <View style={{ width: 40 }} />
            </View>

            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
                    <BalanceCard />

                    {/* Add Bank Account modal-like sheet */}
                    <View style={styles.sheet}>
                        <View style={styles.sheetHandle} />
                        <Text style={styles.sheetTitle}>Add Bank Account</Text>

                        {/* Bank dropdown */}
                        <Text style={styles.fieldLabel}>Bank</Text>
                        <TouchableOpacity
                            style={styles.dropdown}
                            onPress={() => setShowBanks(v => !v)}
                        >
                            <Text style={[
                                styles.dropdownText,
                                bank !== 'Select Bank' && styles.dropdownTextSelected,
                            ]}>
                                {bank}
                            </Text>
                            <Text style={styles.dropdownArrow}>▾</Text>
                        </TouchableOpacity>

                        {showBanks && (
                            <View style={styles.dropdownList}>
                                {BANKS.slice(1).map(b => (
                                    <TouchableOpacity
                                        key={b}
                                        style={styles.dropdownItem}
                                        onPress={() => { setBank(b); setShowBanks(false); }}
                                    >
                                        <Text style={styles.dropdownItemText}>{b}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}

                        {/* Account Number */}
                        <Text style={styles.fieldLabel}>Account Number</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="1029384756"
                            placeholderTextColor={Colors.textPlaceholder}
                            value={accNumber}
                            onChangeText={handleAccNumber}
                            keyboardType="number-pad"
                            maxLength={10}
                        />

                        {/* Auto-filled name */}
                        {accName !== '' && (
                            <View style={styles.namePill}>
                                <Text style={styles.nameText}>{accName}</Text>
                            </View>
                        )}

                        {/* Confirm */}
                        <TouchableOpacity
                            style={[styles.confirmBtn, !canConfirm && styles.confirmBtnDisabled]}
                            onPress={() => { if (canConfirm) router.back(); }}
                            disabled={!canConfirm}
                        >
                            <Text style={styles.confirmBtnText}>Confirm</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.homeIndicator} />
                </ScrollView>
            </KeyboardAvoidingView>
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
    sheet: {
        backgroundColor: Colors.surface,
        borderRadius: 20, padding: Spacing.lg,
        marginTop: Spacing.xl,
    },
    sheetHandle: {
        width: 40, height: 4, borderRadius: 2,
        backgroundColor: Colors.border,
        alignSelf: 'center', marginBottom: Spacing.lg,
    },
    sheetTitle: {
        color: Colors.textPrimary, fontSize: FontSizes.lg,
        fontWeight: '700', textAlign: 'center', marginBottom: Spacing.xl,
    },
    fieldLabel: {
        color: Colors.textSecondary, fontSize: FontSizes.sm,
        fontWeight: '500', marginBottom: Spacing.xs,
    },
    dropdown: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        backgroundColor: Colors.background, borderRadius: Radius.md,
        borderWidth: 1, borderColor: Colors.border,
        paddingHorizontal: Spacing.md, paddingVertical: 13, marginBottom: Spacing.md,
    },
    dropdownText: { color: Colors.textPlaceholder, fontSize: FontSizes.md },
    dropdownTextSelected: { color: Colors.textPrimary },
    dropdownArrow: { color: Colors.textSecondary, fontSize: 14 },
    dropdownList: {
        backgroundColor: Colors.surfaceElevated,
        borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border,
        marginBottom: Spacing.md, overflow: 'hidden',
    },
    dropdownItem: {
        paddingHorizontal: Spacing.md, paddingVertical: 12,
        borderBottomWidth: 0.5, borderBottomColor: Colors.border,
    },
    dropdownItemText: { color: Colors.textPrimary, fontSize: FontSizes.sm },
    input: {
        backgroundColor: Colors.background, borderRadius: Radius.md,
        borderWidth: 1, borderColor: Colors.border,
        color: Colors.textPrimary, paddingHorizontal: Spacing.md, paddingVertical: 13,
        fontSize: FontSizes.md, marginBottom: Spacing.md,
    },
    namePill: {
        backgroundColor: Colors.primary, borderRadius: Radius.md,
        paddingVertical: 12, alignItems: 'center', marginBottom: Spacing.md,
    },
    nameText: { color: '#fff', fontSize: FontSizes.sm, fontWeight: '700', letterSpacing: 0.5 },
    confirmBtn: {
        backgroundColor: Colors.primary, borderRadius: Radius.md,
        paddingVertical: 14, alignItems: 'center',
    },
    confirmBtnDisabled: { opacity: 0.4 },
    confirmBtnText: { color: '#fff', fontSize: FontSizes.md, fontWeight: '700' },
    homeIndicator: {
        width: 134, height: 5, borderRadius: 3,
        backgroundColor: Colors.border,
        alignSelf: 'center', marginTop: Spacing.xl,
    },
});