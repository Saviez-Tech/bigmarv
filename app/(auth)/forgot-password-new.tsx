// app/(auth)/forgot-password-new.tsx
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Image,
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

export default function ForgotPasswordNewScreen() {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirm] = useState('');
    const [showPw, setShowPw] = useState(false);
    const [showConfirmPw, setShowConfirmPw] = useState(false);

    const isValid = password.length >= 6 && password === confirmPassword;

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={{ flex: 1 }}
            >
                <ScrollView
                    contentContainerStyle={styles.scroll}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    {/* Logo */}
                    {/* ── Logo ── */}
                    <View style={styles.logoWrapper}>
                        <Image
                            source={require('@/assets/images/logo.jpg')}
                            style={styles.logo}
                            resizeMode="contain"
                        />
                    </View>
                    {/* Heading */}
                    <Text style={styles.heading}>Enter New Password</Text>
                    <Text style={styles.sub}>Enter and reconfirm your new password</Text>

                    {/* New Password */}
                    <Text style={styles.label}>New Password</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter New Password"
                            placeholderTextColor={Colors.textPlaceholder}
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry={!showPw}
                            autoCapitalize="none"
                            autoCorrect={false}
                        />
                        <TouchableOpacity
                            style={styles.eyeBtn}
                            onPress={() => setShowPw(p => !p)}
                        >
                            <Text style={styles.eyeIcon}>{showPw ? '🙈' : '👁'}</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Confirm New Password */}
                    <Text style={styles.label}>Confirm New Password</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={[
                                styles.input,
                                confirmPassword.length > 0 && password !== confirmPassword
                                && styles.inputError,
                            ]}
                            placeholder="Re-enter New Password"
                            placeholderTextColor={Colors.textPlaceholder}
                            value={confirmPassword}
                            onChangeText={setConfirm}
                            secureTextEntry={!showConfirmPw}
                            autoCapitalize="none"
                            autoCorrect={false}
                        />
                        <TouchableOpacity
                            style={styles.eyeBtn}
                            onPress={() => setShowConfirmPw(p => !p)}
                        >
                            <Text style={styles.eyeIcon}>{showConfirmPw ? '🙈' : '👁'}</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Mismatch error */}
                    {confirmPassword.length > 0 && password !== confirmPassword && (
                        <Text style={styles.errorText}>Passwords do not match</Text>
                    )}

                    {/* Update Password */}
                    <TouchableOpacity
                        style={[styles.primaryBtn, !isValid && styles.primaryBtnDisabled]}
                        onPress={() => isValid && router.push('/(auth)/forgot-password-success')}
                        disabled={!isValid}
                    >
                        <Text style={styles.primaryBtnText}>Update Password</Text>
                    </TouchableOpacity>

                    {/* Home indicator */}
                    <View style={styles.homeIndicator} />
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    scroll: {
        flexGrow: 1,
        padding: Spacing.xl,
        paddingTop: Spacing.lg,
        alignItems: 'center',
    },
    logoWrapper: {
        marginBottom: Spacing.xl,
        marginTop: Spacing.sm,
    },
    logo: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoText: {
        color: '#fff',
        fontSize: 24,
        fontWeight: '800',
    },
    heading: {
        color: Colors.textPrimary,
        fontSize: FontSizes.xl,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: Spacing.xs,
    },
    sub: {
        color: Colors.textSecondary,
        fontSize: FontSizes.sm,
        textAlign: 'center',
        marginBottom: Spacing.xl,
    },
    label: {
        color: Colors.textSecondary,
        fontSize: FontSizes.sm,
        marginBottom: Spacing.xs,
        alignSelf: 'flex-start',
        width: '100%',
    },
    inputWrapper: {
        position: 'relative',
        width: '100%',
        marginBottom: Spacing.md,
    },
    input: {
        width: '100%',
        backgroundColor: Colors.surface,
        borderRadius: Radius.md,
        borderWidth: 1,
        borderColor: Colors.border,
        color: Colors.textPrimary,
        paddingHorizontal: Spacing.md,
        paddingVertical: 14,
        paddingRight: 48,
        fontSize: FontSizes.md,
    },
    inputError: {
        borderColor: Colors.error,
    },
    eyeBtn: {
        position: 'absolute',
        right: 14,
        top: 14,
    },
    eyeIcon: {
        fontSize: 18,
    },
    errorText: {
        color: Colors.error,
        fontSize: FontSizes.xs,
        alignSelf: 'flex-start',
        marginTop: -Spacing.sm,
        marginBottom: Spacing.sm,
    },
    primaryBtn: {
        backgroundColor: Colors.primary,
        borderRadius: Radius.full,
        paddingVertical: 16,
        alignItems: 'center',
        width: '100%',
        marginTop: Spacing.lg,
        marginBottom: Spacing.lg,
    },
    primaryBtnDisabled: {
        opacity: 0.5,
    },
    primaryBtnText: {
        color: '#fff',
        fontSize: FontSizes.md,
        fontWeight: '600',
    },
    homeIndicator: {
        width: 134,
        height: 5,
        borderRadius: 3,
        backgroundColor: Colors.border,
        marginTop: Spacing.xl,
    },
});