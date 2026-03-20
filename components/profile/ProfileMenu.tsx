// components/profile/ProfileMenu.tsx
// Slides in from the RIGHT over the profile screen
// Sections: Business Tools + Account Configuration

import { Colors } from '@/constants/Colors';
import { FontSizes, Spacing } from '@/constants/theme';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import {
    Animated,
    Dimensions,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

const { width: W, height: H } = Dimensions.get('window');
const MENU_WIDTH = W * 0.78;

interface Props {
    visible: boolean;
    onClose: () => void;
}

export const ProfileMenu: React.FC<Props> = ({ visible, onClose }) => {
    const slideAnim = useRef(new Animated.Value(MENU_WIDTH)).current;

    useEffect(() => {
        if (visible) {
            Animated.spring(slideAnim, {
                toValue: 0, tension: 65, friction: 12, useNativeDriver: true,
            }).start();
        } else {
            Animated.timing(slideAnim, {
                toValue: MENU_WIDTH, duration: 240, useNativeDriver: true,
            }).start();
        }
    }, [visible]);

    const navigate = (route: string) => {
        onClose();
        router.push(route as any);
    };
    if (!visible) return null;

    return (
        <Modal
            visible={visible}
            transparent
            animationType="none"
            onRequestClose={onClose}
            statusBarTranslucent
        >
            {/* Tap outside to close */}
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.backdrop} />
            </TouchableWithoutFeedback>

            {/* Menu drawer slides in from right */}
            <Animated.View
                style={[styles.drawer, { transform: [{ translateX: slideAnim }] }]}
            >
                {/* ── Header: Logo + close ── */}
                <View style={styles.header}>
                    <View style={styles.logoBox}>
                        <Text style={styles.logoText}>D</Text>
                    </View>
                    <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
                        <CloseIcon />
                    </TouchableOpacity>
                </View>

                {/* ── Business Tools ── */}
                <Text style={styles.sectionTitle}>Business Tools</Text>

                <MenuItem
                    icon={<MoneyIcon />}
                    label="Earning & Monetization"
                    onPress={() => navigate('/(tabs)/earning')}
                />
                <MenuItem
                    icon={<QuizIcon />}
                    label="Quiz Hub"
                    onPress={() => navigate('/quiz')}
                />
                <MenuItem
                    icon={<ReferralIcon />}
                    label="Referral System"
                    onPress={() => navigate('/referral')}
                />
                <MenuItem
                    icon={<GiftMenuIcon />}
                    label="Gift System"
                    onPress={() => navigate('/gifts')}
                />

                {/* ── Divider ── */}
                <View style={styles.sectionDivider} />

                {/* ── Account Configuration ── */}
                <Text style={styles.sectionTitle}>Account Configuration</Text>

                <MenuItem
                    icon={<SettingsIcon />}
                    label="System Settings"
                    onPress={() => navigate('/settings')}
                />
            </Animated.View>
        </Modal>
    );
};

// ── Menu item ──────────────────────────────────────────────
function MenuItem({
    icon, label, onPress,
}: {
    icon: React.ReactNode;
    label: string;
    onPress: () => void;
}) {
    return (
        <TouchableOpacity style={mStyles.row} onPress={onPress} activeOpacity={0.7}>
            <View style={mStyles.iconWrapper}>{icon}</View>
            <Text style={mStyles.label}>{label}</Text>
            <ChevronIcon />
        </TouchableOpacity>
    );
}

const mStyles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: Spacing.lg,
        gap: Spacing.md,
    },
    iconWrapper: {
        width: 28,
        alignItems: 'center',
    },
    label: {
        flex: 1,
        color: Colors.textPrimary,
        fontSize: FontSizes.md,
        fontWeight: '500',
    },
});

// ── SVG Icons ──────────────────────────────────────────────
const IC = 'rgba(180,180,190,0.85)';
const SZ = 20;

const CloseIcon = () => (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
        <Path d="M18 6L6 18M6 6l12 12" stroke={Colors.textSecondary} strokeWidth={2} strokeLinecap="round" />
    </Svg>
);

const ChevronIcon = () => (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
        <Path d="M9 18l6-6-6-6" stroke={Colors.textSecondary} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

const MoneyIcon = () => (
    <Svg width={SZ} height={SZ} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="10" stroke={IC} strokeWidth={1.8} />
        <Path d="M12 6v12M9 9h4.5a1.5 1.5 0 0 1 0 3H10.5a1.5 1.5 0 0 0 0 3H15"
            stroke={IC} strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
);

const QuizIcon = () => (
    <Svg width={SZ} height={SZ} viewBox="0 0 24 24" fill="none">
        <Path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"
            stroke={IC} strokeWidth={1.8} />
        <Path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"
            stroke={IC} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

const ReferralIcon = () => (
    <Svg width={SZ} height={SZ} viewBox="0 0 24 24" fill="none">
        <Path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
            stroke={IC} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
            stroke={IC} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

const GiftMenuIcon = () => (
    <Svg width={SZ} height={SZ} viewBox="0 0 24 24" fill="none">
        <Path d="M20 12v10H4V12" stroke={IC} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M22 7H2v5h20V7z" stroke={IC} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M12 22V7" stroke={IC} strokeWidth={1.8} strokeLinecap="round" />
        <Path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" stroke={IC} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" stroke={IC} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

const SettingsIcon = () => (
    <Svg width={SZ} height={SZ} viewBox="0 0 24 24" fill="none">
        <Path
            d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"
            stroke={IC} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
        />
        <Path
            d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
            stroke={IC} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
        />
    </Svg>
);

// ── Styles ─────────────────────────────────────────────────
const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.45)',
    },
    drawer: {
        position: 'absolute',
        top: 0,
        right: 0,
        width: MENU_WIDTH,
        height: H,
        backgroundColor: Colors.surface,
        paddingTop: Platform.OS === 'ios' ? 54 : 32,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.lg,
        marginBottom: Spacing.xl,
    },
    logoBox: {
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoText: {
        color: '#fff',
        fontSize: 22,
        fontWeight: '800',
    },
    closeBtn: {
        padding: 4,
    },
    sectionTitle: {
        color: Colors.textSecondary,
        fontSize: FontSizes.xs,
        fontWeight: '600',
        letterSpacing: 0.5,
        paddingHorizontal: Spacing.lg,
        marginBottom: 4,
        textTransform: 'uppercase',
    },
    sectionDivider: {
        height: 0.5,
        backgroundColor: Colors.border,
        marginVertical: Spacing.lg,
        marginHorizontal: Spacing.lg,
    },
});

// Need Platform for paddingTop
import { Platform } from 'react-native';

