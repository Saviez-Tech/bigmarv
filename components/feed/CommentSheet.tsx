// components/feed/CommentSheet.tsx
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { Comment, DUMMY_COMMENTS, Reply, formatLikes } from '@/data/comments';
import * as Clipboard from 'expo-clipboard';
import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    FlatList,
    Image,
    Keyboard,
    KeyboardAvoidingView,
    Modal,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from 'react-native';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const SHEET_HEIGHT = SCREEN_HEIGHT * 0.72;

interface Props {
    videoId: string;
    visible: boolean;
    onClose: () => void;
}

export const CommentSheet: React.FC<Props> = ({ videoId, visible, onClose }) => {
    const slideAnim = useRef(new Animated.Value(SHEET_HEIGHT)).current;
    const toastAnim = useRef(new Animated.Value(0)).current;
    const inputRef = useRef<TextInput>(null);

    const [comments, setComments] = useState<Comment[]>([]);
    const [inputText, setInputText] = useState('');
    const [replyingTo, setReplyingTo] = useState<Comment | null>(null);
    const [expandedReplies, setExpandedReplies] = useState<Set<string>>(new Set());
    const [toast, setToast] = useState(false);
    const [copiedToast, setCopiedToast] = useState(false);

    useEffect(() => {
        setComments(DUMMY_COMMENTS[videoId] ?? []);
    }, [videoId]);

    useEffect(() => {
        if (visible) {
            Animated.spring(slideAnim, {
                toValue: 0, tension: 65, friction: 11, useNativeDriver: true,
            }).start();
        } else {
            Animated.timing(slideAnim, {
                toValue: SHEET_HEIGHT, duration: 250, useNativeDriver: true,
            }).start();
            setReplyingTo(null);
            setInputText('');
        }
    }, [visible]);

    const showSentToast = () => {
        setToast(true);
        Animated.sequence([
            Animated.timing(toastAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
            Animated.delay(2000),
            Animated.timing(toastAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
        ]).start(() => setToast(false));
    };

    // Long press = just copy the comment text
    const handleLongPress = async (text: string) => {
        try {
            await Clipboard.setStringAsync(text);
        } catch (_) { }
        setCopiedToast(true);
        setTimeout(() => setCopiedToast(false), 1500);
    };

    const handleSend = () => {
        if (!inputText.trim()) return;
        const text = inputText.trim();
        setInputText('');
        Keyboard.dismiss();

        if (replyingTo) {
            setComments(prev => prev.map(c =>
                c.id === replyingTo.id
                    ? {
                        ...c,
                        replies: [...c.replies, {
                            id: `r_${Date.now()}`,
                            username: 'damevans',
                            avatarUrl: 'https://randomuser.me/api/portraits/men/77.jpg',
                            text,
                            timeAgo: 'Just now',
                            likes: 0,
                            isLiked: false,
                            isOwn: true,
                        }],
                    }
                    : c
            ));
            setExpandedReplies(prev => new Set([...prev, replyingTo.id]));
            setReplyingTo(null);
        } else {
            setComments(prev => [{
                id: `c_${Date.now()}`,
                username: 'damevans',
                avatarUrl: 'https://randomuser.me/api/portraits/men/77.jpg',
                text,
                timeAgo: 'Just now',
                likes: 0,
                isLiked: false,
                isPinned: false,
                isOwn: true,
                replies: [],
            }, ...prev]);
        }
        showSentToast();
    };

    const handleLikeComment = (id: string) => {
        setComments(prev => prev.map(c =>
            c.id === id
                ? { ...c, isLiked: !c.isLiked, likes: c.isLiked ? c.likes - 1 : c.likes + 1 }
                : c
        ));
    };

    const handleLikeReply = (commentId: string, replyId: string) => {
        setComments(prev => prev.map(c =>
            c.id === commentId
                ? {
                    ...c,
                    replies: c.replies.map(r =>
                        r.id === replyId
                            ? { ...r, isLiked: !r.isLiked, likes: r.isLiked ? r.likes - 1 : r.likes + 1 }
                            : r
                    ),
                }
                : c
        ));
    };

    const toggleReplies = (commentId: string) => {
        setExpandedReplies(prev => {
            const next = new Set(prev);
            next.has(commentId) ? next.delete(commentId) : next.add(commentId);
            return next;
        });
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
                <View style={styles.handle} />

                <View style={styles.titleRow}>
                    <Text style={styles.title}>Comments</Text>
                </View>
                <View style={styles.titleUnderline} />

                <KeyboardAvoidingView
                    style={{ flex: 1 }}
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                >
                    <FlatList
                        data={comments}
                        keyExtractor={item => item.id}
                        contentContainerStyle={styles.listContent}
                        showsVerticalScrollIndicator={false}
                        renderItem={({ item }) => (
                            <CommentRow
                                comment={item}
                                repliesExpanded={expandedReplies.has(item.id)}
                                onLike={() => handleLikeComment(item.id)}
                                onReply={() => { setReplyingTo(item); inputRef.current?.focus(); }}
                                onToggleReplies={() => toggleReplies(item.id)}
                                onLikeReply={(rId) => handleLikeReply(item.id, rId)}
                                onLongPress={() => handleLongPress(item.text)}
                                onLongPressReply={(r: Reply) => handleLongPress(r.text)}
                                onReplyToReply={() => { setReplyingTo(item); inputRef.current?.focus(); }}
                            />
                        )}
                    />

                    {/* Input bar */}
                    <View style={styles.inputBar}>
                        {replyingTo && (
                            <View style={styles.replyingBanner}>
                                <Text style={styles.replyingText}>
                                    Replying to{' '}
                                    <Text style={styles.replyingName}>@{replyingTo.username}</Text>
                                </Text>
                                <TouchableOpacity onPress={() => setReplyingTo(null)}>
                                    <Text style={styles.cancelReply}>✕</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                        <View style={styles.inputRow}>
                            <Image
                                source={{ uri: 'https://randomuser.me/api/portraits/men/77.jpg' }}
                                style={styles.inputAvatar}
                            />
                            <TextInput
                                ref={inputRef}
                                style={styles.input}
                                placeholder="Add comment..."
                                placeholderTextColor={Colors.textPlaceholder}
                                value={inputText}
                                onChangeText={setInputText}
                                multiline
                                maxLength={300}
                            />
                            <TouchableOpacity style={styles.inputIconBtn}>
                                <Text style={styles.inputIcon}>😊</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.sendBtn, !inputText.trim() && styles.sendBtnDisabled]}
                                onPress={handleSend}
                                disabled={!inputText.trim()}
                            >
                                <Text style={styles.sendIcon}>➤</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </Animated.View>

            {/* Comment sent toast */}
            {toast && (
                <Animated.View
                    style={[styles.toast, {
                        opacity: toastAnim,
                        transform: [{ translateY: toastAnim.interpolate({ inputRange: [0, 1], outputRange: [-10, 0] }) }],
                    }]}
                    pointerEvents="none"
                >
                    <View style={styles.toastInner}>
                        <View style={styles.toastCheck}>
                            <Text style={styles.toastCheckIcon}>✓</Text>
                        </View>
                        <Text style={styles.toastText}>Comment sent successfully</Text>
                        <Text style={styles.toastClose}>✕</Text>
                    </View>
                </Animated.View>
            )}

            {/* Copied toast */}
            {copiedToast && (
                <View style={[styles.toast, styles.copiedToast]} pointerEvents="none">
                    <Text style={styles.copiedText}>Copied!</Text>
                </View>
            )}
        </Modal>
    );
};

// ─────────────────────────────────────────────────────────────
// CommentRow
// ─────────────────────────────────────────────────────────────
interface CommentRowProps {
    comment: Comment;
    repliesExpanded: boolean;
    onLike: () => void;
    onReply: () => void;
    onToggleReplies: () => void;
    onLikeReply: (replyId: string) => void;
    onLongPress: () => void;
    onLongPressReply: (reply: Reply) => void;
    onReplyToReply: () => void;
}

function CommentRow({
    comment, repliesExpanded, onLike, onReply,
    onToggleReplies, onLikeReply, onLongPress,
    onLongPressReply, onReplyToReply,
}: CommentRowProps) {
    return (
        <View style={cStyles.container}>
            <TouchableOpacity
                activeOpacity={0.85}
                onLongPress={onLongPress}
                delayLongPress={400}
            >
                <View style={cStyles.row}>
                    <Image source={{ uri: comment.avatarUrl }} style={cStyles.avatar} />
                    <View style={cStyles.body}>
                        <View style={cStyles.meta}>
                            <Text style={cStyles.username}>{comment.username}</Text>
                            {comment.isPinned && (
                                <View style={cStyles.pinnedBadge}>
                                    <Text style={cStyles.pinnedText}>📌 Pinned</Text>
                                </View>
                            )}
                            <Text style={cStyles.timeAgo}>{comment.timeAgo}</Text>
                        </View>
                        <Text style={cStyles.text}>{comment.text}</Text>
                        <View style={cStyles.actions}>
                            <TouchableOpacity onPress={onReply}>
                                <Text style={cStyles.replyBtn}>Reply</Text>
                            </TouchableOpacity>
                            {comment.replies.length > 0 && (
                                <TouchableOpacity onPress={onToggleReplies}>
                                    <Text style={cStyles.viewReplies}>
                                        {repliesExpanded
                                            ? 'Hide replies'
                                            : `View replies (${comment.replies.length}) ›`}
                                    </Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>
                    <TouchableOpacity style={cStyles.likeBtn} onPress={onLike}>
                        <Text style={[cStyles.heartIcon, comment.isLiked && cStyles.heartLiked]}>♥</Text>
                        {comment.likes > 0 && (
                            <Text style={cStyles.likeCount}>{formatLikes(comment.likes)}</Text>
                        )}
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>

            {/* Nested replies */}
            {repliesExpanded && comment.replies.map((reply: Reply) => (
                <TouchableOpacity
                    key={reply.id}
                    activeOpacity={0.85}
                    onLongPress={() => onLongPressReply(reply)}
                    delayLongPress={400}
                >
                    <View style={cStyles.replyRow}>
                        <View style={cStyles.indentLine} />
                        <Image source={{ uri: reply.avatarUrl }} style={cStyles.replyAvatar} />
                        <View style={cStyles.body}>
                            <View style={cStyles.meta}>
                                <Text style={cStyles.username}>{reply.username}</Text>
                                <Text style={cStyles.timeAgo}>{reply.timeAgo}</Text>
                            </View>
                            <Text style={cStyles.text}>{reply.text}</Text>
                            <View style={cStyles.actions}>
                                <TouchableOpacity onPress={onReplyToReply}>
                                    <Text style={cStyles.replyBtn}>Reply</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                        <TouchableOpacity
                            style={cStyles.likeBtn}
                            onPress={() => onLikeReply(reply.id)}
                        >
                            <Text style={[cStyles.heartIcon, reply.isLiked && cStyles.heartLiked]}>♥</Text>
                            {reply.likes > 0 && (
                                <Text style={cStyles.likeCount}>{formatLikes(reply.likes)}</Text>
                            )}
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            ))}
        </View>
    );
}

// ─────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────
const cStyles = StyleSheet.create({
    container: { marginBottom: Spacing.md },
    row: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
    replyRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, marginLeft: 36, marginTop: 10 },
    indentLine: { width: 1.5, alignSelf: 'stretch', backgroundColor: Colors.border, marginRight: 4 },
    avatar: { width: 36, height: 36, borderRadius: 18 },
    replyAvatar: { width: 30, height: 30, borderRadius: 15 },
    body: { flex: 1 },
    meta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 2 },
    username: { color: Colors.textPrimary, fontSize: FontSizes.sm, fontWeight: '600' },
    timeAgo: { color: Colors.textSecondary, fontSize: FontSizes.xs },
    pinnedBadge: { backgroundColor: 'rgba(124,58,237,0.15)', paddingHorizontal: 6, paddingVertical: 1, borderRadius: 4 },
    pinnedText: { color: Colors.primary, fontSize: 9, fontWeight: '600' },
    text: { color: Colors.textPrimary, fontSize: FontSizes.sm, lineHeight: 18, marginBottom: 5 },
    actions: { flexDirection: 'row', alignItems: 'center', gap: 14 },
    replyBtn: { color: Colors.textSecondary, fontSize: FontSizes.xs, fontWeight: '600' },
    viewReplies: { color: Colors.textSecondary, fontSize: FontSizes.xs, fontWeight: '600' },
    likeBtn: { alignItems: 'center', minWidth: 30 },
    heartIcon: { fontSize: 18, color: 'rgba(255,255,255,0.4)' },
    heartLiked: { color: Colors.error },
    likeCount: { color: Colors.textSecondary, fontSize: 10, marginTop: 1 },
});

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
        alignSelf: 'center', marginTop: 10, marginBottom: 6,
    },
    titleRow: { alignItems: 'center', paddingVertical: 8 },
    title: { color: Colors.textPrimary, fontSize: FontSizes.md, fontWeight: '700' },
    titleUnderline: { height: 2, width: 60, backgroundColor: Colors.textPrimary, alignSelf: 'center', borderRadius: 1, marginBottom: 8 },
    listContent: { paddingHorizontal: Spacing.md, paddingBottom: 80 },
    replyingBanner: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
        paddingHorizontal: Spacing.md, paddingVertical: 6,
        backgroundColor: Colors.surfaceElevated,
        borderTopWidth: 0.5, borderTopColor: Colors.border,
    },
    replyingText: { color: Colors.textSecondary, fontSize: FontSizes.xs },
    replyingName: { color: Colors.primary, fontWeight: '600' },
    cancelReply: { color: Colors.textSecondary, fontSize: FontSizes.sm, paddingHorizontal: 8 },
    inputBar: {
        borderTopWidth: 0.5, borderTopColor: Colors.border,
        backgroundColor: Colors.background,
        paddingBottom: Platform.OS === 'ios' ? 20 : 8,
    },
    inputRow: {
        flexDirection: 'row', alignItems: 'center',
        paddingHorizontal: Spacing.md, paddingVertical: 8, gap: 8,
    },
    inputAvatar: { width: 34, height: 34, borderRadius: 17 },
    input: {
        flex: 1, backgroundColor: Colors.surface,
        borderRadius: Radius.full,
        paddingHorizontal: Spacing.md,
        paddingVertical: Platform.OS === 'ios' ? 8 : 6,
        color: Colors.textPrimary, fontSize: FontSizes.sm, maxHeight: 80,
    },
    inputIconBtn: { padding: 4 },
    inputIcon: { fontSize: 20 },
    sendBtn: {
        width: 34, height: 34, borderRadius: 17,
        backgroundColor: Colors.primary,
        justifyContent: 'center', alignItems: 'center',
    },
    sendBtnDisabled: { backgroundColor: Colors.border },
    sendIcon: { color: '#fff', fontSize: 14, marginLeft: 2 },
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
    toastClose: { color: Colors.textSecondary, fontSize: FontSizes.sm },
    copiedToast: {
        top: 60, alignSelf: 'center',
        backgroundColor: 'rgba(0,0,0,0.75)',
        paddingHorizontal: 20, paddingVertical: 8,
        borderRadius: 20,
    },
    copiedText: { color: '#fff', fontSize: FontSizes.sm },
});