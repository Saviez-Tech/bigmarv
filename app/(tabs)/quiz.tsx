// app/(tabs)/quiz.tsx
import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const { width } = Dimensions.get('window');

// ── Quiz data ──────────────────────────────────────────────
interface Question {
    id: number;
    question: string;
    options: string[];
    correctIndex: number;
}

const QUESTIONS: Question[] = [
    {
        id: 1,
        question: 'Which team is currently top of the 2025-26 UEFA Champions League table after eight matchdays?',
        options: ['Bayern Munich', 'Real Madrid', 'Arsenal', 'Paris Saint-German (PSG)'],
        correctIndex: 2,
    },
    {
        id: 2,
        question: 'Which African country won the 2023 Africa Cup of Nations?',
        options: ['Nigeria', 'Senegal', 'Ivory Coast', 'Cameroon'],
        correctIndex: 2,
    },
    {
        id: 3,
        question: 'What is the capital city of Nigeria?',
        options: ['Lagos', 'Abuja', 'Port Harcourt', 'Kano'],
        correctIndex: 1,
    },
    {
        id: 4,
        question: 'Which company developed the ChatGPT AI model?',
        options: ['Google', 'Meta', 'OpenAI', 'Anthropic'],
        correctIndex: 2,
    },
    {
        id: 5,
        question: 'What year was the first iPhone released?',
        options: ['2005', '2006', '2007', '2008'],
        correctIndex: 2,
    },
];

const TOTAL_TIME = 2 * 60; // 2 minutes per question

type AnswerState = 'idle' | 'selected' | 'validated';

export default function QuizScreen() {
    const [questionIndex, setQuestionIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [answerState, setAnswerState] = useState<AnswerState>('idle');
    const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
    const [score, setScore] = useState(0);

    const progressAnim = useRef(new Animated.Value(0)).current;
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const question = QUESTIONS[questionIndex % QUESTIONS.length];

    // Timer countdown
    useEffect(() => {
        setTimeLeft(TOTAL_TIME);
        timerRef.current = setInterval(() => {
            setTimeLeft(t => {
                if (t <= 1) { clearInterval(timerRef.current!); return 0; }
                return t - 1;
            });
        }, 1000);
        return () => clearInterval(timerRef.current!);
    }, [questionIndex]);

    // Progress bar animation
    useEffect(() => {
        Animated.timing(progressAnim, {
            toValue: (questionIndex + 1) / QUESTIONS.length,
            duration: 300,
            useNativeDriver: false,
        }).start();
    }, [questionIndex]);

    const timerMM = String(Math.floor(timeLeft / 60)).padStart(2, '0');
    const timerSS = String(timeLeft % 60).padStart(2, '0');

    const handleSelect = (index: number) => {
        if (answerState === 'validated') return;
        setSelectedOption(index);
        setAnswerState('selected');
    };

    const handleContinue = () => {
        if (answerState === 'selected') {
            // Validate answer
            if (selectedOption === question.correctIndex) setScore(s => s + 1);
            setAnswerState('validated');
        } else if (answerState === 'validated') {
            // Next question
            if (questionIndex >= QUESTIONS.length - 1) {
                router.replace('/(tabs)/quiz-result');
            } else {
                setQuestionIndex(i => i + 1);
                setSelectedOption(null);
                setAnswerState('idle');
            }
        }
    };

    const getOptionStyle = (index: number) => {
        if (answerState === 'idle') return styles.optionDefault;
        if (answerState === 'selected') {
            return index === selectedOption ? styles.optionSelected : styles.optionDefault;
        }
        // Validated
        if (index === question.correctIndex) return styles.optionCorrect;
        if (index === selectedOption && selectedOption !== question.correctIndex) return styles.optionWrong;
        return styles.optionDefault;
    };

    const getOptionTextStyle = (index: number) => {
        if (answerState === 'idle') return styles.optionText;
        if (answerState === 'selected') {
            return index === selectedOption ? styles.optionTextSelected : styles.optionText;
        }
        if (index === question.correctIndex) return styles.optionTextValidated;
        if (index === selectedOption) return styles.optionTextValidated;
        return styles.optionText;
    };

    const showIcon = answerState === 'validated';
    const btnLabel = answerState === 'validated' ? 'Next' : 'Continue';
    const btnActive = answerState !== 'idle';

    return (
        <SafeAreaView style={styles.container}>
            {/* ── Header ── */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                    <Text style={styles.backIcon}>‹</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Quiz</Text>
                <View style={styles.timerWrapper}>
                    <Text style={styles.timerText}>{timerMM}:{timerSS}</Text>
                    <Text style={styles.timerIcon}>⏱</Text>
                </View>
            </View>

            {/* ── Progress bar ── */}
            <View style={styles.progressTrack}>
                <Animated.View
                    style={[
                        styles.progressFill,
                        {
                            width: progressAnim.interpolate({
                                inputRange: [0, 1],
                                outputRange: ['0%', '100%'],
                            }),
                        },
                    ]}
                />
            </View>

            {/* ── Question card ── */}
            <LinearGradient
                colors={['#6D28D9', '#4C1D95', '#2D1565']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.questionCard}
            >
                {/* Decorative blob */}
                <View style={styles.blob1} />
                <View style={styles.blob2} />

                <Text style={styles.questionMeta}>Question {questionIndex + 1} of {QUESTIONS.length}</Text>
                <Text style={styles.questionText}>{question.question}</Text>
            </LinearGradient>

            {/* ── Options ── */}
            <View style={styles.optionsList}>
                {question.options.map((opt, i) => (
                    <TouchableOpacity
                        key={i}
                        style={[styles.optionBase, getOptionStyle(i)]}
                        onPress={() => handleSelect(i)}
                        activeOpacity={0.8}
                        disabled={answerState === 'validated'}
                    >
                        <Text style={[styles.optionTextBase, getOptionTextStyle(i)]}>
                            {opt}
                        </Text>
                        {showIcon && i === question.correctIndex && (
                            <View style={styles.iconCircle}>
                                <Text style={styles.iconCheckmark}>✓</Text>
                            </View>
                        )}
                        {showIcon && i === selectedOption && selectedOption !== question.correctIndex && (
                            <View style={[styles.iconCircle, styles.iconCircleWrong]}>
                                <Text style={styles.iconCross}>✕</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                ))}
            </View>

            {/* ── Continue / Next button ── */}
            <View style={styles.btnWrapper}>
                <TouchableOpacity
                    style={[styles.continueBtn, !btnActive && styles.continueBtnDisabled]}
                    onPress={handleContinue}
                    disabled={!btnActive}
                >
                    <Text style={styles.continueBtnText}>{btnLabel}</Text>
                </TouchableOpacity>
                <View style={styles.homeIndicator} />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0F0F0F' },

    // Header
    header: {
        flexDirection: 'row', alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.lg, paddingVertical: 12,
    },
    backBtn: {
        width: 36, height: 36, borderRadius: 10,
        backgroundColor: Colors.surface,
        justifyContent: 'center', alignItems: 'center',
    },
    backIcon: { color: '#fff', fontSize: 22, fontWeight: '300', lineHeight: 26, marginTop: -2 },
    headerTitle: { color: '#fff', fontSize: FontSizes.lg, fontWeight: '700' },
    timerWrapper: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    timerText: { color: '#fff', fontSize: FontSizes.md, fontWeight: '600' },
    timerIcon: { fontSize: 16 },

    // Progress bar
    progressTrack: {
        height: 4,
        backgroundColor: Colors.border,
        marginHorizontal: Spacing.lg,
        borderRadius: 2,
        marginBottom: Spacing.md,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: Colors.primary,
        borderRadius: 2,
    },

    // Question card
    questionCard: {
        marginHorizontal: Spacing.lg,
        borderRadius: 16,
        padding: Spacing.lg,
        marginBottom: Spacing.xl,
        overflow: 'hidden',
        position: 'relative',
        minHeight: 120,
    },
    blob1: {
        position: 'absolute', right: -20, top: -20,
        width: 100, height: 100, borderRadius: 50,
        backgroundColor: 'rgba(167,139,250,0.25)',
    },
    blob2: {
        position: 'absolute', left: 40, bottom: -30,
        width: 80, height: 80, borderRadius: 40,
        backgroundColor: 'rgba(99,102,241,0.20)',
    },
    questionMeta: {
        color: 'rgba(255,255,255,0.65)',
        fontSize: FontSizes.xs, fontWeight: '600',
        marginBottom: Spacing.sm,
    },
    questionText: {
        color: '#fff',
        fontSize: FontSizes.md, fontWeight: '700',
        lineHeight: 22,
    },

    // Options
    optionsList: {
        paddingHorizontal: Spacing.lg,
        gap: 10,
        flex: 1,
    },
    optionBase: {
        flexDirection: 'row', alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.md, paddingVertical: 15,
        borderRadius: Radius.md,
        borderWidth: 1,
    },
    optionTextBase: { fontSize: FontSizes.sm, fontWeight: '500', flex: 1 },

    // States
    optionDefault: {
        backgroundColor: Colors.surface,
        borderColor: Colors.border,
    },
    optionSelected: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    optionCorrect: {
        backgroundColor: '#16A34A',
        borderColor: '#15803D',
    },
    optionWrong: {
        backgroundColor: '#DC2626',
        borderColor: '#B91C1C',
    },
    optionText: { color: Colors.textSecondary },
    optionTextSelected: { color: '#fff', fontWeight: '600' },
    optionTextValidated: { color: '#fff', fontWeight: '600' },

    // Validation icons
    iconCircle: {
        width: 24, height: 24, borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.25)',
        justifyContent: 'center', alignItems: 'center',
    },
    iconCircleWrong: { backgroundColor: 'rgba(255,255,255,0.25)' },
    iconCheckmark: { color: '#fff', fontSize: 13, fontWeight: '800' },
    iconCross: { color: '#fff', fontSize: 13, fontWeight: '800' },

    // Bottom
    btnWrapper: {
        paddingHorizontal: Spacing.lg,
        paddingTop: Spacing.lg,
        paddingBottom: 100, // clears the floating tab bar (80 bar + some breathing room)
    },
    continueBtn: {
        backgroundColor: Colors.primary,
        borderRadius: Radius.full,
        paddingVertical: 16,
        alignItems: 'center',
    },
    continueBtnDisabled: { opacity: 0.4 },
    continueBtnText: { color: '#fff', fontSize: FontSizes.md, fontWeight: '700' },
    homeIndicator: {
        width: 134, height: 5, borderRadius: 3,
        backgroundColor: Colors.border,
        alignSelf: 'center', marginTop: Spacing.md,
    },
});