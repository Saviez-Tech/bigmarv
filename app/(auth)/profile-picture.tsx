// app/(auth)/profile-picture.tsx
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfilePictureScreen() {
    const [imageUri, setImageUri] = useState<string | null>(null);

    const handlePickImage = async () => {
        // Install: npx expo install expo-image-picker
        // Then replace this block with:
        //
        // import * as ImagePicker from 'expo-image-picker';
        // const result = await ImagePicker.launchImageLibraryAsync({
        //   mediaTypes: ImagePicker.MediaTypeOptions.Images,
        //   allowsEditing: true,
        //   aspect: [1, 1],
        //   quality: 0.8,
        // });
        // if (!result.canceled) setImageUri(result.assets[0].uri);

        console.log('Wire up expo-image-picker');
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.inner}>

                {/* ── Logo ── */}
                {/* ── Logo ── */}
                <View style={styles.logoWrapper}>
                    <Image
                        source={require('@/assets/images/logo.jpg')}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                </View>

                {/* ── Heading ── */}
                <Text style={styles.heading}>Add a Profile Picture</Text>
                <Text style={styles.sub}>
                    Make your profile stand out.{'\n'}
                    Profiles with photos get more visibility.
                </Text>

                {/* ── Avatar area ── */}
                <TouchableOpacity
                    style={styles.avatarWrapper}
                    onPress={handlePickImage}
                    activeOpacity={0.85}
                >
                    {imageUri ? (
                        // Photo added state — shows real image
                        <Image source={{ uri: imageUri }} style={styles.avatarImage} />
                    ) : (
                        // Empty state — gallery/image placeholder icon
                        <View style={styles.avatarPlaceholder}>
                            {/* Image/gallery icon using unicode — replace with Ionicons later */}
                            <View style={styles.galleryIcon}>
                                {/* Outer frame */}
                                <View style={styles.galleryFrame}>
                                    {/* Mountain/landscape shape inside */}
                                    <View style={styles.galleryMountain} />
                                    {/* Sun circle */}
                                    <View style={styles.gallerySun} />
                                </View>
                            </View>
                        </View>
                    )}

                    {/* Purple pencil/edit badge — always visible */}
                    <View style={styles.editBadge}>
                        <Text style={styles.editIcon}>✏️</Text>
                    </View>
                </TouchableOpacity>

                {/* Spacer pushes buttons to bottom */}
                <View style={{ flex: 1 }} />

                {/* ── Continue button ── */}
                <TouchableOpacity
                    style={styles.primaryBtn}
                    onPress={() => router.push('/(auth)/success')}
                >
                    <Text style={styles.primaryBtnText}>Continue</Text>
                </TouchableOpacity>

                {/* ── Skip ── */}
                <TouchableOpacity
                    style={styles.skipBtn}
                    onPress={() => router.push('/(auth)/success')}
                >
                    <Text style={styles.skipText}>Skip</Text>
                </TouchableOpacity>

                {/* Home indicator */}
                <View style={styles.homeIndicator} />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    inner: {
        flex: 1,
        padding: Spacing.xl,
        paddingTop: Spacing.lg,
        alignItems: 'center',
    },
    // ── Logo ──
    logoWrapper: {
        marginBottom: Spacing.xl,
        marginTop: Spacing.sm,
    },
    logo: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoText: {
        color: '#fff',
        fontSize: 24,
        fontWeight: '800',
    },
    // ── Heading ──
    heading: {
        color: Colors.textPrimary,
        fontSize: FontSizes.xl,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: Spacing.sm,
    },
    sub: {
        color: Colors.textSecondary,
        fontSize: FontSizes.sm,
        textAlign: 'center',
        lineHeight: 20,
        marginBottom: Spacing.xxl,
    },
    // ── Avatar ──
    avatarWrapper: {
        position: 'relative',
    },
    avatarImage: {
        width: 140,
        height: 140,
        borderRadius: 70,
    },
    avatarPlaceholder: {
        width: 140,
        height: 140,
        borderRadius: 70,
        // Light purple/lavender fill matching design
        backgroundColor: 'rgba(167, 139, 250, 0.25)',
        borderWidth: 2,
        borderColor: 'rgba(167, 139, 250, 0.4)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    // Gallery icon inside placeholder
    galleryIcon: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    galleryFrame: {
        width: 56,
        height: 44,
        borderRadius: 8,
        borderWidth: 3,
        borderColor: 'rgba(167, 139, 250, 0.8)',
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
        overflow: 'hidden',
        position: 'relative',
        backgroundColor: 'transparent',
        paddingBottom: 4,
    },
    galleryMountain: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 20,
        backgroundColor: 'rgba(167, 139, 250, 0.5)',
        borderTopLeftRadius: 6,
        borderTopRightRadius: 6,
    },
    gallerySun: {
        position: 'absolute',
        top: 6,
        left: 8,
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: 'rgba(167, 139, 250, 0.8)',
    },
    // Edit badge
    editBadge: {
        position: 'absolute',
        bottom: 4,
        right: 4,
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2.5,
        borderColor: Colors.background,
    },
    editIcon: {
        fontSize: 13,
    },
    // ── Buttons ──
    primaryBtn: {
        backgroundColor: Colors.primary,
        borderRadius: Radius.full,
        paddingVertical: 16,
        alignItems: 'center',
        width: '100%',
        marginBottom: Spacing.md,
    },
    primaryBtnText: {
        color: '#fff',
        fontSize: FontSizes.md,
        fontWeight: '600',
    },
    skipBtn: {
        paddingVertical: Spacing.sm,
        alignItems: 'center',
        marginBottom: Spacing.md,
    },
    skipText: {
        color: Colors.textSecondary,
        fontSize: FontSizes.md,
    },
    homeIndicator: {
        width: 134,
        height: 5,
        borderRadius: 3,
        backgroundColor: Colors.border,
        marginBottom: Spacing.sm,
    },
});