// app/(tabs)/gift-system.tsx
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    Modal,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View
} from 'react-native';

const { height: SCREEN_H, width: SCREEN_W } = Dimensions.get('window');

// ── Types ──────────────────────────────────────────────────
type MainTab = 'platform' | 'received';
type SubFilter = 'All' | 'Exclusive' | 'Interactive' | 'categoryX';
type Screen = 'main' | 'getCoins' | 'purchaseHistory' | 'viewTransaction';

// ── Gift data ──────────────────────────────────────────────
const GIFTS = [
    { id: '1', name: 'Minecraft', icon: '🧱', coins: 25, category: 'Exclusive' },
    { id: '2', name: 'Crown', icon: '👑', coins: 49, category: 'Exclusive' },
    { id: '3', name: 'Sphere', icon: '🔴', coins: 32, category: 'Interactive' },
    { id: '4', name: 'Hashtag', icon: '#️⃣', coins: 17, category: 'categoryX' },
    { id: '5', name: 'Akpa Ego', icon: '💰', coins: 249, category: 'Exclusive' },
    { id: '6', name: 'Safe', icon: '🔒', coins: 999, category: 'Interactive' },
    { id: '7', name: 'Trophy', icon: '🏆', coins: 199, category: 'Exclusive' },
    { id: '8', name: 'Yapper', icon: '💬', coins: 20, category: 'categoryX' },
    { id: '9', name: 'Minecraft', icon: '🧱', coins: 25, category: 'All' },
    { id: '10', name: 'Crown', icon: '👑', coins: 49, category: 'Exclusive' },
    { id: '11', name: 'Sphere', icon: '🔴', coins: 32, category: 'Interactive' },
    { id: '12', name: 'Hashtag', icon: '#️⃣', coins: 17, category: 'categoryX' },
];

const RECEIVED = [
    { id: 'r1', sender: '@junlekay', action: 'sent you a crown', icon: '👑', time: 'Just now' },
    { id: 'r2', sender: '@LakkiBaddie', action: 'sent you a minecraft', icon: '🧱', time: 'Yesterday' },
    { id: 'r3', sender: '@gheghe001', action: 'sent you a trophy', icon: '🏆', time: '3d • 4d' },
];

const PURCHASE_HISTORY = [
    { id: 'p1', source: 'Purchase from Google Playstore...', date: 'Feb 12th, 11:23 am', coins: 12000, status: 'Completed' },
    { id: 'p2', source: 'Purchase from Google Playstore...', date: 'Feb 11th, 9:47 pm', coins: 5000, status: 'Completed' },
    { id: 'p3', source: 'Purchase from Google Playstore...', date: 'Feb 11th, 9:47 pm', coins: 7800, status: 'Failed' },
];

const COIN_PACKAGES = [
    { qty: 100, price: '$0.01' },
    { qty: 200, price: '$0.02' },
    { qty: 500, price: '$0.05' },
    { qty: 1000, price: '$0.1' },
    { qty: 2000, price: '$0.1' },
    { qty: 5000, price: '$0.1' },
    { qty: 10000, price: '$0.1' },
    { qty: 20000, price: '$0.1' },
    { qty: 50000, price: '$0.1' },
];

const QUANTITY_PILLS = [
    { qty: 1, coins: 25 },
    { qty: 5, coins: 125 },
    { qty: 10, coins: 250 },
    { qty: 20, coins: 500 },
    { qty: 50, coins: 1250 },
    { qty: 100, coins: 2500 },
];

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
    Completed: { bg: '#166534', text: '#4ADE80' },
    Failed: { bg: '#7F1D1D', text: '#F87171' },
};

export default function GiftSystemScreen() {
    const [screen, setScreen] = useState<Screen>('main');
    const [mainTab, setMainTab] = useState<MainTab>('platform');
    const [subFilter, setSubFilter] = useState<SubFilter>('Exclusive');
    const [selectedGift, setSelectedGift] = useState<typeof GIFTS[0] | null>(null);
    const [quantity, setQuantity] = useState(3);
    const [showPurchase, setShowPurchase] = useState(false);
    const [selectedCoinPkg, setSelectedCoinPkg] = useState<typeof COIN_PACKAGES[0] | null>(null);
    const [selectedTx, setSelectedTx] = useState<typeof PURCHASE_HISTORY[0] | null>(null);

    const purchaseAnim = useRef(new Animated.Value(SCREEN_H)).current;

    const openPurchase = (gift: typeof GIFTS[0]) => {
        setSelectedGift(gift);
        setQuantity(3);
        setShowPurchase(true);
        Animated.spring(purchaseAnim, { toValue: 0, tension: 65, friction: 12, useNativeDriver: true }).start();
    };
    const closePurchase = () => {
        Animated.timing(purchaseAnim, { toValue: SCREEN_H, duration: 250, useNativeDriver: true }).start(
            () => setShowPurchase(false)
        );
    };

    const filteredGifts = subFilter === 'All'
        ? GIFTS
        : GIFTS.filter(g => g.category === subFilter);

    // ── Balance Card (shared) ──────────────────────────────
    const BalanceCard = ({ showActions = true }: { showActions?: boolean }) => (
        <LinearGradient
            colors={['#7C3AED', '#6D28D9', '#4F46E5', '#3B82F6']}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            style={cardStyles.card}
        >
            <Text style={cardStyles.fadedD}>D</Text>
            <View style={cardStyles.topRow}>
                <View>
                    <Text style={cardStyles.label}>Available Coin Balance</Text>
                    <View style={cardStyles.amountRow}>
                        <Text style={cardStyles.cashAmount}>$380.50</Text>
                        <Text style={cardStyles.separator}> | </Text>
                        <Text style={cardStyles.coinIcon}>🪙</Text>
                        <Text style={cardStyles.coinAmount}>$37</Text>
                    </View>
                </View>
                <TouchableOpacity style={cardStyles.currencyPill}>
                    <Text style={cardStyles.flag}>🇺🇸</Text>
                    <Text style={cardStyles.currencyText}>USD</Text>
                    <Text style={cardStyles.arrow}>▾</Text>
                </TouchableOpacity>
            </View>
            {showActions && (
                <View style={cardStyles.btnRow}>
                    <TouchableOpacity style={cardStyles.getCoinsBtn} onPress={() => setScreen('getCoins')}>
                        <Text style={cardStyles.getCoinsBtnText}>Get Coins</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setScreen('purchaseHistory')}>
                        <Text style={cardStyles.historyText}>View Purchase History →</Text>
                    </TouchableOpacity>
                </View>
            )}
        </LinearGradient>
    );

    // ──────────────────────────────────────────────────────
    // SCREEN: Get Coins
    // ──────────────────────────────────────────────────────
    if (screen === 'getCoins') {
        return (
            <SafeAreaView style={[styles.container, { backgroundColor: '#1A0A35' }]}>
                {/* Purple header section */}
                <View style={gcStyles.purpleSection}>
                    <View style={styles.header}>
                        <TouchableOpacity style={[styles.backBtn, { backgroundColor: 'rgba(255,255,255,0.12)' }]}
                            onPress={() => setScreen('main')}>
                            <Text style={styles.backIcon}>‹</Text>
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>Get Coins</Text>
                        <View style={{ width: 40 }} />
                    </View>
                    <View style={{ paddingHorizontal: Spacing.lg }}>
                        <BalanceCard showActions={false} />
                    </View>
                </View>

                {/* Dark bottom section */}
                <View style={gcStyles.darkSection}>
                    <ScrollView contentContainerStyle={gcStyles.darkScroll}>
                        <Text style={gcStyles.qtyLabel}>Quantity</Text>

                        {/* Selected quantity display row */}
                        <View style={gcStyles.selectedRow}>
                            <View style={gcStyles.selectedLeft}>
                                <Text style={gcStyles.selectedCoin}>🪙</Text>
                                <Text style={gcStyles.selectedQty}>
                                    {selectedCoinPkg ? selectedCoinPkg.qty.toLocaleString() : '—'}
                                </Text>
                            </View>
                            <Text style={gcStyles.selectedPrice}>
                                {selectedCoinPkg ? `$${(selectedCoinPkg.qty * 0.012).toFixed(0)}` : ''}
                            </Text>
                        </View>

                        {/* 3-column grid of coin packages */}
                        <View style={gcStyles.pkgGrid}>
                            {COIN_PACKAGES.map((pkg, i) => {
                                const active = selectedCoinPkg?.qty === pkg.qty;
                                return (
                                    <TouchableOpacity
                                        key={i}
                                        style={[gcStyles.pkgCell, active && gcStyles.pkgCellActive]}
                                        onPress={() => setSelectedCoinPkg(pkg)}
                                    >
                                        <Text style={gcStyles.pkgCoin}>🪙</Text>
                                        <Text style={[gcStyles.pkgQty, active && gcStyles.pkgTextActive]}>
                                            {pkg.qty.toLocaleString()}
                                        </Text>
                                        <Text style={gcStyles.pkgSep}> | </Text>
                                        <Text style={[gcStyles.pkgPrice, active && gcStyles.pkgTextActive]}>
                                            {pkg.price}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>

                        {/* Get button */}
                        <TouchableOpacity
                            style={[gcStyles.getBtn, !selectedCoinPkg && gcStyles.getBtnDisabled]}
                            onPress={() => { }}
                        >
                            <Text style={gcStyles.getBtnText}>
                                {selectedCoinPkg
                                    ? `Get ${selectedCoinPkg.qty.toLocaleString()} (For ${selectedCoinPkg.price})`
                                    : 'Get Coins'}
                            </Text>
                        </TouchableOpacity>

                        <View style={styles.homeIndicator} />
                    </ScrollView>
                </View>
            </SafeAreaView>
        );
    }

    // ──────────────────────────────────────────────────────
    // SCREEN: Purchase History
    // ──────────────────────────────────────────────────────
    if (screen === 'purchaseHistory') {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.header}>
                    <TouchableOpacity style={styles.backBtn} onPress={() => setScreen('main')}>
                        <Text style={styles.backIcon}>‹</Text>
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Purchase History</Text>
                    <View style={{ width: 40 }} />
                </View>
                <ScrollView contentContainerStyle={styles.scroll}>
                    {PURCHASE_HISTORY.map(tx => (
                        <TouchableOpacity
                            key={tx.id}
                            style={styles.historyRow}
                            onPress={() => { setSelectedTx(tx); setScreen('viewTransaction'); }}
                        >
                            <View style={styles.historyIcon}>
                                <Text style={styles.historyArrow}>↓</Text>
                            </View>
                            <View style={styles.historyInfo}>
                                <Text style={styles.historySource} numberOfLines={1}>{tx.source}</Text>
                                <Text style={styles.historyDate}>{tx.date}</Text>
                            </View>
                            <View style={styles.historyRight}>
                                <View style={styles.coinBadge}>
                                    <Text style={styles.coinBadgeIcon}>🪙</Text>
                                    <Text style={styles.coinBadgeAmt}>{tx.coins.toLocaleString()}</Text>
                                </View>
                                <View style={[styles.statusBadge, { backgroundColor: STATUS_COLORS[tx.status].bg }]}>
                                    <Text style={[styles.statusText, { color: STATUS_COLORS[tx.status].text }]}>{tx.status}</Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </SafeAreaView>
        );
    }

    // ──────────────────────────────────────────────────────
    // SCREEN: View Transaction
    // ──────────────────────────────────────────────────────
    if (screen === 'viewTransaction' && selectedTx) {
        return (
            <SafeAreaView style={[styles.container, { backgroundColor: '#1A0A35' }]}>
                <View style={styles.header}>
                    <TouchableOpacity style={[styles.backBtn, { backgroundColor: 'rgba(255,255,255,0.12)' }]}
                        onPress={() => setScreen('purchaseHistory')}>
                        <Text style={styles.backIcon}>‹</Text>
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>View Transaction</Text>
                    <View style={{ width: 40 }} />
                </View>
                <ScrollView contentContainerStyle={[styles.scroll, { alignItems: 'center' }]}>
                    {/* Badge */}
                    <View style={txStyles.badgeOuter}>
                        <View style={txStyles.badgeInner}>
                            <Text style={txStyles.check}>✓</Text>
                        </View>
                    </View>
                    {/* Card */}
                    <View style={txStyles.card}>
                        <Text style={txStyles.title}>Successful</Text>
                        <Text style={txStyles.sub}>Transaction was completed successfully</Text>
                        <View style={txStyles.amountRow}>
                            <Text style={txStyles.coinIcon}>🪙</Text>
                            <Text style={txStyles.amount}>${selectedTx.coins.toLocaleString()}</Text>
                        </View>
                        <View style={txStyles.statusPill}>
                            <Text style={txStyles.statusPillText}>Transactions Status: Completed</Text>
                        </View>
                        <Text style={txStyles.detailsTitle}>Transaction Details</Text>
                        {[
                            ['Transaction ID:', '274927236329723'],
                            ['Transaction Date:', 'Feb 17th, 2026 | 11:23 am'],
                            ['Recipient Name:', 'Dominic Evans Buchi', true],
                            ['Platform:', 'Google Playstore', true],
                            ['Qty:', '1029234756'],
                            ['Amount', '$100'],
                            ['Service Fee', '$0.50'],
                        ].map(([label, value, purple], i) => (
                            <View key={i} style={txStyles.detailRow}>
                                <Text style={txStyles.detailLabel}>{label}</Text>
                                <Text style={[txStyles.detailValue, purple && txStyles.detailValuePurple]}>{value}</Text>
                            </View>
                        ))}
                    </View>
                    <TouchableOpacity style={txStyles.downloadBtn}>
                        <Text style={txStyles.downloadBtnText}>Download Receipt</Text>
                    </TouchableOpacity>
                    <View style={styles.homeIndicator} />
                </ScrollView>
            </SafeAreaView>
        );
    }

    // ──────────────────────────────────────────────────────
    // SCREEN: Main (Platform Gifts + Received Gifts)
    // ──────────────────────────────────────────────────────
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                    <Text style={styles.backIcon}>‹</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Gift System</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
                <BalanceCard showActions />

                {/* Main tabs */}
                <View style={styles.mainTabs}>
                    {(['platform', 'received'] as MainTab[]).map(t => (
                        <TouchableOpacity key={t} style={styles.mainTabItem} onPress={() => setMainTab(t)}>
                            <Text style={[styles.mainTabText, mainTab === t && styles.mainTabTextActive]}>
                                {t === 'platform' ? 'Platform Gifts' : 'Received Gifts'}
                            </Text>
                            {mainTab === t && <View style={styles.mainTabUnderline} />}
                        </TouchableOpacity>
                    ))}
                </View>

                {mainTab === 'platform' ? (
                    <>
                        {/* Sub-filter chips */}
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow}>
                            {(['All', 'Exclusive', 'Interactive', 'categoryX'] as SubFilter[]).map(f => (
                                <TouchableOpacity
                                    key={f}
                                    style={[styles.filterChip, subFilter === f && styles.filterChipActive]}
                                    onPress={() => setSubFilter(f)}
                                >
                                    <Text style={[styles.filterChipText, subFilter === f && styles.filterChipTextActive]}>{f}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>

                        {/* Gift grid — 4 per row */}
                        <View style={styles.giftGrid}>
                            {filteredGifts.map(gift => (
                                <TouchableOpacity
                                    key={gift.id}
                                    style={styles.giftCell}
                                    onPress={() => openPurchase(gift)}
                                    activeOpacity={0.8}
                                >
                                    <View style={styles.giftIconBox}>
                                        <Text style={styles.giftIconEmoji}>{gift.icon}</Text>
                                    </View>
                                    <Text style={styles.giftName} numberOfLines={1}>{gift.name}</Text>
                                    <View style={styles.giftCoinsRow}>
                                        <Text style={styles.giftCoinIcon}>🪙</Text>
                                        <Text style={styles.giftCoins}>{gift.coins}</Text>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </>
                ) : (
                    /* Received gifts list */
                    <View style={styles.receivedList}>
                        {RECEIVED.map(item => (
                            <View key={item.id} style={styles.receivedRow}>
                                <View style={styles.receivedAvatar}>
                                    <Text style={styles.receivedAvatarText}>{item.sender[1].toUpperCase()}</Text>
                                </View>
                                <View style={styles.receivedInfo}>
                                    <Text style={styles.receivedText}>
                                        <Text style={styles.receivedSender}>{item.sender}</Text>
                                        {' '}{item.action}
                                    </Text>
                                    <Text style={styles.receivedTime}>{item.time}</Text>
                                </View>
                                <View style={styles.receivedGiftIcon}>
                                    <Text style={{ fontSize: 28 }}>{item.icon}</Text>
                                </View>
                            </View>
                        ))}
                    </View>
                )}

                <View style={styles.homeIndicator} />
            </ScrollView>

            {/* ── Purchase Gift bottom sheet ── */}
            {showPurchase && selectedGift && (
                <Modal transparent animationType="none" onRequestClose={closePurchase} statusBarTranslucent>
                    <TouchableWithoutFeedback onPress={closePurchase}>
                        <View style={styles.modalBackdrop} />
                    </TouchableWithoutFeedback>
                    <Animated.View style={[styles.purchaseSheet, { transform: [{ translateY: purchaseAnim }] }]}>
                        <View style={styles.sheetHandle} />
                        <Text style={styles.purchaseTitle}>Purchase Gift</Text>

                        {/* Gift item */}
                        <View style={styles.purchaseGiftRow}>
                            <View style={styles.purchaseGiftIcon}>
                                <Text style={{ fontSize: 32 }}>{selectedGift.icon}</Text>
                            </View>
                            <View style={{ flex: 1 }}>
                                <View style={styles.purchaseGiftNameRow}>
                                    <Text style={styles.purchaseGiftName}>{selectedGift.name}</Text>
                                    <Text style={styles.purchaseGiftCoin}>🪙 {selectedGift.coins}</Text>
                                </View>
                                <Text style={styles.purchaseGiftDesc}>
                                    Get it now and the rest after 24 hours, each available for 7 days.
                                </Text>
                            </View>
                        </View>

                        {/* Quantity */}
                        <Text style={styles.purchaseLabel}>Quantity</Text>
                        <View style={styles.qtyDisplay}>
                            <Text style={styles.qtyValue}>{quantity}</Text>
                            <View style={styles.qtyCoinsRow}>
                                <Text style={styles.qtyCoinIcon}>🪙</Text>
                                <Text style={styles.qtyCoinValue}>{quantity * selectedGift.coins}</Text>
                            </View>
                        </View>

                        {/* Quantity pills */}
                        <View style={styles.qtyPills}>
                            {QUANTITY_PILLS.map(q => (
                                <TouchableOpacity
                                    key={q.qty}
                                    style={[styles.qtyPill, quantity === q.qty && styles.qtyPillActive]}
                                    onPress={() => setQuantity(q.qty)}
                                >
                                    <Text style={[styles.qtyPillText, quantity === q.qty && styles.qtyPillTextActive]}>
                                        {q.qty}
                                    </Text>
                                    <Text style={[styles.qtyPillCoins, quantity === q.qty && styles.qtyPillTextActive]}>
                                        {q.coins}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* Get button */}
                        <TouchableOpacity style={styles.getGiftBtn} onPress={closePurchase}>
                            <Text style={styles.getGiftBtnText}>
                                Get {quantity} (For {quantity * selectedGift.coins} Coins)
                            </Text>
                        </TouchableOpacity>
                    </Animated.View>
                </Modal>
            )}
        </SafeAreaView>
    );
}

// ── Balance card styles ────────────────────────────────────
const cardStyles = StyleSheet.create({
    card: {
        borderRadius: Radius.lg, padding: Spacing.lg,
        overflow: 'hidden', position: 'relative', marginBottom: Spacing.lg,
    },
    fadedD: {
        position: 'absolute', left: 8, top: '10%',
        fontSize: 90, fontWeight: '900',
        color: 'rgba(255,255,255,0.10)', letterSpacing: -4,
    },
    topRow: {
        flexDirection: 'row', justifyContent: 'space-between',
        alignItems: 'flex-start', marginBottom: Spacing.md,
    },
    label: { color: 'rgba(255,255,255,0.70)', fontSize: FontSizes.xs, marginBottom: 4 },
    amountRow: { flexDirection: 'row', alignItems: 'center' },
    cashAmount: { color: '#fff', fontSize: FontSizes.xl, fontWeight: '800' },
    separator: { color: 'rgba(255,255,255,0.4)', fontSize: FontSizes.xl },
    coinIcon: { fontSize: 16, marginRight: 2 },
    coinAmount: { color: '#fff', fontSize: FontSizes.xl, fontWeight: '800' },
    currencyPill: {
        flexDirection: 'row', alignItems: 'center', gap: 3,
        backgroundColor: 'rgba(0,0,0,0.30)',
        paddingHorizontal: 8, paddingVertical: 5,
        borderRadius: Radius.full,
    },
    flag: { fontSize: 12 },
    currencyText: { color: '#fff', fontSize: FontSizes.xs, fontWeight: '600' },
    arrow: { color: 'rgba(255,255,255,0.65)', fontSize: 10 },
    btnRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.lg },
    getCoinsBtn: {
        backgroundColor: '#22C55E',
        paddingHorizontal: Spacing.lg, paddingVertical: 10,
        borderRadius: Radius.full,
    },
    getCoinsBtnText: { color: '#fff', fontSize: FontSizes.sm, fontWeight: '700' },
    historyText: { color: 'rgba(255,255,255,0.80)', fontSize: FontSizes.xs, fontWeight: '500' },
});

// ── Transaction view styles ────────────────────────────────
const txStyles = StyleSheet.create({
    badgeOuter: {
        width: 76, height: 76, borderRadius: 38,
        backgroundColor: 'rgba(124,58,237,0.30)',
        justifyContent: 'center', alignItems: 'center',
        marginTop: Spacing.lg, marginBottom: -36, zIndex: 10,
    },
    badgeInner: {
        width: 58, height: 58, borderRadius: 29,
        backgroundColor: Colors.primary,
        justifyContent: 'center', alignItems: 'center',
        borderWidth: 3, borderColor: Colors.primaryLight,
    },
    check: { color: '#fff', fontSize: 26, fontWeight: '800' },
    card: {
        width: '100%', backgroundColor: '#231640',
        borderRadius: 20, paddingTop: 48,
        paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl,
        alignItems: 'center', marginBottom: Spacing.xl,
    },
    title: { color: '#fff', fontSize: FontSizes.xl, fontWeight: '700', textAlign: 'center', marginBottom: 4 },
    sub: { color: 'rgba(255,255,255,0.55)', fontSize: FontSizes.sm, textAlign: 'center', marginBottom: Spacing.lg },
    amountRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: Spacing.md },
    coinIcon: { fontSize: 28 },
    amount: { color: '#fff', fontSize: 32, fontWeight: '800' },
    statusPill: {
        backgroundColor: 'rgba(22,101,52,0.6)', borderWidth: 1, borderColor: '#166534',
        paddingHorizontal: Spacing.lg, paddingVertical: 8, borderRadius: Radius.md, marginBottom: Spacing.lg,
    },
    statusPillText: { color: '#4ADE80', fontSize: FontSizes.sm, fontWeight: '600' },
    detailsTitle: { color: '#fff', fontSize: FontSizes.md, fontWeight: '700', alignSelf: 'flex-start', marginBottom: Spacing.sm },
    detailRow: {
        width: '100%', flexDirection: 'row', justifyContent: 'space-between',
        paddingVertical: 8, borderBottomWidth: 0.5, borderBottomColor: 'rgba(255,255,255,0.07)',
    },
    detailLabel: { color: 'rgba(255,255,255,0.50)', fontSize: FontSizes.sm, flex: 1 },
    detailValue: { color: '#fff', fontSize: FontSizes.sm, fontWeight: '500', textAlign: 'right', flex: 1 },
    detailValuePurple: { color: Colors.primaryLight },
    downloadBtn: {
        width: '100%', backgroundColor: Colors.primary,
        borderRadius: Radius.full, paddingVertical: 17, alignItems: 'center',
    },
    downloadBtnText: { color: '#fff', fontSize: FontSizes.md, fontWeight: '700' },
});

// ── Get Coins screen styles ────────────────────────────────
const gcStyles = StyleSheet.create({
    purpleSection: {
        backgroundColor: '#1A0A35',
        paddingBottom: Spacing.md,
    },
    darkSection: {
        flex: 1,
        backgroundColor: '#0F0F0F',
        borderTopLeftRadius: 0,
        borderTopRightRadius: 0,
    },
    darkScroll: {
        paddingHorizontal: Spacing.lg,
        paddingTop: Spacing.lg,
        paddingBottom: 100,
    },
    qtyLabel: {
        color: Colors.textSecondary,
        fontSize: FontSizes.sm,
        fontWeight: '600',
        marginBottom: Spacing.sm,
    },
    // Selected quantity display
    selectedRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: Colors.surface,
        borderRadius: Radius.md,
        borderWidth: 1,
        borderColor: Colors.border,
        paddingHorizontal: Spacing.md,
        paddingVertical: 13,
        marginBottom: Spacing.md,
    },
    selectedLeft: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    selectedCoin: { fontSize: 16 },
    selectedQty: { color: Colors.textPrimary, fontSize: FontSizes.md, fontWeight: '600' },
    selectedPrice: { color: Colors.textSecondary, fontSize: FontSizes.md, fontWeight: '600' },
    // 3-col grid
    pkgGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: Spacing.xl,
    },
    pkgCell: {
        flexDirection: 'row',
        alignItems: 'center',
        width: (SCREEN_W - Spacing.lg * 2 - 16) / 3,
        backgroundColor: Colors.surface,
        borderRadius: Radius.md,
        borderWidth: 1,
        borderColor: Colors.border,
        paddingHorizontal: 8,
        paddingVertical: 11,
        gap: 2,
    },
    pkgCellActive: { backgroundColor: 'rgba(124,58,237,0.15)', borderColor: Colors.primary },
    pkgCoin: { fontSize: 12 },
    pkgQty: { color: Colors.textSecondary, fontSize: FontSizes.xs, fontWeight: '600' },
    pkgSep: { color: Colors.border, fontSize: FontSizes.xs },
    pkgPrice: { color: Colors.textSecondary, fontSize: FontSizes.xs },
    pkgTextActive: { color: Colors.primary },
    // Button
    getBtn: {
        backgroundColor: Colors.primary,
        borderRadius: Radius.full,
        paddingVertical: 16,
        alignItems: 'center',
    },
    getBtnDisabled: { opacity: 0.45 },
    getBtnText: { color: '#fff', fontSize: FontSizes.md, fontWeight: '700' },
});

// ── Main styles ────────────────────────────────────────────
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
    backIcon: { color: '#fff', fontSize: 24, fontWeight: '300', lineHeight: 28, marginTop: -2 },
    headerTitle: { color: '#fff', fontSize: FontSizes.lg, fontWeight: '700' },

    // Main tabs
    mainTabs: {
        flexDirection: 'row', borderBottomWidth: 0.5,
        borderBottomColor: Colors.border, marginBottom: Spacing.md,
    },
    mainTabItem: { flex: 1, alignItems: 'center', paddingVertical: 10, position: 'relative' },
    mainTabText: { color: Colors.textSecondary, fontSize: FontSizes.sm, fontWeight: '500' },
    mainTabTextActive: { color: Colors.textPrimary, fontWeight: '700' },
    mainTabUnderline: {
        position: 'absolute', bottom: 0, left: '10%', right: '10%',
        height: 2, borderRadius: 1, backgroundColor: Colors.textPrimary,
    },

    // Filter chips
    filterRow: { marginBottom: Spacing.md },
    filterChip: {
        paddingHorizontal: 14, paddingVertical: 6,
        borderRadius: Radius.full, marginRight: 8,
        backgroundColor: Colors.surface,
    },
    filterChipActive: { backgroundColor: Colors.primary },
    filterChipText: { color: Colors.textSecondary, fontSize: FontSizes.xs, fontWeight: '500' },
    filterChipTextActive: { color: '#fff', fontWeight: '600' },

    // Gift grid
    giftGrid: {
        flexDirection: 'row', flexWrap: 'wrap',
        gap: 10,
    },
    giftCell: {
        width: (SCREEN_W - Spacing.lg * 2 - 30) / 4,
        alignItems: 'center',
    },
    giftIconBox: {
        width: 52, height: 52, borderRadius: 12,
        backgroundColor: Colors.surface,
        justifyContent: 'center', alignItems: 'center',
        marginBottom: 4,
    },
    giftIconEmoji: { fontSize: 28 },
    giftName: { color: Colors.textPrimary, fontSize: 10, textAlign: 'center', marginBottom: 2 },
    giftCoinsRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
    giftCoinIcon: { fontSize: 10 },
    giftCoins: { color: Colors.textSecondary, fontSize: 10 },

    // Received gifts
    receivedList: { gap: Spacing.md },
    receivedRow: {
        flexDirection: 'row', alignItems: 'center', gap: 12,
        paddingVertical: 12,
        borderBottomWidth: 0.5, borderBottomColor: Colors.border,
    },
    receivedAvatar: {
        width: 40, height: 40, borderRadius: 20,
        backgroundColor: Colors.primary,
        justifyContent: 'center', alignItems: 'center',
    },
    receivedAvatarText: { color: '#fff', fontSize: FontSizes.md, fontWeight: '700' },
    receivedInfo: { flex: 1 },
    receivedText: { color: Colors.textPrimary, fontSize: FontSizes.sm, lineHeight: 18 },
    receivedSender: { fontWeight: '700' },
    receivedTime: { color: Colors.textSecondary, fontSize: FontSizes.xs, marginTop: 2 },
    receivedGiftIcon: { width: 48, height: 48, justifyContent: 'center', alignItems: 'center' },

    // Get Coins
    sectionLabel: { color: Colors.textSecondary, fontSize: FontSizes.sm, fontWeight: '600', marginBottom: Spacing.sm, marginTop: Spacing.md },
    coinPkgRow: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        backgroundColor: Colors.surface, borderRadius: Radius.md,
        borderWidth: 1, borderColor: Colors.border,
        paddingHorizontal: Spacing.md, paddingVertical: 14, marginBottom: 8,
    },
    coinPkgRowActive: { borderColor: Colors.primary, backgroundColor: 'rgba(124,58,237,0.1)' },
    coinPkgLeft: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    coinIcon2: { fontSize: 16 },
    coinPkgQty: { color: Colors.textPrimary, fontSize: FontSizes.md, fontWeight: '600' },
    coinPkgPrice: { color: Colors.textPrimary, fontSize: FontSizes.md, fontWeight: '600' },
    getBtn: {
        backgroundColor: Colors.primary, borderRadius: Radius.full,
        paddingVertical: 16, alignItems: 'center', marginTop: Spacing.lg,
    },
    getBtnDisabled: { opacity: 0.45 },
    getBtnText: { color: '#fff', fontSize: FontSizes.md, fontWeight: '700' },

    // Purchase history
    historyRow: {
        flexDirection: 'row', alignItems: 'center', gap: 12,
        paddingVertical: 14,
        borderBottomWidth: 0.5, borderBottomColor: Colors.border,
    },
    historyIcon: {
        width: 38, height: 38, borderRadius: 19,
        backgroundColor: 'rgba(124,58,237,0.15)',
        borderWidth: 1, borderColor: 'rgba(124,58,237,0.3)',
        justifyContent: 'center', alignItems: 'center',
    },
    historyArrow: { color: Colors.primary, fontSize: 16, fontWeight: '700' },
    historyInfo: { flex: 1 },
    historySource: { color: Colors.textPrimary, fontSize: FontSizes.sm, fontWeight: '600', marginBottom: 2 },
    historyDate: { color: Colors.textSecondary, fontSize: FontSizes.xs },
    historyRight: { alignItems: 'flex-end', gap: 4 },
    coinBadge: { flexDirection: 'row', alignItems: 'center', gap: 3 },
    coinBadgeIcon: { fontSize: 12 },
    coinBadgeAmt: { color: Colors.textPrimary, fontSize: FontSizes.sm, fontWeight: '700' },
    statusBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
    statusText: { fontSize: FontSizes.xs, fontWeight: '600' },

    // Purchase gift sheet
    modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)' },
    purchaseSheet: {
        position: 'absolute', bottom: 0, left: 0, right: 0,
        backgroundColor: '#1C1030',
        borderTopLeftRadius: 24, borderTopRightRadius: 24,
        paddingHorizontal: Spacing.lg,
        paddingBottom: 36, paddingTop: 12,
    },
    sheetHandle: {
        width: 40, height: 4, borderRadius: 2,
        backgroundColor: 'rgba(255,255,255,0.25)',
        alignSelf: 'center', marginBottom: Spacing.lg,
    },
    purchaseTitle: { color: '#fff', fontSize: FontSizes.md, fontWeight: '700', textAlign: 'center', marginBottom: Spacing.lg },
    purchaseGiftRow: { flexDirection: 'row', gap: 12, marginBottom: Spacing.lg },
    purchaseGiftIcon: { width: 52, height: 52, backgroundColor: Colors.surface, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
    purchaseGiftNameRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
    purchaseGiftName: { color: '#fff', fontSize: FontSizes.md, fontWeight: '700' },
    purchaseGiftCoin: { color: Colors.textSecondary, fontSize: FontSizes.sm },
    purchaseGiftDesc: { color: Colors.textSecondary, fontSize: FontSizes.xs, lineHeight: 16 },
    purchaseLabel: { color: Colors.textSecondary, fontSize: FontSizes.sm, fontWeight: '500', marginBottom: Spacing.sm },
    qtyDisplay: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: Spacing.md,
    },
    qtyValue: { color: '#fff', fontSize: FontSizes.xl, fontWeight: '700' },
    qtyCoinsRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    qtyCoinIcon: { fontSize: 14 },
    qtyCoinValue: { color: Colors.textSecondary, fontSize: FontSizes.sm },
    qtyPills: {
        flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: Spacing.lg,
    },
    qtyPill: {
        paddingHorizontal: 14, paddingVertical: 8,
        borderRadius: Radius.md, backgroundColor: Colors.surface,
        borderWidth: 1, borderColor: Colors.border,
        alignItems: 'center',
    },
    qtyPillActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
    qtyPillText: { color: Colors.textSecondary, fontSize: FontSizes.sm, fontWeight: '600' },
    qtyPillCoins: { color: Colors.textSecondary, fontSize: FontSizes.xs },
    qtyPillTextActive: { color: '#fff' },
    getGiftBtn: {
        backgroundColor: Colors.primary, borderRadius: Radius.full,
        paddingVertical: 16, alignItems: 'center',
    },
    getGiftBtnText: { color: '#fff', fontSize: FontSizes.md, fontWeight: '700' },

    homeIndicator: {
        width: 134, height: 5, borderRadius: 3,
        backgroundColor: Colors.border,
        alignSelf: 'center', marginTop: Spacing.xl,
    },
});