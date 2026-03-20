import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
;

interface Props {
    onGoogle?: () => void;
    onApple?: () => void;
    onPhone?: () => void;
}

export const SocialLoginButtons: React.FC<Props> = ({ onGoogle, onApple, onPhone }) => (
    <View style={styles.container}>
        <Text style={styles.orText}>Or Login with</Text>
        <View style={styles.row}>
            <SocialBtn label="Apple" icon="🍎" onPress={onApple} />
            <SocialBtn label="Google" icon="G" onPress={onGoogle} />
            <SocialBtn label="Phone" icon="📱" onPress={onPhone} />
        </View>
    </View>
);

const SocialBtn = ({
    label, icon, onPress,
}: { label: string; icon: string; onPress?: () => void }) => (
    <TouchableOpacity style={styles.btn} onPress={onPress}>
        <Text style={styles.icon}>{icon}</Text>
        <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    container: { marginTop: Spacing.lg, alignItems: 'center' },
    orText: { color: Colors.textSecondary, fontSize: FontSizes.sm, marginBottom: Spacing.md },
    row: { flexDirection: 'row', gap: Spacing.md },
    btn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: Radius.md,
        borderWidth: 1,
        borderColor: Colors.border,
        backgroundColor: Colors.surface,
    },
    icon: { fontSize: FontSizes.md, color: Colors.textPrimary },
    label: { fontSize: FontSizes.sm, color: Colors.textPrimary },
});