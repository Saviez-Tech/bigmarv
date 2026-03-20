// data/comments.ts

export interface Reply {
    id: string;
    username: string;
    avatarUrl: string;
    text: string;
    timeAgo: string;
    likes: number;
    isLiked: boolean;
    isOwn: boolean;
}

export interface Comment {
    id: string;
    username: string;
    avatarUrl: string;
    text: string;
    timeAgo: string;
    likes: number;
    isLiked: boolean;
    isPinned: boolean;
    isOwn: boolean;
    replies: Reply[];
}

export const DUMMY_COMMENTS: Record<string, Comment[]> = {
    '1': [
        {
            id: 'c1',
            username: 'ghagha001',
            avatarUrl: 'https://randomuser.me/api/portraits/men/11.jpg',
            text: 'You no understand? It\'s a financial mistake. Your eye go soon clear.',
            timeAgo: 'Just now',
            likes: 8284,
            isLiked: false,
            isPinned: false,
            isOwn: false,
            replies: [
                {
                    id: 'r1',
                    username: 'funlekay',
                    avatarUrl: 'https://randomuser.me/api/portraits/women/21.jpg',
                    text: 'You carry this your mumu name here 😂',
                    timeAgo: 'Just now',
                    likes: 341,
                    isLiked: false,
                    isOwn: false,
                },
                {
                    id: 'r2',
                    username: 'LakkieBuddie',
                    avatarUrl: 'https://randomuser.me/api/portraits/men/33.jpg',
                    text: 'Ahh! Prof be calming down oo 😂😂',
                    timeAgo: 'Just now',
                    likes: 43,
                    isLiked: false,
                    isOwn: false,
                },
                {
                    id: 'r3',
                    username: 'nwokeoma12',
                    avatarUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
                    text: 'This is so true, the numbers don\'t lie bro',
                    timeAgo: '2 mins ago',
                    likes: 12,
                    isLiked: true,
                    isOwn: false,
                },
            ],
        },
        {
            id: 'c2',
            username: 'nwokeoma12',
            avatarUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
            text: 'How neatly I write the date in my book',
            timeAgo: '9 mins ago',
            likes: 88,
            isLiked: true,
            isPinned: false,
            isOwn: false,
            replies: [],
        },
        {
            id: 'c3',
            username: 'martini_rond',
            avatarUrl: 'https://randomuser.me/api/portraits/men/55.jpg',
            text: 'How neatly I write the date in my book',
            timeAgo: '11 mins ago',
            likes: 0,
            isLiked: false,
            isPinned: false,
            isOwn: false,
            replies: [
                {
                    id: 'r4',
                    username: 'whyteemartin_3',
                    avatarUrl: 'https://randomuser.me/api/portraits/women/66.jpg',
                    text: 'Same energy every time lol 😭',
                    timeAgo: '10 mins ago',
                    likes: 7,
                    isLiked: false,
                    isOwn: false,
                },
            ],
        },
        {
            id: 'c4',
            username: 'whyteemartin_3',
            avatarUrl: 'https://randomuser.me/api/portraits/women/66.jpg',
            text: 'How neatly I write the date in my book',
            timeAgo: '17 mins ago',
            likes: 3084,
            isLiked: false,
            isPinned: false,
            isOwn: false,
            replies: [],
        },
        {
            id: 'c5',
            username: 'nwokeoma12',
            avatarUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
            text: 'How neatly I write the date in my book',
            timeAgo: '5 mins ago',
            likes: 68,
            isLiked: false,
            isPinned: false,
            isOwn: false,
            replies: [],
        },
        {
            id: 'c6',
            username: 'damevans',
            avatarUrl: 'https://randomuser.me/api/portraits/men/77.jpg',
            text: 'This is my comment sent after typing',
            timeAgo: 'Just now',
            likes: 0,
            isLiked: false,
            isPinned: false,
            isOwn: true, // this is "my" comment
            replies: [],
        },
    ],
    '2': [
        {
            id: 'c7',
            username: 'lagosboy99',
            avatarUrl: 'https://randomuser.me/api/portraits/men/22.jpg',
            text: 'Lagos never sleep for real 🔥 I been in this city for 10 years no dull moment',
            timeAgo: '2 mins ago',
            likes: 412,
            isLiked: true,
            isPinned: true,
            isOwn: false,
            replies: [
                {
                    id: 'r5',
                    username: 'abujagirl_',
                    avatarUrl: 'https://randomuser.me/api/portraits/women/33.jpg',
                    text: 'Come to Abuja nah, we dey here too 😂',
                    timeAgo: '1 min ago',
                    likes: 89,
                    isLiked: false,
                    isOwn: false,
                },
            ],
        },
        {
            id: 'c8',
            username: 'onyekachi_v',
            avatarUrl: 'https://randomuser.me/api/portraits/women/55.jpg',
            text: 'This video made my day 😍 the energy is everything',
            timeAgo: '5 mins ago',
            likes: 204,
            isLiked: false,
            isPinned: false,
            isOwn: false,
            replies: [],
        },
        {
            id: 'c9',
            username: 'tundewaves',
            avatarUrl: 'https://randomuser.me/api/portraits/men/66.jpg',
            text: 'Bro the soundtrack in the background go crazy 🎵',
            timeAgo: '8 mins ago',
            likes: 77,
            isLiked: false,
            isPinned: false,
            isOwn: false,
            replies: [
                {
                    id: 'r6',
                    username: 'NaijaVibes',
                    avatarUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
                    text: 'It\'s Lagos Love by Davido! 🔥',
                    timeAgo: '6 mins ago',
                    likes: 31,
                    isLiked: true,
                    isOwn: true,
                },
            ],
        },
    ],
    '3': [
        {
            id: 'c10',
            username: 'beatzmaster_',
            avatarUrl: 'https://randomuser.me/api/portraits/men/44.jpg',
            text: 'This beat is on another level bro no cap 🔥🔥🔥',
            timeAgo: 'Just now',
            likes: 892,
            isLiked: true,
            isPinned: false,
            isOwn: false,
            replies: [
                {
                    id: 'r7',
                    username: 'AfroKing254',
                    avatarUrl: 'https://randomuser.me/api/portraits/men/56.jpg',
                    text: 'Glad you feel it! More coming 🙏',
                    timeAgo: 'Just now',
                    likes: 156,
                    isLiked: false,
                    isOwn: true,
                },
                {
                    id: 'r8',
                    username: 'musiclover_ke',
                    avatarUrl: 'https://randomuser.me/api/portraits/women/77.jpg',
                    text: 'Where can I get the full song??',
                    timeAgo: '1 min ago',
                    likes: 23,
                    isLiked: false,
                    isOwn: false,
                },
            ],
        },
        {
            id: 'c11',
            username: 'afro_stan001',
            avatarUrl: 'https://randomuser.me/api/portraits/women/22.jpg',
            text: 'Drop a 🔥 if you agree this is the hardest beat of 2026',
            timeAgo: '3 mins ago',
            likes: 1204,
            isLiked: false,
            isPinned: false,
            isOwn: false,
            replies: [],
        },
    ],
    '4': [
        {
            id: 'c12',
            username: 'creator_mindset',
            avatarUrl: 'https://randomuser.me/api/portraits/men/88.jpg',
            text: 'This literally changed my perspective on content creation 🙏 started last month and already 10k followers',
            timeAgo: '1 min ago',
            likes: 2341,
            isLiked: true,
            isPinned: true,
            isOwn: false,
            replies: [
                {
                    id: 'r9',
                    username: 'QueenOfContent',
                    avatarUrl: 'https://randomuser.me/api/portraits/women/68.jpg',
                    text: 'So happy for you!! Keep going 💪',
                    timeAgo: 'Just now',
                    likes: 412,
                    isLiked: false,
                    isOwn: true,
                },
                {
                    id: 'r10',
                    username: 'newcreator_2026',
                    avatarUrl: 'https://randomuser.me/api/portraits/men/99.jpg',
                    text: 'What platform are you on? Any tips?',
                    timeAgo: 'Just now',
                    likes: 8,
                    isLiked: false,
                    isOwn: false,
                },
            ],
        },
        {
            id: 'c13',
            username: 'motivate_daily',
            avatarUrl: 'https://randomuser.me/api/portraits/women/11.jpg',
            text: 'POV: watching this for the 5th time because the energy is immaculate ✨',
            timeAgo: '6 mins ago',
            likes: 567,
            isLiked: false,
            isPinned: false,
            isOwn: false,
            replies: [],
        },
    ],
    '5': [
        {
            id: 'c14',
            username: 'devkid_ng',
            avatarUrl: 'https://randomuser.me/api/portraits/men/12.jpg',
            text: 'Built in 3 days?! Bro I\'ve been trying for 3 months 😭 what stack did you use?',
            timeAgo: '4 mins ago',
            likes: 334,
            isLiked: false,
            isPinned: false,
            isOwn: false,
            replies: [
                {
                    id: 'r11',
                    username: 'TechBroNG',
                    avatarUrl: 'https://randomuser.me/api/portraits/men/72.jpg',
                    text: 'React Native + Expo bro! Check my next video 🔥',
                    timeAgo: '3 mins ago',
                    likes: 89,
                    isLiked: false,
                    isOwn: true,
                },
                {
                    id: 'r12',
                    username: 'codewithafrica',
                    avatarUrl: 'https://randomuser.me/api/portraits/women/34.jpg',
                    text: 'Africa tech scene is rising!! 🌍',
                    timeAgo: '2 mins ago',
                    likes: 45,
                    isLiked: true,
                    isOwn: false,
                },
            ],
        },
        {
            id: 'c15',
            username: 'silicon_lagos',
            avatarUrl: 'https://randomuser.me/api/portraits/men/45.jpg',
            text: 'The future is African tech. No debate 🌍💻',
            timeAgo: '7 mins ago',
            likes: 891,
            isLiked: true,
            isPinned: false,
            isOwn: false,
            replies: [],
        },
    ],
};

export function formatLikes(n: number): string {
    if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
    return String(n);
}