// data/profile.ts

export interface ProfileVideo {
    id: string;
    thumbnailUrl: string;
    videoUrl: string;
    caption: string;
    views: number;
}

export interface UserProfile {
    id: string;
    username: string;
    avatarUrl: string;
    coverUrl: string;
    bio: string;
    location?: string;
    links?: { label: string; url: string }[];
    stats: { following: number; followers: number; posts: number };
    isOnline?: boolean;
    isOwn?: boolean;
    videos: ProfileVideo[];
    likedVideos: ProfileVideo[];
    savedVideos: ProfileVideo[];
}

export function formatStat(n: number): string {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
    if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
    return String(n);
}

// Free sample MP4s
const SAMPLE_VIDEOS = [
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
];

const THUMBS = [
    'https://images.unsplash.com/photo-1517720359744-6d12f8a09b10?w=400',
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400',
    'https://images.unsplash.com/photo-1497752531616-c3afd9760a11?w=400',
    'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=400',
    'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400',
    'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=400',
];

const CAPTIONS = [
    'Lagos never sleep 🌃',
    'This beat hits different 🔥',
    'POV: building in public',
    'The grind never stops 💪',
    'Africa tech is rising 🌍',
    'Good vibes only ✨',
];

const makeVideos = (prefix: string, count: number): ProfileVideo[] =>
    Array(count).fill(0).map((_, i) => ({
        id: `${prefix}_${i}`,
        thumbnailUrl: THUMBS[i % THUMBS.length],
        videoUrl: SAMPLE_VIDEOS[i % SAMPLE_VIDEOS.length],
        caption: CAPTIONS[i % CAPTIONS.length],
        views: Math.floor(Math.random() * 9000 + 1000),
    }));

// ── My own profile ──────────────────────────────────────────
export const MY_PROFILE: UserProfile = {
    id: 'me',
    username: 'TheBigDom',
    avatarUrl: 'https://randomuser.me/api/portraits/men/32.jpg',
    coverUrl: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800',
    bio: 'Building with fun and laughing at my own jokes.\nTech, football, late-night ideas & good vibes. 🚀',
    location: 'Umuahia, Abia State',
    links: [
        { label: 'instagram.com/dominicevans', url: 'https://instagram.com/dominicevans' },
        { label: 'twitter.com/thebigdom', url: 'https://twitter.com/thebigdom' },
        { label: 'youtube.com/@bigdom', url: 'https://youtube.com/@bigdom' },
    ],
    stats: { following: 749, followers: 2041, posts: 29 },
    isOwn: true,
    isOnline: true,
    videos: makeVideos('v', 6),
    likedVideos: makeVideos('lv', 4),
    savedVideos: makeVideos('sv', 3),
};

// ── Other user profile ──────────────────────────────────────
export const OTHER_PROFILE: UserProfile = {
    id: 'unclekay',
    username: 'Unclekay',
    avatarUrl: 'https://randomuser.me/api/portraits/men/45.jpg',
    coverUrl: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800',
    bio: 'Building with fun and laughing at my own jokes.\nTech, football, late-night ideas & good vibes. 🚀',
    stats: { following: 749, followers: 2041, posts: 29 },
    isOwn: false,
    isOnline: true,
    videos: makeVideos('ov', 6),
    likedVideos: [],
    savedVideos: [],
};