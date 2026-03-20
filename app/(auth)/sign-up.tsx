// app/(auth)/sign-up.tsx
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SignUpScreen() {
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPw, setShowPw] = useState(false);
    const [showConfirmPw, setShowConfirmPw] = useState(false);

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
                    {/* ── Logo ── */}
                    {/* ── Logo ── */}
                    <View style={styles.logoWrapper}>
                        <Image
                            source={require('@/assets/images/logo.jpg')}
                            style={styles.logo}
                            resizeMode="contain"
                        />
                    </View>

                    {/* ── Heading ── */}
                    <Text style={styles.heading}>Get Started!</Text>
                    <Text style={styles.sub}>
                        Create your account and start earning today
                    </Text>

                    {/* ── Email ── */}
                    <Text style={styles.label}>Email</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter email address"
                        placeholderTextColor={Colors.textPlaceholder}
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                    />

                    {/* ── Username ── */}
                    <Text style={styles.label}>Username</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter Username, Eg. @Johnson"
                        placeholderTextColor={Colors.textPlaceholder}
                        value={username}
                        onChangeText={setUsername}
                        autoCapitalize="none"
                        autoCorrect={false}
                    />

                    {/* ── Phone Number ── */}
                    <Text style={styles.label}>Phone Number</Text>
                    <View style={styles.phoneRow}>
                        {/* Country code selector */}
                        <TouchableOpacity style={styles.countryPicker}>
                            <Text style={styles.flagEmoji}>🇳🇬</Text>
                            <Text style={styles.dropdownArrow}>▾</Text>
                        </TouchableOpacity>
                        <TextInput
                            style={styles.phoneInput}
                            placeholder="Enter Phone Number"
                            placeholderTextColor={Colors.textPlaceholder}
                            value={phone}
                            onChangeText={setPhone}
                            keyboardType="phone-pad"
                        />
                    </View>

                    {/* ── Password ── */}
                    <Text style={styles.label}>Password</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter Password"
                            placeholderTextColor={Colors.textPlaceholder}
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry={!showPw}
                        />
                        <TouchableOpacity
                            style={styles.eyeBtn}
                            onPress={() => setShowPw(p => !p)}
                        >
                            <Text style={styles.eyeIcon}>{showPw ? '🙈' : '👁'}</Text>
                        </TouchableOpacity>
                    </View>

                    {/* ── Confirm Password ── */}
                    <Text style={styles.label}>Confirm Password</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={styles.input}
                            placeholder="Re-enter Password"
                            placeholderTextColor={Colors.textPlaceholder}
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                            secureTextEntry={!showConfirmPw}
                        />
                        <TouchableOpacity
                            style={styles.eyeBtn}
                            onPress={() => setShowConfirmPw(p => !p)}
                        >
                            <Text style={styles.eyeIcon}>{showConfirmPw ? '🙈' : '👁'}</Text>
                        </TouchableOpacity>
                    </View>

                    {/* ── Create Account Button ── */}
                    <TouchableOpacity
                        style={styles.primaryBtn}
                        onPress={() => router.push('/(auth)/confirm-otp')}
                    >
                        <Text style={styles.primaryBtnText}>Create Account</Text>
                    </TouchableOpacity>

                    {/* ── Already have an account ── */}
                    <View style={styles.signInRow}>
                        <Text style={styles.signInText}>Already have an account? </Text>
                        <TouchableOpacity onPress={() => router.back()}>
                            <Text style={styles.signInLink}>Sign In</Text>
                        </TouchableOpacity>
                    </View>

                    {/* ── Or Login with ── */}
                    <View style={styles.orRow}>
                        <View style={styles.orLine} />
                        <Text style={styles.orText}>Or Login with</Text>
                        <View style={styles.orLine} />
                    </View>

                    {/* ── Social buttons ── */}
                    <View style={styles.socialRow}>
                        <TouchableOpacity style={styles.socialBtn}>
                            <Text style={styles.socialIcon}>🍎</Text>
                            <Text style={styles.socialLabel}>Apple</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.socialBtn}>
                            <Text style={[styles.socialIcon, { color: '#4285F4', fontWeight: '700' }]}>G</Text>
                            <Text style={styles.socialLabel}>Google</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.socialBtn}
                            onPress={() => router.push('/(auth)/phone-sign-in')}
                        >
                            <View style={styles.phoneIconBg}>
                                <Text style={{ fontSize: 10 }}>📱</Text>
                            </View>
                            <Text style={styles.socialLabel}>Phone</Text>
                        </TouchableOpacity>
                    </View>

                    {/* ── Terms ── */}
                    <View style={styles.termsRow}>
                        <TouchableOpacity>
                            <Text style={styles.termsLink}>Terms of Service</Text>
                        </TouchableOpacity>
                        <Text style={styles.termsSep}> | </Text>
                        <TouchableOpacity>
                            <Text style={styles.termsLink}>Privacy Policy</Text>
                        </TouchableOpacity>
                    </View>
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
        padding: Spacing.xl,
        paddingTop: Spacing.lg,
    },
    logoWrapper: {
        alignItems: 'center',
        marginBottom: Spacing.lg,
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
        fontSize: FontSizes.xxl,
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
    },
    input: {
        backgroundColor: Colors.surface,
        borderRadius: Radius.md,
        borderWidth: 1,
        borderColor: Colors.border,
        color: Colors.textPrimary,
        paddingHorizontal: Spacing.md,
        paddingVertical: 14,
        fontSize: FontSizes.md,
        marginBottom: Spacing.md,
    },
    inputWrapper: {
        position: 'relative',
    },
    eyeBtn: {
        position: 'absolute',
        right: 14,
        top: 14,
    },
    eyeIcon: {
        fontSize: 18,
    },
    // Phone row
    phoneRow: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: Spacing.md,
    },
    countryPicker: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: Colors.surface,
        borderRadius: Radius.md,
        borderWidth: 1,
        borderColor: Colors.border,
        paddingHorizontal: Spacing.sm,
        paddingVertical: 14,
    },
    flagEmoji: {
        fontSize: 18,
    },
    dropdownArrow: {
        color: Colors.textSecondary,
        fontSize: 12,
    },
    phoneInput: {
        flex: 1,
        backgroundColor: Colors.surface,
        borderRadius: Radius.md,
        borderWidth: 1,
        borderColor: Colors.border,
        color: Colors.textPrimary,
        paddingHorizontal: Spacing.md,
        paddingVertical: 14,
        fontSize: FontSizes.md,
    },
    primaryBtn: {
        backgroundColor: Colors.primary,
        borderRadius: Radius.full,
        paddingVertical: 16,
        alignItems: 'center',
        marginTop: Spacing.sm,
        marginBottom: Spacing.md,
    },
    primaryBtnText: {
        color: '#fff',
        fontSize: FontSizes.md,
        fontWeight: '600',
    },
    signInRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: Spacing.xl,
    },
    signInText: {
        color: Colors.textSecondary,
        fontSize: FontSizes.sm,
    },
    signInLink: {
        color: Colors.primary,
        fontSize: FontSizes.sm,
        fontWeight: '600',
    },
    orRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
        marginBottom: Spacing.lg,
    },
    orLine: {
        flex: 1,
        height: 1,
        backgroundColor: Colors.border,
    },
    orText: {
        color: Colors.textSecondary,
        fontSize: FontSizes.xs,
    },
    socialRow: {
        flexDirection: 'row',
        gap: Spacing.md,
        marginBottom: Spacing.xxl,
    },
    socialBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 5,
        paddingVertical: 12,
        borderRadius: Radius.md,
        borderWidth: 1,
        borderColor: Colors.border,
        backgroundColor: Colors.surface,
    },
    socialIcon: {
        fontSize: 14,
        color: Colors.textPrimary,
    },
    socialLabel: {
        color: Colors.textPrimary,
        fontSize: FontSizes.sm,
        fontWeight: '500',
    },
    phoneIconBg: {
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    termsRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: Spacing.md,
    },
    termsLink: {
        color: Colors.primary,
        fontSize: FontSizes.sm,
    },
    termsSep: {
        color: Colors.textSecondary,
        fontSize: FontSizes.sm,
    },
});