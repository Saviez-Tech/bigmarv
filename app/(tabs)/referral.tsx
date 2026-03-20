// app/(tabs)/referral.tsx
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import * as Clipboard from 'expo-clipboard';
import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    Image,
    Linking,
    Modal,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';

const { width: W, height: H } = Dimensions.get('window');

const REFERRAL_LINK = 'https://bigmarv.thebigdom/12345';

const REFERRALS = [
    { id: '1', username: '@alexis2', joined: '20th Jan, 2026', earned: '$5', avatar: 'https://randomuser.me/api/portraits/women/11.jpg' },
    { id: '2', username: '@boka_nwaasiwaju', joined: '11th Jan, 2026', earned: '$5', avatar: 'https://randomuser.me/api/portraits/men/22.jpg' },
    { id: '3', username: '@cassandra_okoronkwo', joined: '4th Jan, 2026', earned: '$5', avatar: 'https://randomuser.me/api/portraits/women/33.jpg' },
    { id: '4', username: '@daddymmadu', joined: '4th Jan, 2026', earned: '$5', avatar: 'https://randomuser.me/api/portraits/men/44.jpg' },
    { id: '5', username: '@nwokeoma12', joined: '4th Jan, 2026', earned: '$5', avatar: 'https://randomuser.me/api/portraits/women/55.jpg' },
    { id: '6', username: '@martini_rond', joined: '4th Jan, 2026', earned: '$5', avatar: 'https://randomuser.me/api/portraits/men/66.jpg' },
    { id: '7', username: '@martini_rond', joined: '4th Jan, 2026', earned: '$5', avatar: 'https://randomuser.me/api/portraits/men/77.jpg' },
];

const SHARE_CONTACTS = [
    { username: '@gheghe001', avatar: 'https://randomuser.me/api/portraits/men/11.jpg' },
    { username: '@nwokeo_ma12', avatar: 'https://randomuser.me/api/portraits/women/22.jpg' },
    { username: '@martini_rond', avatar: 'https://randomuser.me/api/portraits/men/33.jpg' },
    { username: '@whyteemartin_3', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
    { username: '@longer_names...', avatar: 'https://randomuser.me/api/portraits/men/55.jpg' },
];

type Screen = 'main' | 'breakdown';

export default function ReferralScreen() {
    const [screen, setScreen] = useState<Screen>('main');
    const [showShare, setShowShare] = useState(false);
    const [showToast, setShowToast] = useState(false);

    const shareAnim = useRef(new Animated.Value(H)).current;
    const toastAnim = useRef(new Animated.Value(0)).current;

    const openShare = () => {
        setShowShare(true);
        Animated.spring(shareAnim, { toValue: 0, tension: 65, friction: 12, useNativeDriver: true }).start();
    };
    const closeShare = () => {
        Animated.timing(shareAnim, { toValue: H, duration: 250, useNativeDriver: true }).start(
            () => setShowShare(false)
        );
    };

    const handleCopy = async () => {
        await Clipboard.setStringAsync(REFERRAL_LINK);
        setShowToast(true);
        Animated.sequence([
            Animated.timing(toastAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
            Animated.delay(2000),
            Animated.timing(toastAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
        ]).start(() => setShowToast(false));
    };

    // ── VIEW BREAKDOWN ──────────────────────────────────────
    if (screen === 'breakdown') {
        return (
            <SafeAreaView style={[styles.container, { backgroundColor: '#1A0A35' }]}>
                {/* Purple top */}
                <View style={bdStyles.purpleTop}>
                    <View style={styles.header}>
                        <TouchableOpacity style={[styles.backBtn, { backgroundColor: 'rgba(255,255,255,0.12)' }]}
                            onPress={() => setScreen('main')}>
                            <Text style={styles.backIcon}>‹</Text>
                        </TouchableOpacity>
                        <View style={{ width: 40 }} />
                    </View>
                    {/* Currency */}
                    <TouchableOpacity style={bdStyles.currencyPill}>
                        <Text style={bdStyles.currencyFlag}>🇺🇸</Text>
                        <Text style={bdStyles.currencyText}>US Dollar</Text>
                        <Text style={bdStyles.currencyArrow}>▾</Text>
                    </TouchableOpacity>
                    <Text style={bdStyles.allTimeLabel}>All-time Referral Earnings</Text>
                    <Text style={bdStyles.allTimeAmount}>$180.50</Text>
                </View>

                {/* Dark bottom */}
                <View style={bdStyles.darkSection}>
                    <ScrollView contentContainerStyle={bdStyles.scroll}>
                        {/* Stats row */}
                        <View style={bdStyles.statsRow}>
                            <View>
                                <Text style={bdStyles.statsLabel}>Current Referral Earning</Text>
                                <Text style={bdStyles.statsValue}>$46.00</Text>
                            </View>
                            <View style={{ alignItems: 'flex-end' }}>
                                <Text style={bdStyles.statsLabel}>Users Invited</Text>
                                <Text style={bdStyles.statsValue}>32</Text>
                            </View>
                        </View>

                        {/* My Referral History pill */}
                        <TouchableOpacity style={bdStyles.historyPill}>
                            <Text style={bdStyles.historyPillText}>My Referral History</Text>
                        </TouchableOpacity>

                        {/* Referral list */}
                        {REFERRALS.map(r => (
                            <View key={r.id} style={bdStyles.refRow}>
                                <Image source={{ uri: r.avatar }} style={bdStyles.refAvatar} />
                                <View style={bdStyles.refInfo}>
                                    <Text style={bdStyles.refUsername}>{r.username}</Text>
                                    <Text style={bdStyles.refJoined}>Joined: {r.joined}</Text>
                                </View>
                                <View style={bdStyles.refRight}>
                                    <Text style={bdStyles.refEarnedLabel}>You Earned</Text>
                                    <View style={bdStyles.refEarnedRow}>
                                        <Text style={bdStyles.refCoin}>🪙</Text>
                                        <Text style={bdStyles.refEarned}>{r.earned}</Text>
                                    </View>
                                </View>
                            </View>
                        ))}
                    </ScrollView>
                </View>
            </SafeAreaView>
        );
    }

    // ── MAIN SCREEN ─────────────────────────────────────────
    return (
        <SafeAreaView style={styles.container}>
            {/* Toast */}
            {showToast && (
                <Animated.View style={[styles.toast, { opacity: toastAnim }]} pointerEvents="none">
                    <View style={styles.toastInner}>
                        <View style={styles.toastCheck}>
                            <Text style={styles.toastCheckIcon}>✓</Text>
                        </View>
                        <Text style={styles.toastText}>Link copied successfully</Text>
                        <TouchableOpacity onPress={() => setShowToast(false)}>
                            <Text style={styles.toastClose}>✕</Text>
                        </TouchableOpacity>
                    </View>
                </Animated.View>
            )}

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
                {/* Purple top section */}
                <View style={styles.purpleSection}>
                    <View style={styles.header}>
                        <TouchableOpacity style={[styles.backBtn, { backgroundColor: 'rgba(255,255,255,0.12)' }]}
                            onPress={() => router.back()}>
                            <Text style={styles.backIcon}>‹</Text>
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>Referral System</Text>
                        <View style={{ width: 40 }} />
                    </View>

                    {/* Heading */}
                    <Text style={styles.heading}>
                        Invite <Text style={styles.headingBold}>Friends</Text>, Earn{' '}
                        <Text style={styles.headingBold}>Together</Text>
                    </Text>
                    <Text style={styles.headingSub}>
                        Grow the network and unlock rewards with every referral.
                    </Text>


                    <Image
                        source={require('@/assets/images/Illustration.png')}
                        style={styles.illustration}
                        resizeMode="contain"
                    />
                    {/* ↑ Remove the placeholder View below once you add the image */}
                    {/* <View style={styles.illustrationPlaceholder} /> */}

                    {/* Invite link */}
                    <Text style={styles.linkLabel}>Your invite link:</Text>
                    <View style={styles.linkRow}>
                        <Text style={styles.linkIcon}>🔗</Text>
                        <Text style={styles.linkText} numberOfLines={1}>{REFERRAL_LINK}</Text>
                        <TouchableOpacity style={styles.linkBtn} onPress={handleCopy}>
                            <CopyIcon />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.linkBtn} onPress={openShare}>
                            <ShareIcon />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Dark bottom section */}
                <View style={styles.darkSection}>
                    {/* How it works card */}
                    <View style={styles.stepsCard}>
                        <StepRow
                            icon={<LinkIcon />}
                            iconBg="#6D28D9"
                            title="Invite"
                            sub="Share your referral link or code."
                        />
                        <StepRow
                            icon={<PersonIcon />}
                            iconBg="#374151"
                            title="Sign up"
                            sub="Friends join and create posts"
                        />
                        <StepRow
                            icon={<DollarIcon />}
                            iconBg="#DC2626"
                            title="Earn"
                            sub="Rewards unlock for you (and them)."
                        />
                    </View>

                    {/* My Referrals header */}
                    <View style={styles.sectionRow}>
                        <Text style={styles.sectionTitle}>My Referrals</Text>
                        <TouchableOpacity onPress={() => setScreen('breakdown')}>
                            <Text style={styles.viewBreakdownText}>View Breakdown →</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Referral list */}
                    {REFERRALS.slice(0, 5).map(r => (
                        <View key={r.id} style={styles.refRow}>
                            <Image source={{ uri: r.avatar }} style={styles.refAvatar} />
                            <View style={styles.refInfo}>
                                <Text style={styles.refUsername}>{r.username}</Text>
                                <Text style={styles.refJoined}>Joined: {r.joined}</Text>
                            </View>
                            <View style={styles.refRight}>
                                <Text style={styles.refEarnedLabel}>You Earned</Text>
                                <View style={styles.refEarnedRow}>
                                    <Text style={styles.refCoin}>🪙</Text>
                                    <Text style={styles.refEarned}>{r.earned}</Text>
                                </View>
                            </View>
                        </View>
                    ))}
                    <View style={styles.homeIndicator} />
                </View>
            </ScrollView>

            {/* Share bottom sheet */}
            {showShare && (
                <Modal transparent animationType="none" onRequestClose={closeShare} statusBarTranslucent>
                    <TouchableWithoutFeedback onPress={closeShare}>
                        <View style={styles.modalBackdrop} />
                    </TouchableWithoutFeedback>
                    <Animated.View style={[styles.shareSheet, { transform: [{ translateY: shareAnim }] }]}>
                        <View style={styles.sheetHandle} />
                        <Text style={styles.shareTitle}>Share Link</Text>

                        {/* QR Code (placeholder) */}
                        <View style={styles.qrWrapper}>
                            <View style={styles.qrPlaceholder}>
                                <Text style={styles.qrText}>QR</Text>
                                {/* Replace with react-native-qrcode-svg:
                    <QRCode value={REFERRAL_LINK} size={160} /> */}
                            </View>
                        </View>

                        {/* Contact avatars */}
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.contactsRow}>
                            {SHARE_CONTACTS.map((c, i) => (
                                <TouchableOpacity key={i} style={styles.contactItem}>
                                    <Image source={{ uri: c.avatar }} style={styles.contactAvatar} />
                                    <Text style={styles.contactName} numberOfLines={1}>{c.username}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>

                        {/* Social share options */}
                        <View style={styles.socialGrid}>
                            {[
                                { icon: '🔗', label: 'Copy Link', action: handleCopy },
                                { icon: '📷', label: 'Download\nQR Code', action: () => { } },
                                { icon: '💬', label: 'WhatsApp', action: () => Linking.openURL(`whatsapp://send?text=${REFERRAL_LINK}`) },
                                { icon: 'f', label: 'Facebook', action: () => { } },
                                { icon: '📸', label: 'Instagram', action: () => { } },
                            ].map((s, i) => (
                                <TouchableOpacity key={i} style={styles.socialItem} onPress={s.action}>
                                    <View style={[styles.socialCircle, i === 3 && { backgroundColor: '#1877F2' }, i === 4 && { backgroundColor: '#E1306C' }]}>
                                        <Text style={styles.socialIcon}>{s.icon}</Text>
                                    </View>
                                    <Text style={styles.socialLabel}>{s.label}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                        <View style={styles.homeIndicator} />
                    </Animated.View>
                </Modal>
            )}
        </SafeAreaView>
    );
}

// ── Step row component ─────────────────────────────────────
function StepRow({ icon, iconBg, title, sub }: {
    icon: React.ReactNode; iconBg: string; title: string; sub: string;
}) {
    return (
        <View style={stepStyles.row}>
            <View style={[stepStyles.iconCircle, { backgroundColor: iconBg }]}>
                {icon}
            </View>
            <View style={stepStyles.info}>
                <Text style={stepStyles.title}>{title}</Text>
                <Text style={stepStyles.sub}>{sub}</Text>
            </View>
        </View>
    );
}

const stepStyles = StyleSheet.create({
    row: {
        flexDirection: 'row', alignItems: 'center', gap: 14,
        paddingVertical: 12,
        borderBottomWidth: 0.5, borderBottomColor: Colors.border,
    },
    iconCircle: {
        width: 40, height: 40, borderRadius: 20,
        justifyContent: 'center', alignItems: 'center',
    },
    info: { flex: 1 },
    title: { color: Colors.textPrimary, fontSize: FontSizes.sm, fontWeight: '700', marginBottom: 2 },
    sub: { color: Colors.textSecondary, fontSize: FontSizes.xs },
});

// ── SVG Icons ──────────────────────────────────────────────
const LinkIcon = () => (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
        <Path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="#fff" strokeWidth={2} strokeLinecap="round" />
        <Path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="#fff" strokeWidth={2} strokeLinecap="round" />
    </Svg>
);
const PersonIcon = () => (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
        <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="#fff" strokeWidth={2} strokeLinecap="round" />
        <Path d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" stroke="#fff" strokeWidth={2} strokeLinecap="round" />
    </Svg>
);
const DollarIcon = () => (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
        <Path d="M12 1v22M17 5H9.5a3.5 3.5 0 1 0 0 7h5a3.5 3.5 0 1 1 0 7H6" stroke="#fff" strokeWidth={2} strokeLinecap="round" />
    </Svg>
);
const CopyIcon = () => (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
        <Path d="M20 9H11a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2z" stroke="#fff" strokeWidth={1.8} />
        <Path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" stroke="#fff" strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
);
const ShareIcon = () => (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
        <Path d="M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" stroke="#fff" strokeWidth={1.8} strokeLinecap="round" />
        <Path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" stroke="#fff" strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
);

// ── Breakdown styles ───────────────────────────────────────
const bdStyles = StyleSheet.create({
    purpleTop: {
        backgroundColor: '#1A0A35',
        paddingBottom: Spacing.xl,
        paddingHorizontal: Spacing.lg,
    },
    currencyPill: {
        flexDirection: 'row', alignItems: 'center', gap: 5,
        backgroundColor: 'rgba(255,255,255,0.10)',
        paddingHorizontal: 12, paddingVertical: 6,
        borderRadius: Radius.full,
        alignSelf: 'flex-start',
        marginBottom: Spacing.md,
    },
    currencyFlag: { fontSize: 15 },
    currencyText: { color: '#fff', fontSize: FontSizes.sm, fontWeight: '600' },
    currencyArrow: { color: 'rgba(255,255,255,0.6)', fontSize: 11 },
    allTimeLabel: { color: 'rgba(255,255,255,0.65)', fontSize: FontSizes.sm, marginBottom: 4 },
    allTimeAmount: { color: '#fff', fontSize: 36, fontWeight: '800', letterSpacing: -0.5 },
    darkSection: { flex: 1, backgroundColor: '#0F0F0F' },
    scroll: { paddingHorizontal: Spacing.lg, paddingBottom: 100 },
    statsRow: {
        flexDirection: 'row', justifyContent: 'space-between',
        paddingVertical: Spacing.lg,
        borderBottomWidth: 0.5, borderBottomColor: Colors.border,
        marginBottom: Spacing.lg,
    },
    statsLabel: { color: Colors.textSecondary, fontSize: FontSizes.xs, marginBottom: 4 },
    statsValue: { color: Colors.textPrimary, fontSize: FontSizes.xl, fontWeight: '700' },
    historyPill: {
        backgroundColor: 'rgba(196,181,253,0.15)',
        borderRadius: Radius.lg,
        paddingVertical: 14,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(196,181,253,0.25)',
        marginBottom: Spacing.lg,
    },
    historyPillText: { color: '#fff', fontSize: FontSizes.md, fontWeight: '700' },
    refRow: {
        flexDirection: 'row', alignItems: 'center', gap: 12,
        paddingVertical: 12,
        borderBottomWidth: 0.5, borderBottomColor: Colors.border,
    },
    refAvatar: { width: 40, height: 40, borderRadius: 20 },
    refInfo: { flex: 1 },
    refUsername: { color: Colors.textPrimary, fontSize: FontSizes.sm, fontWeight: '600', marginBottom: 2 },
    refJoined: { color: Colors.textSecondary, fontSize: FontSizes.xs },
    refRight: { alignItems: 'flex-end' },
    refEarnedLabel: { color: Colors.textSecondary, fontSize: FontSizes.xs, marginBottom: 2 },
    refEarnedRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
    refCoin: { fontSize: 12 },
    refEarned: { color: Colors.textPrimary, fontSize: FontSizes.sm, fontWeight: '700' },
});

// ── Main styles ────────────────────────────────────────────
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0F0F0F' },
    scroll: { paddingBottom: 100 },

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
    backIcon: { color: '#fff', fontSize: 24, fontWeight: '300', lineHeight: 28, marginTop: -2 },
    headerTitle: { color: '#fff', fontSize: FontSizes.lg, fontWeight: '700' },

    purpleSection: {
        backgroundColor: '#2D0A6B',
        paddingBottom: Spacing.xl,
    },
    heading: {
        color: 'rgba(255,255,255,0.85)',
        fontSize: FontSizes.xl,
        textAlign: 'center',
        paddingHorizontal: Spacing.xl,
        marginBottom: Spacing.sm,
        lineHeight: 28,
    },
    headingBold: { color: '#fff', fontWeight: '800' },
    headingSub: {
        color: 'rgba(255,255,255,0.65)',
        fontSize: FontSizes.sm,
        textAlign: 'center',
        paddingHorizontal: Spacing.xl,
        lineHeight: 18,
        marginBottom: Spacing.lg,
    },

    // Illustration
    illustration: {
        width: W,
        height: 160,
        marginBottom: Spacing.lg,
    },
    // Uncomment this if image not added yet:
    // illustrationPlaceholder: {
    //   width: W, height: 160, marginBottom: Spacing.lg,
    //   backgroundColor: 'rgba(255,255,255,0.05)',
    // },

    linkLabel: {
        color: 'rgba(255,255,255,0.65)',
        fontSize: FontSizes.xs,
        textAlign: 'center',
        marginBottom: Spacing.xs,
    },
    linkRow: {
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.10)',
        borderRadius: Radius.md,
        marginHorizontal: Spacing.lg,
        paddingHorizontal: Spacing.md,
        paddingVertical: 11,
        gap: 8,
    },
    linkIcon: { fontSize: 14 },
    linkText: {
        flex: 1,
        color: Colors.primaryLight,
        fontSize: FontSizes.xs,
        fontWeight: '500',
    },
    linkBtn: {
        width: 32, height: 32, borderRadius: 8,
        backgroundColor: 'rgba(255,255,255,0.10)',
        justifyContent: 'center', alignItems: 'center',
    },

    darkSection: { backgroundColor: '#0F0F0F', paddingHorizontal: Spacing.lg },

    stepsCard: {
        backgroundColor: Colors.surface,
        borderRadius: Radius.lg,
        padding: Spacing.md,
        marginTop: Spacing.lg,
        marginBottom: Spacing.lg,
        borderWidth: 0.5, borderColor: Colors.border,
    },
    sectionRow: {
        flexDirection: 'row', alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: Spacing.md,
    },
    sectionTitle: { color: Colors.textPrimary, fontSize: FontSizes.md, fontWeight: '700' },
    viewBreakdownText: { color: Colors.textSecondary, fontSize: FontSizes.sm },

    refRow: {
        flexDirection: 'row', alignItems: 'center', gap: 12,
        paddingVertical: 12,
        borderBottomWidth: 0.5, borderBottomColor: Colors.border,
    },
    refAvatar: { width: 40, height: 40, borderRadius: 20 },
    refInfo: { flex: 1 },
    refUsername: { color: Colors.textPrimary, fontSize: FontSizes.sm, fontWeight: '600', marginBottom: 2 },
    refJoined: { color: Colors.textSecondary, fontSize: FontSizes.xs },
    refRight: { alignItems: 'flex-end' },
    refEarnedLabel: { color: Colors.textSecondary, fontSize: FontSizes.xs, marginBottom: 2 },
    refEarnedRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
    refCoin: { fontSize: 12 },
    refEarned: { color: Colors.textPrimary, fontSize: FontSizes.sm, fontWeight: '700' },

    // Toast
    toast: {
        position: 'absolute', top: 60, left: 16, right: 16, zIndex: 9999,
    },
    toastInner: {
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: '#1a3a2a', borderRadius: 10,
        paddingVertical: 12, paddingHorizontal: 14, gap: 10,
        borderWidth: 1, borderColor: '#2d6a4a',
    },
    toastCheck: {
        width: 22, height: 22, borderRadius: 11,
        backgroundColor: Colors.success,
        justifyContent: 'center', alignItems: 'center',
    },
    toastCheckIcon: { color: '#fff', fontSize: 12, fontWeight: '700' },
    toastText: { flex: 1, color: '#fff', fontSize: FontSizes.sm, fontWeight: '500' },
    toastClose: { color: Colors.textSecondary, fontSize: FontSizes.md },

    // Share sheet
    modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)' },
    shareSheet: {
        position: 'absolute', bottom: 0, left: 0, right: 0,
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
    shareTitle: {
        color: '#fff', fontSize: FontSizes.md,
        fontWeight: '700', textAlign: 'center', marginBottom: Spacing.lg,
    },
    qrWrapper: { alignItems: 'center', marginBottom: Spacing.lg },
    qrPlaceholder: {
        width: 160, height: 160,
        backgroundColor: '#fff',
        borderRadius: 8,
        justifyContent: 'center', alignItems: 'center',
    },
    qrText: { fontSize: 32, color: '#000', fontWeight: '800' },
    contactsRow: { marginBottom: Spacing.lg },
    contactItem: { alignItems: 'center', marginRight: Spacing.md, width: 60 },
    contactAvatar: { width: 50, height: 50, borderRadius: 25, marginBottom: 4 },
    contactName: { color: Colors.textSecondary, fontSize: 10, textAlign: 'center' },
    socialGrid: {
        flexDirection: 'row', flexWrap: 'wrap', gap: 12,
        justifyContent: 'center', marginBottom: Spacing.md,
    },
    socialItem: { alignItems: 'center', width: 64, gap: 6 },
    socialCircle: {
        width: 52, height: 52, borderRadius: 26,
        backgroundColor: Colors.surface,
        justifyContent: 'center', alignItems: 'center',
    },
    socialIcon: { fontSize: 22, color: '#fff' },
    socialLabel: { color: Colors.textSecondary, fontSize: 10, textAlign: 'center' },

    homeIndicator: {
        width: 134, height: 5, borderRadius: 3,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignSelf: 'center', marginTop: Spacing.xl,
    },
});