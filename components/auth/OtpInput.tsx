import { Colors } from '@/constants/Colors';
import { FontSizes, Radius } from '@/constants/theme';
import React, { useRef, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
;

interface Props {
    length?: number;
    onComplete: (otp: string) => void;
}

export const OtpInput: React.FC<Props> = ({ length = 6, onComplete }) => {
    const [otp, setOtp] = useState<string[]>(Array(length).fill(''));
    const refs = useRef<(TextInput | null)[]>([]);

    const handleChange = (text: string, index: number) => {
        const newOtp = [...otp];
        newOtp[index] = text;
        setOtp(newOtp);
        if (text && index < length - 1) refs.current[index + 1]?.focus();
        if (newOtp.every(Boolean)) onComplete(newOtp.join(''));
    };

    const handleKeyPress = (key: string, index: number) => {
        if (key === 'Backspace' && !otp[index] && index > 0) {
            refs.current[index - 1]?.focus();
        }
    };

    return (
        <View style={styles.row}>
            {Array(length).fill(0).map((_, i) => (
                <TextInput
                    key={i}
                    ref={r => { refs.current[i] = r; }}
                    style={[styles.box, otp[i] ? styles.boxFilled : null]}
                    maxLength={1}
                    keyboardType="number-pad"
                    value={otp[i]}
                    onChangeText={t => handleChange(t, i)}
                    onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, i)}
                    selectionColor={Colors.primary}
                />
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    row: { flexDirection: 'row', gap: 10, justifyContent: 'center' },
    box: {
        width: 48,
        height: 52,
        borderRadius: Radius.md,
        borderWidth: 1.5,
        borderColor: Colors.border,
        backgroundColor: Colors.surface,
        textAlign: 'center',
        fontSize: FontSizes.xl,
        color: Colors.textPrimary,
    },
    boxFilled: {
        borderColor: Colors.primary,
        backgroundColor: Colors.surfaceElevated,
    },
});