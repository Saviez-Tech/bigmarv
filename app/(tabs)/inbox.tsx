// app/(tabs)/inbox.tsx
import { Colors } from '@/constants/Colors';
import { FontSizes, Spacing } from '@/constants/theme';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function InboxScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.inner}>
                <Text style={styles.title}>Inbox</Text>
                <Text style={styles.sub}>Your messages will appear here</Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    inner: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: Spacing.xl },
    title: { color: Colors.textPrimary, fontSize: FontSizes.xxl, fontWeight: '700', marginBottom: Spacing.sm },
    sub: { color: Colors.textSecondary, fontSize: FontSizes.md },
});