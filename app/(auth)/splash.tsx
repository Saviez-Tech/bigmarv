// app/(auth)/splash.tsx
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import {
    Dimensions,
    Image,
    ImageBackground,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const SLIDES = [
    {
        step: '1',
        title: 'Create What You Love',
        subtitle: 'Share videos and content that reflect your voice, culture, and creativity.',
        next: '2' as const,
        image: require('@/assets/images/splash1.png'),
    },
    {
        step: '2',
        title: 'Get Seen & Supported',
        subtitle: 'Watch, engage, and connect with a community that values African creators.',
        next: '3' as const,
        image: require('@/assets/images/splash2.png'),
    },
    {
        step: '3',
        title: 'Earn From Day One',
        subtitle: 'Turn your content and engagement into real income — no long waits.',
        next: null,
        image: require('@/assets/images/splash3.png'),
    },
];

export default function SplashScreen() {
    const { step = '1' } = useLocalSearchParams<{ step: string }>();
    const slide = SLIDES.find(s => s.step === step) ?? SLIDES[0];
    const isLast = !slide.next;

    const handleNext = () => {
        if (slide.next) {
            router.push(`/(auth)/splash?step=${slide.next}`);
        } else {
            router.push('/(auth)/sign-in');
        }
    };

    return (
        <ImageBackground
            source={slide.image}
            style={styles.bg}
            resizeMode="cover"
        >
            <View pointerEvents="none" style={styles.bottomFade1Wrapper}>
                <Image
                    source={require('@/assets/images/BottomFade1.png')}
                    style={styles.fill}
                    resizeMode="stretch"
                />
            </View>

            <View pointerEvents="none" style={styles.bottomFade2Wrapper}>
                <Image
                    source={require('@/assets/images/BottomFade2.png')}
                    style={styles.fill}
                    resizeMode="stretch"
                />
            </View>

            <View pointerEvents="none" style={styles.gridWrapper}>
                <Image
                    source={require('@/assets/images/Grid1.png')}
                    style={styles.fill}
                    resizeMode="cover"
                />
            </View>

            <SafeAreaView style={styles.safeArea}>
                <View style={styles.progressBar}>
                    {SLIDES.map(s => (
                        <View
                            key={s.step}
                            style={[
                                styles.progressSegment,
                                parseInt(s.step) < parseInt(step)
                                    ? styles.segDone
                                    : s.step === step
                                        ? styles.segActive
                                        : styles.segInactive,
                            ]}
                        />
                    ))}
                </View>

                <View style={{ flex: 1 }} />

                <View style={styles.bottomContent}>
                    <Text style={styles.title}>{slide.title}</Text>
                    <Text style={styles.subtitle}>{slide.subtitle}</Text>

                    <TouchableOpacity
                        style={styles.button}
                        onPress={handleNext}
                        activeOpacity={0.88}
                    >
                        <Text style={styles.buttonText}>
                            {isLast ? 'Get Started' : 'Continue'}
                        </Text>
                    </TouchableOpacity>

                    {!isLast && (
                        <TouchableOpacity
                            style={styles.skipBtn}
                            onPress={() => router.push('/(auth)/sign-in')}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.skipText}>Skip</Text>
                        </TouchableOpacity>
                    )}

                    <View style={styles.homeIndicator} />
                </View>
            </SafeAreaView>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    bg: {
        flex: 1,
        width,
        height,
        backgroundColor: '#000',
    },
    fill: {
        width: '100%',
        height: '100%',
    },
    bottomFade1Wrapper: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: height * 0.65,
    },
    bottomFade2Wrapper: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: height * 0.35,
    },
    gridWrapper: {
        position: 'absolute',
        top: height * 0.30,
        left: 0,
        right: 0,
        bottom: 0,
        opacity: 0.45,
    },
    safeArea: {
        flex: 1,
    },
    progressBar: {
        flexDirection: 'row',
        gap: 5,
        paddingHorizontal: Spacing.lg,
        paddingTop: Spacing.sm,
    },
    progressSegment: {
        flex: 1,
        height: 3,
        borderRadius: 2,
    },
    segDone: { backgroundColor: Colors.primaryLight, opacity: 0.7 },
    segActive: { backgroundColor: Colors.primary },
    segInactive: { backgroundColor: 'rgba(255,255,255,0.25)' },
    bottomContent: {
        paddingHorizontal: Spacing.xl,
        paddingBottom: Platform.OS === 'ios' ? Spacing.lg : Spacing.xl,
    },
    title: {
        color: '#FFFFFF',
        fontSize: FontSizes.xxl,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: Spacing.sm,
    },
    subtitle: {
        color: 'rgba(255,255,255,0.75)',
        fontSize: FontSizes.sm,
        textAlign: 'center',
        lineHeight: 21,
        marginBottom: Spacing.xl,
    },
    button: {
        backgroundColor: Colors.primary,
        paddingVertical: 16,
        borderRadius: Radius.full,
        alignItems: 'center',
        marginBottom: Spacing.md,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: FontSizes.md,
        fontWeight: '600',
        letterSpacing: 0.3,
    },
    skipBtn: {
        paddingVertical: Spacing.sm,
        alignItems: 'center',
    },
    skipText: {
        color: 'rgba(255,255,255,0.90)',
        fontSize: FontSizes.md,
        fontWeight: '500',
    },
    homeIndicator: {
        width: 134,
        height: 5,
        borderRadius: 3,
        backgroundColor: 'rgba(255,255,255,0.28)',
        alignSelf: 'center',
        marginTop: Spacing.lg,
    },
});