// data/videos.ts
// Dummy video feed data — replace with your real API later

export interface VideoItem {
    id: string;
    videoUrl: string;          // remote or local video URL
    thumbnailUrl: string;      // poster image shown before play
    creator: {
        username: string;
        displayName: string;
        avatarUrl: string;
        isVerified: boolean;
        isFollowing: boolean;
    };
    caption: string;
    hashtags: string[];
    sound: {
        name: string;
        artist: string;
    };
    stats: {
        likes: number;
        comments: number;
        shares: number;
        gifts: number;
    };
}

// Format large numbers like TikTok: 123000 → "123K"
export function formatCount(n: number): string {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
    if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
    return String(n);
}

export const DUMMY_VIDEOS: VideoItem[] = [
    {
        id: '1',
        // Free sample videos from mixkit / pexels — swap with your own
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?w=400',
        creator: {
            username: 'TheBigDom1',
            displayName: 'TheBigDom1',
            avatarUrl: 'https://randomuser.me/api/portraits/men/32.jpg',
            isVerified: true,
            isFollowing: false,
        },
        caption: 'I go dey do pass myself this 2026 wey enter so 🔥🔥',
        hashtags: ['HappyNewYear', '2026'],
        sound: { name: 'Akonuche', artist: 'Priesst' },
        stats: { likes: 123000, comments: 4500, shares: 987, gifts: 12 },
    },
    {
        id: '2',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
        creator: {
            username: 'NaijaVibes',
            displayName: 'NaijaVibes',
            avatarUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
            isVerified: true,
            isFollowing: true,
        },
        caption: 'Lagos never sleep 🌃 This city go always be my home',
        hashtags: ['Lagos', 'NaijaLife', 'AfricanCreators'],
        sound: { name: 'Lagos Love', artist: 'Davido' },
        stats: { likes: 89200, comments: 3100, shares: 654, gifts: 8 },
    },
    {
        id: '3',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=400',
        creator: {
            username: 'AfroKing254',
            displayName: 'AfroKing',
            avatarUrl: 'https://randomuser.me/api/portraits/men/56.jpg',
            isVerified: false,
            isFollowing: false,
        },
        caption: 'No cap this beat hits different 🎵 Drop a 🔥 if you feel it',
        hashtags: ['Afrobeats', 'NewMusic', 'ViralSounds'],
        sound: { name: 'Unavailable', artist: 'Davido ft. Musa Keys' },
        stats: { likes: 201000, comments: 8900, shares: 2100, gifts: 45 },
    },
    {
        id: '4',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=400',
        creator: {
            username: 'QueenOfContent',
            displayName: 'Queen👑',
            avatarUrl: 'https://randomuser.me/api/portraits/women/68.jpg',
            isVerified: true,
            isFollowing: true,
        },
        caption: 'POV: You finally started creating content and it changed your life ✨',
        hashtags: ['ContentCreator', 'Motivation', 'BigMarv'],
        sound: { name: 'Golden Hour', artist: 'JVKE' },
        stats: { likes: 445000, comments: 12300, shares: 5600, gifts: 89 },
    },
    {
        id: '5',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400',
        creator: {
            username: 'TechBroNG',
            displayName: 'TechBro🇳🇬',
            avatarUrl: 'https://randomuser.me/api/portraits/men/72.jpg',
            isVerified: false,
            isFollowing: false,
        },
        caption: 'Built my first app in 3 days 😤 Africa go lead tech one day',
        hashtags: ['TechAfrica', 'BuildInPublic', 'StartupLife'],
        sound: { name: 'Work', artist: 'Rihanna' },
        stats: { likes: 67800, comments: 2200, shares: 890, gifts: 5 },
    },
];