// app/(tabs)/edit-profile.tsx
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { MY_PROFILE } from '@/data/profile';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

const BIO_MAX = 80;

export default function EditProfileScreen() {
    const [username, setUsername] = useState(MY_PROFILE.username);
    const [bio, setBio] = useState(MY_PROFILE.bio);
    const [location, setLocation] = useState(MY_PROFILE.location ?? '');

    const handleSave = () => {
        // TODO: save to your backend / state manager
        router.back();
    };

    const handlePickAvatar = () => {
        // TODO: wire up expo-image-picker
        console.log('pick avatar');
    };

    const handlePickCover = () => {
        // TODO: wire up expo-image-picker
        console.log('pick cover');
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* ── Top bar ── */}
            <View style={styles.topBar}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>
                <Text style={styles.topTitle}>Edit</Text>
                <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                    <Text style={styles.saveBtnText}>Save</Text>
                </TouchableOpacity>
            </View>

            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView
                    contentContainerStyle={styles.scroll}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* ── Profile Picture ── */}
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionLabel}>Profile Picture</Text>
                        <View style={styles.divider} />
                    </View>

                    <View style={styles.avatarSection}>
                        <TouchableOpacity style={styles.avatarWrapper} onPress={handlePickAvatar}>
                            <Image source={{ uri: MY_PROFILE.avatarUrl }} style={styles.avatar} />
                            {/* Camera overlay */}
                            <View style={styles.cameraOverlay}>
                                <CameraIcon />
                            </View>
                        </TouchableOpacity>
                    </View>

                    {/* ── Cover Photo ── */}
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionLabel}>Cover Photo</Text>
                        <View style={styles.divider} />
                    </View>

                    <TouchableOpacity style={styles.coverWrapper} onPress={handlePickCover}>
                        <Image source={{ uri: MY_PROFILE.coverUrl }} style={styles.cover} />
                        {/* Purple pencil button */}
                        <View style={styles.coverEditBtn}>
                            <PencilIcon />
                        </View>
                    </TouchableOpacity>

                    {/* ── Username ── */}
                    <Text style={styles.fieldLabel}>Username</Text>
                    <TextInput
                        style={[styles.input, styles.inputActive]}
                        value={`@${username}`}
                        onChangeText={v => setUsername(v.replace('@', ''))}
                        autoCapitalize="none"
                        autoCorrect={false}
                        selectionColor={Colors.primary}
                    />

                    {/* ── Bio ── */}
                    <Text style={styles.fieldLabel}>Bio</Text>
                    <View style={styles.bioWrapper}>
                        <TextInput
                            style={styles.bioInput}
                            value={bio}
                            onChangeText={v => setBio(v.slice(0, BIO_MAX))}
                            placeholder="Building with fun and laughing at my own jokes."
                            placeholderTextColor={Colors.textPlaceholder}
                            multiline
                            maxLength={BIO_MAX}
                            selectionColor={Colors.primary}
                        />
                        <Text style={styles.charCount}>{bio.length}/{BIO_MAX}</Text>
                    </View>

                    {/* ── Location ── */}
                    <Text style={styles.fieldLabel}>Location</Text>
                    <TextInput
                        style={styles.input}
                        value={location}
                        onChangeText={setLocation}
                        placeholder="Your location"
                        placeholderTextColor={Colors.textPlaceholder}
                        selectionColor={Colors.primary}
                    />

                    {/* ── Links ── */}
                    <TouchableOpacity style={styles.linksRow}>
                        <Text style={styles.fieldLabel}>Links</Text>
                        <ChevronIcon />
                    </TouchableOpacity>

                    <View style={{ height: Spacing.xxl }} />
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

// ── Icons ──────────────────────────────────────────────────
const CameraIcon = () => (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
        <Path
            d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
            stroke="#fff" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
        />
        <Path
            d="M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"
            stroke="#fff" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
        />
    </Svg>
);

const PencilIcon = () => (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
        <Path
            d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
            stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
        />
        <Path
            d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
            stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
        />
    </Svg>
);

const ChevronIcon = () => (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
        <Path
            d="M9 18l6-6-6-6"
            stroke={Colors.textSecondary} strokeWidth={2}
            strokeLinecap="round" strokeLinejoin="round"
        />
    </Svg>
);

// ── Styles ─────────────────────────────────────────────────
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },

    // Top bar
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.lg,
        paddingVertical: 12,
        borderBottomWidth: 0.5,
        borderBottomColor: Colors.border,
    },
    cancelText: {
        color: Colors.textSecondary,
        fontSize: FontSizes.md,
    },
    topTitle: {
        color: Colors.textPrimary,
        fontSize: FontSizes.lg,
        fontWeight: '700',
    },
    saveBtn: {
        backgroundColor: Colors.primary,
        paddingHorizontal: 20,
        paddingVertical: 7,
        borderRadius: Radius.full,
    },
    saveBtnText: {
        color: '#fff',
        fontSize: FontSizes.sm,
        fontWeight: '600',
    },

    scroll: {
        paddingHorizontal: Spacing.lg,
        paddingTop: Spacing.lg,
    },

    // Section headers (Profile Picture, Cover Photo)
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.md,
        marginBottom: Spacing.md,
    },
    sectionLabel: {
        color: Colors.textPrimary,
        fontSize: FontSizes.sm,
        fontWeight: '600',
        flexShrink: 0,
    },
    divider: {
        flex: 1,
        height: 0.5,
        backgroundColor: Colors.border,
    },

    // Avatar
    avatarSection: {
        alignItems: 'flex-start',
        marginBottom: Spacing.xl,
    },
    avatarWrapper: {
        position: 'relative',
        marginLeft: Spacing.sm,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
    },
    cameraOverlay: {
        ...StyleSheet.absoluteFillObject,
        borderRadius: 40,
        backgroundColor: 'rgba(0,0,0,0.45)',
        justifyContent: 'center',
        alignItems: 'center',
    },

    // Cover
    coverWrapper: {
        width: '100%',
        height: 140,
        borderRadius: Radius.md,
        overflow: 'hidden',
        marginBottom: Spacing.xl,
        position: 'relative',
        justifyContent: 'center',
        alignItems: 'center',
    },
    cover: {
        ...StyleSheet.absoluteFillObject,
        resizeMode: 'cover',
    },
    coverEditBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },

    // Fields
    fieldLabel: {
        color: Colors.textPrimary,
        fontSize: FontSizes.sm,
        fontWeight: '500',
        marginBottom: Spacing.xs,
    },
    input: {
        backgroundColor: Colors.surface,
        borderRadius: Radius.md,
        borderWidth: 1,
        borderColor: Colors.border,
        color: Colors.textPrimary,
        paddingHorizontal: Spacing.md,
        paddingVertical: 13,
        fontSize: FontSizes.md,
        marginBottom: Spacing.lg,
    },
    inputActive: {
        borderColor: Colors.primary,    // purple border when focused/active
    },

    // Bio
    bioWrapper: {
        backgroundColor: Colors.surface,
        borderRadius: Radius.md,
        borderWidth: 1,
        borderColor: Colors.border,
        marginBottom: Spacing.lg,
        padding: Spacing.md,
    },
    bioInput: {
        color: Colors.textPrimary,
        fontSize: FontSizes.md,
        lineHeight: 20,
        minHeight: 80,
        textAlignVertical: 'top',
    },
    charCount: {
        color: Colors.textPlaceholder,
        fontSize: FontSizes.xs,
        textAlign: 'right',
        marginTop: 4,
    },

    // Links row
    linksRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: Spacing.md,
        borderTopWidth: 0.5,
        borderTopColor: Colors.border,
        borderBottomWidth: 0.5,
        borderBottomColor: Colors.border,
    },
});