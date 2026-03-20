// app/(tabs)/profile.tsx
import { ProfileMenu } from '@/components/profile/ProfileMenu';
import { PlayableVideo, ProfileVideoPlayer } from '@/components/profile/ProfileVideoPlayer';
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import {
    MY_PROFILE, OTHER_PROFILE,
    ProfileVideo, UserProfile, formatStat,
} from '@/data/profile';
import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    Image,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const COVER_HEIGHT = 200;
const AVATAR_SIZE = 90;
const AVATAR_OFFSET = AVATAR_SIZE / 2;
const COL_GAP = 2;
const COLS = 3;
const THUMB_SIZE = (SCREEN_WIDTH - COL_GAP * (COLS - 1)) / COLS;

// ── Switch here for demo. In production pass via route params ──
const USE_OWN_PROFILE = true;

type Tab = 'My Videos' | 'Liked' | 'Saved';

export default function ProfileScreen() {
    const profile: UserProfile = USE_OWN_PROFILE ? MY_PROFILE : OTHER_PROFILE;

    const [tab, setTab] = useState<Tab>('My Videos');
    const [following, setFollowing] = useState(false);
    const [activeVideo, setActiveVideo] = useState<PlayableVideo | null>(null);
    const [menuOpen, setMenuOpen] = useState(false);

    const scrollY = useRef(new Animated.Value(0)).current;

    const videosToShow: ProfileVideo[] =
        tab === 'My Videos' ? profile.videos :
            tab === 'Liked' ? profile.likedVideos :
                profile.savedVideos;

    const firstLink = profile.links?.[0];
    const extraLinks = (profile.links?.length ?? 0) - 1;

    const handleVideoPress = (video: ProfileVideo) => {
        setActiveVideo({
            id: video.id,
            videoUrl: video.videoUrl,
            thumbnailUrl: video.thumbnailUrl,
            caption: video.caption,
            views: video.views,
        });
    };

    return (
        <View style={styles.container}>
            <Animated.ScrollView
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
                    { useNativeDriver: true }
                )}
                scrollEventThrottle={16}
                showsVerticalScrollIndicator={false}
            >
                {/* ── Cover photo ── */}
                <View style={styles.coverWrapper}>
                    <Image source={{ uri: profile.coverUrl }} style={styles.cover} />

                    <SafeAreaView style={styles.topBarLeft} pointerEvents="box-none">
                        <TouchableOpacity style={styles.topBtn} onPress={() => router.back()}>
                            <Text style={styles.topBtnIcon}>‹</Text>
                        </TouchableOpacity>
                    </SafeAreaView>

                    {profile.isOwn && (
                        <SafeAreaView style={styles.topBarRight} pointerEvents="box-none">
                            <TouchableOpacity style={styles.topBtn} onPress={() => setMenuOpen(true)}>
                                <HamburgerIcon />
                            </TouchableOpacity>
                        </SafeAreaView>
                    )}
                </View>

                {/* ── Info section ── */}
                <View style={styles.infoSection}>
                    {/* Avatar row */}
                    <View style={styles.avatarRow}>
                        <View style={styles.avatarWrapper}>
                            <Image source={{ uri: profile.avatarUrl }} style={styles.avatar} />
                            {profile.isOnline && <View style={styles.onlineDot} />}
                        </View>
                        {profile.isOwn && (
                            <View style={styles.ownActions}>
                                <TouchableOpacity style={styles.shareBtn}>
                                    <ShareIcon />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.editBtn} onPress={() => router.push('/(tabs)/edit-profile')}>
                                    <Text style={styles.editBtnText}>Edit</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>

                    <Text style={styles.username}>@{profile.username}</Text>
                    <Text style={styles.bio}>{profile.bio}</Text>

                    {profile.isOwn && (
                        <View style={styles.metaRows}>
                            {profile.location && (
                                <View style={styles.metaRow}>
                                    <Text style={styles.metaIcon}>📍</Text>
                                    <Text style={styles.metaText}>{profile.location}</Text>
                                </View>
                            )}
                            {firstLink && (
                                <View style={styles.metaRow}>
                                    <Text style={styles.metaIcon}>🔗</Text>
                                    <Text style={styles.metaLink}>{firstLink.label}</Text>
                                    {extraLinks > 0 && (
                                        <Text style={styles.metaExtra}> + {extraLinks} more</Text>
                                    )}
                                </View>
                            )}
                        </View>
                    )}

                    {/* Stats */}
                    <View style={styles.statsRow}>
                        <StatItem value={profile.stats.following} label="Following" />
                        <View style={styles.statDivider} />
                        <StatItem value={profile.stats.followers} label="Followers" />
                        <View style={styles.statDivider} />
                        <StatItem value={profile.stats.posts} label="Posts" />
                    </View>

                    {/* Other user actions */}
                    {!profile.isOwn && (
                        <View style={styles.otherActions}>
                            <TouchableOpacity
                                style={[styles.followBtn, following && styles.followingBtn]}
                                onPress={() => setFollowing(f => !f)}
                            >
                                <PersonIcon color="#fff" />
                                <Text style={styles.followBtnText}>
                                    {following ? 'Following' : 'Follow'}
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.messageBtn}>
                                <MessageIcon />
                                <Text style={styles.messageBtnText}>Message</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.dotsBtn}>
                                <Text style={styles.dotsIcon}>⋯</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>

                {/* ── Tabs (own profile) ── */}
                {profile.isOwn && (
                    <View style={styles.tabBar}>
                        {(['My Videos', 'Liked', 'Saved'] as Tab[]).map(t => (
                            <TouchableOpacity
                                key={t}
                                style={styles.tabItem}
                                onPress={() => setTab(t)}
                            >
                                <Text style={[styles.tabLabel, tab === t && styles.tabLabelActive]}>
                                    {t}
                                </Text>
                                {tab === t && <View style={styles.tabUnderline} />}
                            </TouchableOpacity>
                        ))}
                    </View>
                )}

                {/* ── Video grid ── */}
                <View style={styles.grid}>
                    {videosToShow.length === 0 ? (
                        <View style={styles.emptyGrid}>
                            <Text style={styles.emptyText}>No videos yet</Text>
                        </View>
                    ) : (
                        chunk(videosToShow, COLS).map((row, ri) => (
                            <View key={ri} style={styles.gridRow}>
                                {row.map((video: ProfileVideo) => (
                                    <TouchableOpacity
                                        key={video.id}
                                        style={styles.thumb}
                                        activeOpacity={0.82}
                                        onPress={() => handleVideoPress(video)}
                                    >
                                        <Image
                                            source={{ uri: video.thumbnailUrl }}
                                            style={styles.thumbImage}
                                        />
                                        {/* Play icon overlay — hints it's tappable */}
                                        <View style={styles.thumbOverlay}>
                                            <View style={styles.thumbPlayBtn}>
                                                <Text style={styles.thumbPlayIcon}>▶</Text>
                                            </View>
                                        </View>
                                        {/* View count */}
                                        <View style={styles.viewBadge}>
                                            <Text style={styles.viewIcon}>▶</Text>
                                            <Text style={styles.viewCount}>{formatStat(video.views)}</Text>
                                        </View>
                                    </TouchableOpacity>
                                ))}
                                {row.length < COLS &&
                                    Array(COLS - row.length).fill(0).map((_, i) => (
                                        <View key={`empty-${i}`} style={styles.thumb} />
                                    ))
                                }
                            </View>
                        ))
                    )}
                </View>

                <View style={{ height: 110 }} />
            </Animated.ScrollView>

            {/* ── Video player modal ── */}
            <ProfileVideoPlayer
                video={activeVideo}
                onClose={() => setActiveVideo(null)}
            />

            {/* ── Hamburger menu drawer ── */}
            <ProfileMenu
                visible={menuOpen}
                onClose={() => setMenuOpen(false)}
            />
        </View>
    );
}

// ── Helpers ────────────────────────────────────────────────
function chunk<T>(arr: T[], size: number): T[][] {
    const result: T[][] = [];
    for (let i = 0; i < arr.length; i += size) result.push(arr.slice(i, i + size));
    return result;
}

function StatItem({ value, label }: { value: number; label: string }) {
    return (
        <View style={styles.statItem}>
            <Text style={styles.statValue}>{formatStat(value)}</Text>
            <Text style={styles.statLabel}>{label}</Text>
        </View>
    );
}

// ── SVG Icons ──────────────────────────────────────────────
const HamburgerIcon = () => (
    <Svg width={22} height={16} viewBox="0 0 22 16" fill="none">
        <Path d="M1 1h20M1 8h20M1 15h20" stroke="#fff" strokeWidth={2} strokeLinecap="round" />
    </Svg>
);

const ShareIcon = () => (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
        <Path d="M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"
            stroke={Colors.textPrimary} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98"
            stroke={Colors.textPrimary} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

const PersonIcon = ({ color }: { color: string }) => (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
        <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke={color} strokeWidth={2} strokeLinecap="round" />
        <Path d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
);

const MessageIcon = () => (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
        <Path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
            stroke={Colors.textPrimary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M22 6l-10 7L2 6" stroke={Colors.textPrimary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

// ── Styles ─────────────────────────────────────────────────
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    coverWrapper: { width: SCREEN_WIDTH, height: COVER_HEIGHT },
    cover: { width: '100%', height: '100%', resizeMode: 'cover' },
    topBarLeft: { position: 'absolute', top: Platform.OS === 'ios' ? 0 : 10, left: 12 },
    topBarRight: { position: 'absolute', top: Platform.OS === 'ios' ? 0 : 10, right: 12 },
    topBtn: {
        width: 36, height: 36, borderRadius: 10,
        backgroundColor: 'rgba(0,0,0,0.45)',
        justifyContent: 'center', alignItems: 'center',
    },
    topBtnIcon: { color: '#fff', fontSize: 24, fontWeight: '300', lineHeight: 28, marginTop: -2 },
    infoSection: {
        backgroundColor: Colors.background,
        paddingHorizontal: Spacing.lg,
        paddingTop: AVATAR_OFFSET + 8,
        paddingBottom: Spacing.md,
    },
    avatarRow: {
        position: 'absolute',
        top: -AVATAR_OFFSET,
        left: Spacing.lg, right: Spacing.lg,
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
    },
    avatarWrapper: { position: 'relative' },
    avatar: {
        width: AVATAR_SIZE, height: AVATAR_SIZE,
        borderRadius: AVATAR_SIZE / 2,
        borderWidth: 3, borderColor: Colors.background,
    },
    onlineDot: {
        position: 'absolute', bottom: 4, right: 4,
        width: 14, height: 14, borderRadius: 7,
        backgroundColor: '#22C55E',
        borderWidth: 2, borderColor: Colors.background,
    },
    ownActions: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingBottom: 4 },
    shareBtn: {
        width: 38, height: 38, borderRadius: 19,
        borderWidth: 1, borderColor: Colors.border,
        justifyContent: 'center', alignItems: 'center',
    },
    editBtn: {
        paddingHorizontal: 24, paddingVertical: 8,
        borderRadius: Radius.full, backgroundColor: Colors.primary,
    },
    editBtnText: { color: '#fff', fontSize: FontSizes.sm, fontWeight: '600' },
    username: { color: Colors.textPrimary, fontSize: FontSizes.xl, fontWeight: '700', marginBottom: 4 },
    bio: { color: Colors.textSecondary, fontSize: FontSizes.sm, lineHeight: 19, marginBottom: Spacing.sm },
    metaRows: { gap: 4, marginBottom: Spacing.md },
    metaRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
    metaIcon: { fontSize: 13 },
    metaText: { color: Colors.textSecondary, fontSize: FontSizes.sm },
    metaLink: { color: Colors.primaryLight, fontSize: FontSizes.sm },
    metaExtra: { color: Colors.textSecondary, fontSize: FontSizes.sm },
    statsRow: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.lg },
    statItem: { alignItems: 'flex-start', flex: 1 },
    statValue: { color: Colors.textPrimary, fontSize: FontSizes.lg, fontWeight: '700' },
    statLabel: { color: Colors.textSecondary, fontSize: FontSizes.xs, marginTop: 1 },
    statDivider: { width: 1, height: 32, backgroundColor: Colors.border, marginHorizontal: 12 },
    otherActions: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: Spacing.sm },
    followBtn: {
        flex: 1, flexDirection: 'row', alignItems: 'center',
        justifyContent: 'center', gap: 6,
        paddingVertical: 10, borderRadius: Radius.full,
        backgroundColor: Colors.primary,
    },
    followingBtn: { backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border },
    followBtnText: { color: '#fff', fontSize: FontSizes.sm, fontWeight: '600' },
    messageBtn: {
        flex: 1, flexDirection: 'row', alignItems: 'center',
        justifyContent: 'center', gap: 6,
        paddingVertical: 10, borderRadius: Radius.full,
        borderWidth: 1.5, borderColor: Colors.border,
    },
    messageBtnText: { color: Colors.textPrimary, fontSize: FontSizes.sm, fontWeight: '600' },
    dotsBtn: {
        width: 40, height: 40, borderRadius: 20,
        borderWidth: 1.5, borderColor: Colors.border,
        justifyContent: 'center', alignItems: 'center',
    },
    dotsIcon: { color: Colors.textPrimary, fontSize: 18, letterSpacing: 2 },

    // ── Tabs ──
    tabBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.background,
        borderBottomWidth: 0.5,
        borderBottomColor: Colors.border,
        paddingHorizontal: Spacing.lg,
        paddingTop: 4,
    },
    tabItem: {
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 4,
        marginRight: Spacing.lg,
        position: 'relative',
    },
    tabLabel: { color: Colors.textSecondary, fontSize: FontSizes.sm, fontWeight: '500' },
    tabLabelActive: { color: Colors.primary, fontWeight: '700' },
    tabUnderline: {
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height: 2, borderRadius: 1, backgroundColor: Colors.primary,
    },

    // ── Video grid ──
    grid: { backgroundColor: Colors.background },
    gridRow: { flexDirection: 'row', gap: COL_GAP, marginBottom: COL_GAP },
    thumb: {
        width: THUMB_SIZE,
        height: THUMB_SIZE * 1.35,
        backgroundColor: Colors.surface,
        position: 'relative',
        overflow: 'hidden',
    },
    thumbImage: { width: '100%', height: '100%', resizeMode: 'cover' },
    thumbOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center', alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.0)',
    },
    thumbPlayBtn: {
        width: 36, height: 36, borderRadius: 18,
        backgroundColor: 'rgba(0,0,0,0.45)',
        justifyContent: 'center', alignItems: 'center',
        opacity: 0,                 // hidden normally, shows on press via activeOpacity
    },
    thumbPlayIcon: { color: '#fff', fontSize: 14, marginLeft: 3 },
    viewBadge: {
        position: 'absolute', bottom: 6, left: 6,
        flexDirection: 'row', alignItems: 'center', gap: 3,
    },
    viewIcon: { color: '#fff', fontSize: 9 },
    viewCount: {
        color: '#fff', fontSize: 11, fontWeight: '600',
        textShadowColor: 'rgba(0,0,0,0.8)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },
    emptyGrid: { height: 200, justifyContent: 'center', alignItems: 'center' },
    emptyText: { color: Colors.textSecondary, fontSize: FontSizes.md },
});