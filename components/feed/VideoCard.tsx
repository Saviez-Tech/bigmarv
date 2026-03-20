// components/feed/VideoCard.tsx
import { CommentSheet } from '@/components/feed/CommentSheet';
import { GiftSheet } from '@/components/feed/GiftSheet';
import { ShareSheet } from '@/components/feed/ShareSheet';
import { Colors } from '@/constants/Colors';
import { TAB_METRICS } from '@/constants/tabMetrics';
import { FontSizes } from '@/constants/theme';
import { formatCount, VideoItem } from '@/data/videos';
import { useVideoPlayer, VideoView } from 'expo-video';
import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Image,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

interface Props {
    item: VideoItem;
    isActive: boolean;
    cardHeight: number;
}

export const VideoCard: React.FC<Props> = ({ item, isActive, cardHeight }) => {
    const insets = useSafeAreaInsets();

    // ── BOTTOM_PAD: everything sits above here ──
    // = total tab bar height + safe area bottom + margin from bar + BOTTOM_INSET
    const BOTTOM_PAD = TAB_METRICS.TOTAL + insets.bottom + TAB_METRICS.BOTTOM_INSET + 12;

    const [captionExpanded, setCaptionExpanded] = useState(false);
    const [commentsOpen, setCommentsOpen] = useState(false);
    const [shareOpen, setShareOpen] = useState(false);
    const [giftOpen, setGiftOpen] = useState(false);
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(item.stats.likes);
    const [following, setFollowing] = useState(item.creator.isFollowing);
    const [isPlaying, setIsPlaying] = useState(false);

    const playIconOpacity = useRef(new Animated.Value(0)).current;
    const heartScale = useRef(new Animated.Value(1)).current;

    const player = useVideoPlayer(item.videoUrl, p => {
        p.loop = true;
        p.muted = false;
        p.pause();
    });

    useEffect(() => {
        if (isActive) { player.play(); setIsPlaying(true); }
        else { player.pause(); player.currentTime = 0; setIsPlaying(false); }
    }, [isActive]);

    const flashIcon = () => {
        Animated.sequence([
            Animated.timing(playIconOpacity, { toValue: 1, duration: 80, useNativeDriver: true }),
            Animated.delay(500),
            Animated.timing(playIconOpacity, { toValue: 0, duration: 200, useNativeDriver: true }),
        ]).start();
    };

    const handleTap = () => {
        flashIcon();
        if (isPlaying) { player.pause(); setIsPlaying(false); }
        else { player.play(); setIsPlaying(true); }
    };

    const handleLike = () => {
        const next = !liked;
        setLiked(next);
        setLikeCount(c => next ? c + 1 : c - 1);
        Animated.sequence([
            Animated.timing(heartScale, { toValue: 1.35, duration: 100, useNativeDriver: true }),
            Animated.timing(heartScale, { toValue: 1, duration: 100, useNativeDriver: true }),
        ]).start();
    };

    return (
        <View style={[styles.container, { height: cardHeight }]}>

            {/* ── Full-screen video ── */}
            <TouchableWithoutFeedback onPress={handleTap}>
                <View style={StyleSheet.absoluteFill}>
                    <VideoView
                        player={player}
                        style={StyleSheet.absoluteFill}
                        contentFit="cover"
                        nativeControls={false}
                    />
                    <View style={styles.bottomFade} pointerEvents="none" />
                </View>
            </TouchableWithoutFeedback>

            {/* ── Play/Pause flash ── */}
            <Animated.View
                style={[styles.playPauseOverlay, { opacity: playIconOpacity }]}
                pointerEvents="none"
            >
                <View style={styles.playPauseCircle}>
                    {isPlaying ? <PauseIcon /> : <PlayIcon />}
                </View>
            </Animated.View>

            {/* ── TOP: General | Following ── */}
            <View
                style={[styles.topBar, { top: insets.top + (Platform.OS === 'ios' ? 8 : 12) }]}
                pointerEvents="none"
            >
                <Text style={styles.topBarText}>
                    <Text style={styles.topTabInactive}>General</Text>
                    <Text style={styles.topTabDivider}>{'  |  '}</Text>
                    <Text style={styles.topTabActive}>Following</Text>
                </Text>
            </View>

            {/* ── RIGHT: Action buttons ── */}
            <View style={[styles.rightActions, { bottom: BOTTOM_PAD + 8 }]}>
                <TouchableOpacity style={styles.avatarWrap}>
                    <Image source={{ uri: item.creator.avatarUrl }} style={styles.avatar} />
                    <View style={styles.plusBadge}>
                        <Text style={styles.plusBadgeText}>+</Text>
                    </View>
                </TouchableOpacity>

                <View style={{ height: 20 }} />

                <ActionBtn count={formatCount(likeCount)} onPress={handleLike}>
                    <Animated.View style={{ transform: [{ scale: heartScale }] }}>
                        <HeartIcon filled={liked} />
                    </Animated.View>
                </ActionBtn>

                <ActionBtn count={formatCount(item.stats.comments)} onPress={() => setCommentsOpen(true)}><CommentIcon /></ActionBtn>
                <ActionBtn count={formatCount(item.stats.shares)} onPress={() => setShareOpen(true)}><ShareIcon /></ActionBtn>
                <ActionBtn count={formatCount(item.stats.gifts)} onPress={() => setGiftOpen(true)}><GiftIcon /></ActionBtn>

                <TouchableOpacity style={styles.actionBtn}>
                    <DotsIcon />
                </TouchableOpacity>
            </View>

            {/* ── BOTTOM LEFT ── */}
            <View style={[styles.bottomLeft, { bottom: BOTTOM_PAD }]} pointerEvents="box-none">
                <View style={styles.creatorRow}>
                    <Text style={styles.username}>@{item.creator.username}</Text>
                    {item.creator.isVerified && (
                        <View style={styles.verifiedBadge}>
                            <Text style={styles.verifiedTick}>✓</Text>
                        </View>
                    )}
                    <TouchableOpacity
                        style={[styles.followBtn, following && styles.followingBtn]}
                        onPress={() => setFollowing(f => !f)}
                    >
                        <Text style={[styles.followBtnText, following && styles.followingBtnText]}>
                            {following ? 'Following' : 'Follow'}
                        </Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity activeOpacity={0.9} onPress={() => setCaptionExpanded(e => !e)}>
                    <Text style={styles.caption} numberOfLines={captionExpanded ? undefined : 1}>
                        {item.caption}
                    </Text>
                    {item.hashtags.length > 0 && (
                        <Text style={styles.hashtags} numberOfLines={1}>
                            {item.hashtags.map(h => `#${h}`).join(' ')}
                        </Text>
                    )}
                </TouchableOpacity>

                <View style={styles.soundRow}>
                    <Text style={styles.soundNote}>♪</Text>
                    <Text style={styles.soundText} numberOfLines={1}>
                        sound name. {item.sound.name} ({item.sound.artist})
                    </Text>
                </View>
            </View>

            {/* ── Comment sheet ── */}
            <CommentSheet
                videoId={item.id}
                visible={commentsOpen}
                onClose={() => setCommentsOpen(false)}
            />

            {/* ── Share sheet ── */}
            <ShareSheet
                visible={shareOpen}
                onClose={() => setShareOpen(false)}
                videoUrl={`https://bigmarv.app/video/${item.id}`}
                videoTitle={item.caption}
            />

            {/* ── Gift sheet ── */}
            <GiftSheet
                visible={giftOpen}
                onClose={() => setGiftOpen(false)}
                creatorName={item.creator.username}
            />

        </View>
    );
};

function ActionBtn({
    children, count, onPress,
}: {
    children: React.ReactNode;
    count: string;
    onPress?: () => void;
}) {
    return (
        <TouchableOpacity style={styles.actionBtn} onPress={onPress}>
            {children}
            <Text style={styles.actionCount}>{count}</Text>
        </TouchableOpacity>
    );
}

// ── Icons ──────────────────────────────────────────────────
const SZ = 28;
const IC = '#fff';

const HeartIcon = ({ filled }: { filled: boolean }) => (
    <Svg width={SZ} height={SZ} viewBox="0 0 24 24">
        <Path
            d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
            fill={filled ? Colors.primary : 'none'}
            stroke={filled ? Colors.primary : IC}
            strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
        />
    </Svg>
);
const CommentIcon = () => (
    <Svg width={SZ} height={SZ} viewBox="0 0 24 24" fill="none">
        <Path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
            stroke={IC} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);
const ShareIcon = () => (
    <Svg width={SZ} height={SZ} viewBox="0 0 24 24" fill="none">
        <Path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" stroke={IC} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M16 6l-4-4-4 4" stroke={IC} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M12 2v13" stroke={IC} strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
);
const GiftIcon = () => (
    <Svg width={SZ} height={SZ} viewBox="0 0 24 24" fill="none">
        <Path d="M20 12v10H4V12" stroke={IC} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M22 7H2v5h20V7z" stroke={IC} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M12 22V7" stroke={IC} strokeWidth={1.8} strokeLinecap="round" />
        <Path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" stroke={IC} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" stroke={IC} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);
const DotsIcon = () => (
    <Svg width={SZ} height={8} viewBox="0 0 28 8">
        <Path d="M2 4a2 2 0 1 0 4 0 2 2 0 0 0-4 0zm10 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0zm10 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0z" fill={IC} />
    </Svg>
);
const PlayIcon = () => (
    <Svg width={36} height={36} viewBox="0 0 24 24" fill={IC}>
        <Path d="M8 5v14l11-7z" />
    </Svg>
);
const PauseIcon = () => (
    <Svg width={36} height={36} viewBox="0 0 24 24" fill={IC}>
        <Path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
    </Svg>
);

// ── Styles ─────────────────────────────────────────────────
const styles = StyleSheet.create({
    container: { width: '100%', backgroundColor: '#000', overflow: 'hidden' },
    bottomFade: {
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '65%',
        backgroundColor: 'rgba(0,0,0,0.01)',
    },
    playPauseOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center', alignItems: 'center',
    },
    playPauseCircle: {
        width: 72, height: 72, borderRadius: 36,
        backgroundColor: 'rgba(0,0,0,0.50)',
        justifyContent: 'center', alignItems: 'center',
    },
    topBar: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
    topBarText: { fontSize: FontSizes.md, fontWeight: '600' },
    topTabInactive: { color: 'rgba(255,255,255,0.50)' },
    topTabDivider: { color: 'rgba(255,255,255,0.25)' },
    topTabActive: { color: '#fff', textDecorationLine: 'underline' },
    rightActions: { position: 'absolute', right: 10, alignItems: 'center' },
    avatarWrap: { position: 'relative', marginBottom: 4 },
    avatar: { width: 46, height: 46, borderRadius: 23, borderWidth: 2, borderColor: '#fff' },
    plusBadge: {
        position: 'absolute', bottom: -8, alignSelf: 'center',
        width: 18, height: 18, borderRadius: 9,
        backgroundColor: Colors.primary,
        justifyContent: 'center', alignItems: 'center',
        borderWidth: 1.5, borderColor: '#000',
    },
    plusBadgeText: { color: '#fff', fontSize: 13, fontWeight: '700', lineHeight: 15 },
    actionBtn: { alignItems: 'center', marginTop: 18 },
    actionCount: { color: '#fff', fontSize: FontSizes.xs, fontWeight: '600', marginTop: 3 },
    bottomLeft: { position: 'absolute', left: 12, right: 72 },
    creatorRow: {
        flexDirection: 'row', alignItems: 'center',
        gap: 6, marginBottom: 6, flexWrap: 'wrap',
    },
    username: { color: '#fff', fontSize: FontSizes.md, fontWeight: '700' },
    verifiedBadge: {
        width: 16, height: 16, borderRadius: 8,
        backgroundColor: Colors.primary,
        justifyContent: 'center', alignItems: 'center',
    },
    verifiedTick: { color: '#fff', fontSize: 9, fontWeight: '700' },
    followBtn: {
        paddingHorizontal: 14, paddingVertical: 4,
        borderRadius: 6, borderWidth: 1.5,
        borderColor: 'rgba(255,255,255,0.85)',
        backgroundColor: 'transparent',
    },
    followingBtn: { borderColor: 'rgba(255,255,255,0.35)' },
    followBtnText: { color: '#fff', fontSize: FontSizes.sm, fontWeight: '600' },
    followingBtnText: { color: 'rgba(255,255,255,0.5)' },
    caption: { color: '#fff', fontSize: FontSizes.sm, lineHeight: 19, marginBottom: 3 },
    hashtags: { color: Colors.primaryLight, fontSize: FontSizes.sm, fontWeight: '600', marginBottom: 5 },
    soundRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
    soundNote: { color: '#fff', fontSize: FontSizes.sm },
    soundText: { color: 'rgba(255,255,255,0.85)', fontSize: FontSizes.xs, flex: 1 },
});