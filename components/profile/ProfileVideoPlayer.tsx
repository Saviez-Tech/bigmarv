// components/profile/ProfileVideoPlayer.tsx
import { FontSizes, Spacing } from '@/constants/theme';
import { useVideoPlayer, VideoView } from 'expo-video';
import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    Modal,
    Platform,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';

const { width: W, height: H } = Dimensions.get('window');

export interface PlayableVideo {
    id: string;
    videoUrl: string;
    thumbnailUrl: string;
    caption?: string;
    views?: number;
}

interface Props {
    video: PlayableVideo | null;
    onClose: () => void;
}

export const ProfileVideoPlayer: React.FC<Props> = ({ video, onClose }) => {
    const [isPlaying, setIsPlaying] = useState(true);
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.92)).current;

    const player = useVideoPlayer(video?.videoUrl ?? '', p => {
        p.loop = true;
        p.muted = false;
    });

    // Animate in when video changes
    useEffect(() => {
        if (video) {
            setIsPlaying(true);
            player.play();
            Animated.parallel([
                Animated.timing(fadeAnim, { toValue: 1, duration: 250, useNativeDriver: true }),
                Animated.spring(scaleAnim, { toValue: 1, tension: 65, friction: 10, useNativeDriver: true }),
            ]).start();
        } else {
            player.pause();
            fadeAnim.setValue(0);
            scaleAnim.setValue(0.92);
        }
    }, [video]);

    const handleClose = () => {
        Animated.parallel([
            Animated.timing(fadeAnim, { toValue: 0, duration: 200, useNativeDriver: true }),
            Animated.timing(scaleAnim, { toValue: 0.92, duration: 200, useNativeDriver: true }),
        ]).start(() => onClose());
    };

    const handleTap = () => {
        if (isPlaying) { player.pause(); setIsPlaying(false); }
        else { player.play(); setIsPlaying(true); }
    };

    if (!video) return null;

    return (
        <Modal
            visible={!!video}
            transparent
            animationType="none"
            onRequestClose={handleClose}
            statusBarTranslucent
        >
            {/* Dark backdrop */}
            <TouchableWithoutFeedback onPress={handleClose}>
                <Animated.View style={[styles.backdrop, { opacity: fadeAnim }]} />
            </TouchableWithoutFeedback>

            {/* Video card */}
            <Animated.View
                style={[
                    styles.card,
                    {
                        opacity: fadeAnim,
                        transform: [{ scale: scaleAnim }],
                    },
                ]}
            >
                {/* Video */}
                <TouchableWithoutFeedback onPress={handleTap}>
                    <View style={styles.videoWrapper}>
                        <VideoView
                            player={player}
                            style={StyleSheet.absoluteFill}
                            contentFit="cover"
                            nativeControls={false}
                        />

                        {/* Play/pause overlay */}
                        {!isPlaying && (
                            <View style={styles.pauseOverlay}>
                                <View style={styles.pauseCircle}>
                                    <PlayIcon />
                                </View>
                            </View>
                        )}
                    </View>
                </TouchableWithoutFeedback>

                {/* Top bar — close button */}
                <SafeAreaView style={styles.topBar} pointerEvents="box-none">
                    <TouchableOpacity style={styles.closeBtn} onPress={handleClose}>
                        <CloseIcon />
                    </TouchableOpacity>

                    {/* Play/pause toggle top-right */}
                    <TouchableOpacity style={styles.playToggleBtn} onPress={handleTap}>
                        {isPlaying ? <PauseIcon /> : <PlayIcon />}
                    </TouchableOpacity>
                </SafeAreaView>

                {/* Bottom caption */}
                {video.caption && (
                    <View style={styles.captionBar}>
                        <Text style={styles.captionText} numberOfLines={2}>
                            {video.caption}
                        </Text>
                    </View>
                )}
            </Animated.View>
        </Modal>
    );
};

// ── Icons ──────────────────────────────────────────────────
const PlayIcon = () => (
    <Svg width={28} height={28} viewBox="0 0 24 24" fill="#fff">
        <Path d="M8 5v14l11-7z" />
    </Svg>
);

const PauseIcon = () => (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="#fff">
        <Path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
    </Svg>
);

const CloseIcon = () => (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        <Path
            d="M18 6L6 18M6 6l12 12"
            stroke="#fff" strokeWidth={2.2}
            strokeLinecap="round"
        />
    </Svg>
);

// ── Styles ─────────────────────────────────────────────────
const styles = StyleSheet.create({
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.85)',
    },
    card: {
        position: 'absolute',
        top: H * 0.06,
        left: W * 0.04,
        right: W * 0.04,
        height: H * 0.82,
        borderRadius: 20,
        overflow: 'hidden',
        backgroundColor: '#000',
    },
    videoWrapper: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    pauseOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.25)',
    },
    pauseCircle: {
        width: 68,
        height: 68,
        borderRadius: 34,
        backgroundColor: 'rgba(0,0,0,0.55)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    topBar: {
        position: 'absolute',
        top: Platform.OS === 'ios' ? 10 : 16,
        left: 14,
        right: 14,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    closeBtn: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: 'rgba(0,0,0,0.55)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    playToggleBtn: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: 'rgba(0,0,0,0.55)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    captionBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        paddingBottom: Platform.OS === 'ios' ? 28 : Spacing.lg,
        backgroundColor: 'rgba(0,0,0,0.0)',
    },
    captionText: {
        color: '#fff',
        fontSize: FontSizes.sm,
        fontWeight: '500',
        lineHeight: 19,
        textShadowColor: 'rgba(0,0,0,0.8)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 4,
    },
});