// components/feed/GiftSheet.tsx
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    FlatList,
    Modal,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from 'react-native';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const SHEET_HEIGHT = SCREEN_HEIGHT * 0.52;

// ── Gift data ──────────────────────────────────────────────
const GIFTS = [
    { id: '1', name: 'Minecraft', icon: '🧱', coins: 25 },
    { id: '2', name: 'Crown', icon: '👑', coins: 49 },
    { id: '3', name: 'Sphere', icon: '🔴', coins: 32 },
    { id: '4', name: 'Hashtag', icon: '#️⃣', coins: 17 },
    { id: '5', name: 'Akpa Ego', icon: '💰', coins: 249 },
    { id: '6', name: 'Safe', icon: '🔒', coins: 999 },
    { id: '7', name: 'Trophy', icon: '🏆', coins: 199 },
    { id: '8', name: 'Yapper', icon: '💬', coins: 20 },
    { id: '9', name: 'Rocket', icon: '🚀', coins: 55 },
    { id: '10', name: 'Diamond', icon: '💎', coins: 499 },
    { id: '11', name: 'Fire', icon: '🔥', coins: 35 },
    { id: '12', name: 'Star', icon: '⭐', coins: 10 },
    { id: '13', name: 'Heart', icon: '❤️', coins: 15 },
    { id: '14', name: 'Unicorn', icon: '🦄', coins: 699 },
    { id: '15', name: 'Money Bag', icon: '💵', coins: 150 },
    { id: '16', name: 'Lightning', icon: '⚡', coins: 29 },
];

interface Props {
    visible: boolean;
    onClose: () => void;
    creatorName?: string;
}

export const GiftSheet: React.FC<Props> = ({ visible, onClose, creatorName = 'creator' }) => {
    const slideAnim = useRef(new Animated.Value(SHEET_HEIGHT)).current;
    const [selected, setSelected] = useState<string | null>(null);
    const [sent, setSent] = useState(false);
    const sentAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (visible) {
            setSelected(null);
            setSent(false);
            Animated.spring(slideAnim, {
                toValue: 0, tension: 65, friction: 11, useNativeDriver: true,
            }).start();
        } else {
            Animated.timing(slideAnim, {
                toValue: SHEET_HEIGHT, duration: 250, useNativeDriver: true,
            }).start();
        }
    }, [visible]);

    const handleSend = () => {
        if (!selected) return;
        setSent(true);
        Animated.sequence([
            Animated.timing(sentAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
            Animated.delay(1500),
            Animated.timing(sentAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
        ]).start(() => {
            setSent(false);
            setSelected(null);
            onClose();
        });
    };

    const selectedGift = GIFTS.find(g => g.id === selected);

    if (!visible) return null;

    return (
        <Modal
            visible={visible}
            transparent
            animationType="none"
            onRequestClose={onClose}
            statusBarTranslucent
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.backdrop} />
            </TouchableWithoutFeedback>

            <Animated.View style={[styles.sheet, { transform: [{ translateY: slideAnim }] }]}>
                {/* Handle */}
                <View style={styles.handle} />

                {/* Title */}
                <Text style={styles.title}>Select Gift</Text>

                {/* Gift grid */}
                <FlatList
                    data={GIFTS}
                    keyExtractor={item => item.id}
                    numColumns={4}
                    contentContainerStyle={styles.grid}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => {
                        const isSelected = selected === item.id;
                        return (
                            <TouchableOpacity
                                style={[styles.giftItem, isSelected && styles.giftItemSelected]}
                                onPress={() => setSelected(isSelected ? null : item.id)}
                                activeOpacity={0.75}
                            >
                                {/* Gift icon */}
                                <View style={[styles.giftIconWrapper, isSelected && styles.giftIconSelected]}>
                                    <Text style={styles.giftIcon}>{item.icon}</Text>
                                </View>

                                {/* Gift name */}
                                <Text style={styles.giftName} numberOfLines={1}>{item.name}</Text>

                                {/* Coin count OR Send button */}
                                {isSelected ? (
                                    <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
                                        <Text style={styles.sendBtnText}>Send</Text>
                                    </TouchableOpacity>
                                ) : (
                                    <View style={styles.coinRow}>
                                        <Text style={styles.coinIcon}>🪙</Text>
                                        <Text style={styles.coinCount}>{item.coins}</Text>
                                    </View>
                                )}
                            </TouchableOpacity>
                        );
                    }}
                />

                {/* Bottom bar — shows selected gift summary */}
                <View style={styles.bottomBar}>
                    {selectedGift ? (
                        <View style={styles.selectedSummary}>
                            <Text style={styles.selectedText}>
                                <Text style={styles.selectedIcon}>{selectedGift.icon}</Text>
                                {'  '}{selectedGift.name}
                            </Text>
                            <View style={styles.coinRowInline}>
                                <Text style={styles.coinIcon}>🪙</Text>
                                <Text style={styles.selectedCoins}>{selectedGift.coins} coins</Text>
                            </View>
                            <TouchableOpacity style={styles.confirmSendBtn} onPress={handleSend}>
                                <Text style={styles.confirmSendText}>Send Gift</Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <View style={styles.homeIndicatorWrapper}>
                            <View style={styles.homeIndicator} />
                        </View>
                    )}
                </View>
            </Animated.View>

            {/* Sent animation overlay */}
            {sent && (
                <Animated.View
                    style={[styles.sentOverlay, { opacity: sentAnim }]}
                    pointerEvents="none"
                >
                    <Text style={styles.sentEmoji}>{selectedGift?.icon ?? '🎁'}</Text>
                    <Text style={styles.sentText}>Gift Sent! 🎉</Text>
                </Animated.View>
            )}
        </Modal>
    );
};

const styles = StyleSheet.create({
    backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' },
    sheet: {
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height: SHEET_HEIGHT,
        backgroundColor: Colors.background,
        borderTopLeftRadius: 20, borderTopRightRadius: 20,
    },
    handle: {
        width: 40, height: 4, borderRadius: 2,
        backgroundColor: Colors.border,
        alignSelf: 'center', marginTop: 10, marginBottom: 8,
    },
    title: {
        color: Colors.textPrimary,
        fontSize: FontSizes.md,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: Spacing.md,
    },
    grid: {
        paddingHorizontal: Spacing.md,
        paddingBottom: Spacing.lg,
    },
    // Each gift cell
    giftItem: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: Spacing.sm,
        paddingHorizontal: 4,
        marginHorizontal: 2,
        marginBottom: Spacing.sm,
        borderRadius: Radius.md,
    },
    giftItemSelected: {
        backgroundColor: 'rgba(124,58,237,0.08)',
        borderWidth: 1,
        borderColor: Colors.primaryLight,
    },
    giftIconWrapper: {
        width: 52,
        height: 52,
        borderRadius: 12,
        backgroundColor: Colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 4,
    },
    giftIconSelected: {
        backgroundColor: 'rgba(124,58,237,0.15)',
    },
    giftIcon: { fontSize: 28 },
    giftName: {
        color: Colors.textPrimary,
        fontSize: 10,
        textAlign: 'center',
        marginBottom: 3,
        fontWeight: '500',
    },
    coinRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
    },
    coinRowInline: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 3,
    },
    coinIcon: { fontSize: 10 },
    coinCount: { color: Colors.textSecondary, fontSize: 10 },
    // Send button inside selected gift cell
    sendBtn: {
        backgroundColor: Colors.primary,
        borderRadius: Radius.full,
        paddingHorizontal: 12,
        paddingVertical: 3,
    },
    sendBtnText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '700',
    },
    // Bottom bar
    bottomBar: {
        borderTopWidth: 0.5,
        borderTopColor: Colors.border,
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.sm,
        paddingBottom: Platform.OS === 'ios' ? 24 : Spacing.md,
    },
    selectedSummary: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    selectedText: {
        color: Colors.textPrimary,
        fontSize: FontSizes.sm,
        fontWeight: '600',
        flex: 1,
    },
    selectedIcon: { fontSize: 18 },
    selectedCoins: {
        color: Colors.textSecondary,
        fontSize: FontSizes.xs,
    },
    confirmSendBtn: {
        backgroundColor: Colors.primary,
        borderRadius: Radius.full,
        paddingHorizontal: 20,
        paddingVertical: 8,
    },
    confirmSendText: {
        color: '#fff',
        fontSize: FontSizes.sm,
        fontWeight: '600',
    },
    homeIndicatorWrapper: { alignItems: 'center', paddingVertical: 4 },
    homeIndicator: {
        width: 134, height: 5, borderRadius: 3,
        backgroundColor: Colors.border,
    },
    // Sent overlay
    sentOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.6)',
        zIndex: 9999,
    },
    sentEmoji: { fontSize: 72, marginBottom: 16 },
    sentText: {
        color: '#fff',
        fontSize: FontSizes.xxl,
        fontWeight: '700',
    },
});