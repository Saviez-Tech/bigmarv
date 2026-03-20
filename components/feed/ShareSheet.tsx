// components/feed/ShareSheet.tsx
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    Linking,
    Modal,
    Platform,
    ScrollView,
    Share,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from 'react-native';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const SHEET_HEIGHT = SCREEN_HEIGHT * 0.42;

interface Props {
    visible: boolean;
    onClose: () => void;
    videoUrl?: string;
    videoTitle?: string;
}

// ── Social options — no users, only platforms ──────────────
const SOCIALS = [
    {
        id: 'copy',
        label: 'Copy Link',
        bg: '#2D2D2D',
        icon: '🔗',
    },
    {
        id: 'save',
        label: 'Save\nVideo',
        bg: '#2D2D2D',
        icon: '⬇',
    },
    {
        id: 'whatsapp',
        label: 'WhatsApp',
        bg: '#25D366',
        icon: '💬',
    },
    {
        id: 'facebook',
        label: 'Facebook',
        bg: '#1877F2',
        icon: 'f',
    },
    {
        id: 'instagram',
        label: 'Instagram',
        bg: '#E1306C',
        icon: '📷',
    },
    {
        id: 'twitter',
        label: 'X (Twitter)',
        bg: '#000000',
        icon: '𝕏',
    },
    {
        id: 'telegram',
        label: 'Telegram',
        bg: '#2AABEE',
        icon: '✈',
    },
    {
        id: 'tiktok',
        label: 'TikTok',
        bg: '#010101',
        icon: '♪',
    },
];

export const ShareSheet: React.FC<Props> = ({
    visible, onClose, videoUrl = 'https://bigmarv.app/video/1', videoTitle = 'Check this out!',
}) => {
    const slideAnim = useRef(new Animated.Value(SHEET_HEIGHT)).current;
    const [search, setSearch] = useState('');
    const [copied, setCopied] = useState(false);
    const [saved, setSaved] = useState(false);

    const filtered = SOCIALS.filter(s =>
        s.label.toLowerCase().includes(search.toLowerCase())
    );

    useEffect(() => {
        if (visible) {
            Animated.spring(slideAnim, {
                toValue: 0, tension: 65, friction: 11, useNativeDriver: true,
            }).start();
        } else {
            Animated.timing(slideAnim, {
                toValue: SHEET_HEIGHT, duration: 250, useNativeDriver: true,
            }).start();
            setSearch('');
            setCopied(false);
            setSaved(false);
        }
    }, [visible]);

    const handlePress = async (id: string) => {
        switch (id) {
            case 'copy':
                // Clipboard copy — install @react-native-clipboard/clipboard
                // Clipboard.setString(videoUrl);
                setCopied(true);
                setTimeout(() => { setCopied(false); onClose(); }, 1200);
                break;
            case 'save':
                setSaved(true);
                setTimeout(() => { setSaved(false); onClose(); }, 1200);
                break;
            case 'whatsapp':
                await Linking.openURL(`whatsapp://send?text=${encodeURIComponent(`${videoTitle} ${videoUrl}`)}`);
                onClose();
                break;
            case 'facebook':
                await Linking.openURL(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(videoUrl)}`);
                onClose();
                break;
            case 'instagram':
                await Linking.openURL('instagram://');
                onClose();
                break;
            case 'twitter':
                await Linking.openURL(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`${videoTitle} ${videoUrl}`)}`);
                onClose();
                break;
            case 'telegram':
                await Linking.openURL(`tg://msg?text=${encodeURIComponent(`${videoTitle} ${videoUrl}`)}`);
                onClose();
                break;
            default:
                await Share.share({ message: `${videoTitle} ${videoUrl}` });
                onClose();
        }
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
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.backdrop} />
            </TouchableWithoutFeedback>

            <Animated.View style={[styles.sheet, { transform: [{ translateY: slideAnim }] }]}>
                {/* Handle */}
                <View style={styles.handle} />

                {/* Title */}
                <Text style={styles.title}>Share To</Text>

                {/* Search */}
                <View style={styles.searchWrapper}>
                    <Text style={styles.searchIcon}>🔍</Text>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search"
                        placeholderTextColor={Colors.textPlaceholder}
                        value={search}
                        onChangeText={setSearch}
                    />
                </View>

                {/* Social icons */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.socialsRow}
                >
                    {filtered.map(social => (
                        <TouchableOpacity
                            key={social.id}
                            style={styles.socialItem}
                            onPress={() => handlePress(social.id)}
                            activeOpacity={0.75}
                        >
                            <View style={[styles.socialCircle, { backgroundColor: social.bg }]}>
                                {social.id === 'copy' && copied
                                    ? <Text style={styles.socialIconText}>✓</Text>
                                    : social.id === 'save' && saved
                                        ? <Text style={styles.socialIconText}>✓</Text>
                                        : <Text style={[
                                            styles.socialIconText,
                                            social.id === 'facebook' && styles.fbIcon,
                                        ]}>
                                            {social.icon}
                                        </Text>
                                }
                            </View>
                            <Text style={styles.socialLabel}>{social.label}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                <View style={styles.homeIndicator} />
            </Animated.View>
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
        paddingBottom: Platform.OS === 'ios' ? 20 : 8,
    },
    handle: {
        width: 40, height: 4, borderRadius: 2,
        backgroundColor: Colors.border,
        alignSelf: 'center', marginTop: 10, marginBottom: 12,
    },
    title: {
        color: Colors.textPrimary,
        fontSize: FontSizes.md,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: Spacing.md,
    },
    searchWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        borderRadius: Radius.md,
        marginHorizontal: Spacing.lg,
        paddingHorizontal: Spacing.md,
        marginBottom: Spacing.lg,
        gap: 8,
    },
    searchIcon: { fontSize: 14 },
    searchInput: {
        flex: 1,
        color: Colors.textPrimary,
        fontSize: FontSizes.sm,
        paddingVertical: Platform.OS === 'ios' ? 10 : 8,
    },
    socialsRow: {
        paddingHorizontal: Spacing.lg,
        gap: 20,
        alignItems: 'flex-start',
    },
    socialItem: { alignItems: 'center', gap: 6, width: 64 },
    socialCircle: {
        width: 56, height: 56, borderRadius: 28,
        justifyContent: 'center', alignItems: 'center',
    },
    socialIconText: {
        fontSize: 22,
        color: '#fff',
        textAlign: 'center',
    },
    fbIcon: {
        fontSize: 26,
        fontWeight: '700',
    },
    socialLabel: {
        color: Colors.textSecondary,
        fontSize: FontSizes.xs,
        textAlign: 'center',
    },
    homeIndicator: {
        width: 134, height: 5, borderRadius: 3,
        backgroundColor: Colors.border,
        alignSelf: 'center',
        marginTop: Spacing.lg,
    },
});