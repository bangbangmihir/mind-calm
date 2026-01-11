import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS } from '../constants/theme';
import { NotificationPermissionStatus } from '../types';

interface PermissionBannerProps {
    /** Current notification permission status */
    status: NotificationPermissionStatus;
    /** Callback when user taps request button */
    onRequest: () => void;
    /** Callback to open system settings */
    onOpenSettings: () => void;
}

/**
 * Banner showing notification permission status with Brahma Kumaris styling
 */
export function PermissionBanner({ status, onRequest, onOpenSettings }: PermissionBannerProps) {
    if (status === 'granted') {
        return (
            <View style={[styles.container, styles.granted]}>
                <Text style={styles.grantedIcon}>✓</Text>
                <Text style={styles.textGranted}>Notifications enabled</Text>
            </View>
        );
    }

    if (status === 'denied') {
        return (
            <View style={[styles.container, styles.denied]}>
                <View style={styles.content}>
                    <Text style={styles.warningIcon}>⚠</Text>
                    <View style={styles.textContainer}>
                        <Text style={styles.title}>Notifications disabled</Text>
                        <Text style={styles.subtitle}>
                            Enable notifications to receive meditation reminders
                        </Text>
                    </View>
                </View>
                <TouchableOpacity
                    style={styles.button}
                    onPress={onOpenSettings}
                    activeOpacity={0.7}
                >
                    <Text style={styles.buttonText}>Open Settings</Text>
                </TouchableOpacity>
            </View>
        );
    }

    // Undetermined status
    return (
        <View style={[styles.container, styles.undetermined]}>
            <View style={styles.content}>
                <Text style={styles.bellIcon}>🔔</Text>
                <View style={styles.textContainer}>
                    <Text style={styles.title}>Enable notifications</Text>
                    <Text style={styles.subtitle}>
                        Get gentle reminders at scheduled times
                    </Text>
                </View>
            </View>
            <TouchableOpacity
                style={[styles.button, styles.buttonPrimary]}
                onPress={onRequest}
                activeOpacity={0.7}
            >
                <Text style={[styles.buttonText, styles.buttonTextPrimary]}>Enable</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: SPACING.md,
        borderRadius: BORDER_RADIUS.md,
        marginBottom: SPACING.md,
        borderWidth: 1,
    },
    granted: {
        backgroundColor: 'rgba(124, 179, 66, 0.15)',
        borderColor: 'rgba(124, 179, 66, 0.3)',
    },
    denied: {
        backgroundColor: 'rgba(229, 115, 115, 0.15)',
        borderColor: 'rgba(229, 115, 115, 0.3)',
        flexDirection: 'column',
        alignItems: 'stretch',
    },
    undetermined: {
        backgroundColor: COLORS.backgroundCard,
        borderColor: COLORS.border,
        flexDirection: 'column',
        alignItems: 'stretch',
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.sm,
    },
    grantedIcon: {
        fontSize: 18,
        marginRight: SPACING.sm,
        color: COLORS.success,
    },
    warningIcon: {
        fontSize: 18,
        marginRight: SPACING.sm,
    },
    bellIcon: {
        fontSize: 18,
        marginRight: SPACING.sm,
    },
    textContainer: {
        flex: 1,
    },
    textGranted: {
        fontSize: 14,
        color: COLORS.success,
        fontWeight: '500',
    },
    title: {
        fontSize: 15,
        fontWeight: '500',
        color: COLORS.textPrimary,
        marginBottom: 2,
    },
    subtitle: {
        fontSize: 13,
        color: COLORS.textSecondary,
    },
    button: {
        paddingVertical: SPACING.sm,
        paddingHorizontal: SPACING.md,
        borderRadius: BORDER_RADIUS.sm,
        backgroundColor: COLORS.glass,
        alignSelf: 'flex-end',
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    buttonPrimary: {
        backgroundColor: COLORS.accent,
        borderColor: COLORS.accent,
    },
    buttonText: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.textPrimary,
    },
    buttonTextPrimary: {
        color: COLORS.gradientStart,
    },
});
