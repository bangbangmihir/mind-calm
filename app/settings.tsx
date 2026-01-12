import React, { useEffect, useState, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Switch,
    TouchableOpacity,
    SafeAreaView,
    Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { FIXED_SCHEDULE_SLOTS, getAllScheduleSlots, formatTimeLabel } from '../constants/schedule';
import { SoundPicker, PermissionBanner, TimePickerModal } from '../components';
import { useSettings } from '../hooks';
import { NotificationService } from '../services';
import { NotificationPermissionStatus, SoundId } from '../types';

/**
 * Settings screen with custom time management
 */
export default function SettingsScreen() {
    const {
        settings,
        updateSettings,
        toggleEnabled,
        toggleQuietMode,
        addCustomSlot,
        removeCustomSlot,
        isLoading
    } = useSettings();
    const [permissionStatus, setPermissionStatus] = useState<NotificationPermissionStatus>('undetermined');
    const [showTimePicker, setShowTimePicker] = useState(false);

    useEffect(() => {
        checkPermissionStatus();
    }, []);

    const checkPermissionStatus = async () => {
        const status = await NotificationService.getPermissionStatus();
        setPermissionStatus(status);
    };

    const handleRequestPermission = async () => {
        const granted = await NotificationService.requestPermission();
        setPermissionStatus(granted ? 'granted' : 'denied');

        if (granted) {
            await NotificationService.scheduleAllNotifications();
        }
    };

    const handleOpenSettings = async () => {
        await NotificationService.openSettings();
    };

    const handleSoundSelect = async (soundId: SoundId) => {
        await updateSettings({ selectedSound: soundId });
        // Reschedule notifications with new sound
        await NotificationService.scheduleAllNotifications();
    };

    const handleToggleEnabled = async () => {
        await toggleEnabled();

        if (!settings.enabled) {
            await NotificationService.scheduleAllNotifications();
        } else {
            await NotificationService.cancelAllNotifications();
        }
    };

    const handleAddCustomTime = async (hour: number, minute: number) => {
        const success = await addCustomSlot(hour, minute);
        if (success) {
            // Reschedule notifications with new time
            await NotificationService.scheduleAllNotifications();
        } else {
            Alert.alert('Time Exists', 'This time is already in your schedule.');
        }
    };

    const handleRemoveCustomTime = (slotId: string, label: string) => {
        Alert.alert(
            'Remove Time',
            `Remove ${label} from your schedule?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Remove',
                    style: 'destructive',
                    onPress: async () => {
                        await removeCustomSlot(slotId);
                        await NotificationService.scheduleAllNotifications();
                    }
                },
            ]
        );
    };

    // Get all slots including custom ones
    const allSlots = getAllScheduleSlots(settings.customSlots);
    const customSlotCount = settings.customSlots.length;

    if (isLoading) {
        return (
            <View style={styles.container}>
                <LinearGradient
                    colors={[COLORS.gradientStart, COLORS.gradientMiddle]}
                    style={styles.gradient}
                />
                <Text style={styles.loadingText}>Loading...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[COLORS.gradientStart, COLORS.gradientMiddle, COLORS.backgroundLight]}
                style={styles.gradient}
            />
            <SafeAreaView style={styles.safeArea}>
                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={styles.headerTitle}>Settings</Text>
                        <Text style={styles.headerSubtitle}>Customize your meditation experience</Text>
                    </View>

                    {/* Notification Permission Banner */}
                    <PermissionBanner
                        status={permissionStatus}
                        onRequest={handleRequestPermission}
                        onOpenSettings={handleOpenSettings}
                    />

                    {/* Enable/Disable Toggle */}
                    <View style={styles.card}>
                        <View style={styles.settingRow}>
                            <View style={styles.settingInfo}>
                                <Text style={styles.settingLabel}>Daily Cues</Text>
                                <Text style={styles.settingDescription}>
                                    Receive meditation reminders at scheduled times
                                </Text>
                            </View>
                            <Switch
                                value={settings.enabled}
                                onValueChange={handleToggleEnabled}
                                trackColor={{ false: COLORS.border, true: COLORS.accent }}
                                thumbColor={settings.enabled ? COLORS.accentLight : COLORS.textMuted}
                            />
                        </View>

                        <View style={styles.divider} />

                        {/* Quiet Mode Toggle */}
                        <View style={styles.settingRow}>
                            <View style={styles.settingInfo}>
                                <Text style={styles.settingLabel}>Quiet Mode</Text>
                                <Text style={styles.settingDescription}>
                                    Visual meditation without audio
                                </Text>
                            </View>
                            <Switch
                                value={settings.quietMode}
                                onValueChange={toggleQuietMode}
                                trackColor={{ false: COLORS.border, true: COLORS.accent }}
                                thumbColor={settings.quietMode ? COLORS.accentLight : COLORS.textMuted}
                            />
                        </View>
                    </View>

                    {/* Sound Picker */}
                    <View style={styles.card}>
                        <SoundPicker
                            selectedId={settings.selectedSound}
                            onSelect={handleSoundSelect}
                            disabled={settings.quietMode}
                        />
                    </View>

                    {/* Schedule Display */}
                    <View style={styles.card}>
                        <View style={styles.scheduleHeader}>
                            <View>
                                <Text style={styles.sectionTitle}>Daily Schedule</Text>
                                <Text style={styles.scheduleNote}>
                                    {8 + customSlotCount} scheduled times
                                </Text>
                            </View>
                            <TouchableOpacity
                                style={styles.addButton}
                                onPress={() => setShowTimePicker(true)}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.addButtonText}>+ Add Time</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.scheduleGrid}>
                            {allSlots.map((slot) => (
                                <TouchableOpacity
                                    key={slot.id}
                                    style={[
                                        styles.scheduleItem,
                                        slot.isCustom && styles.scheduleItemCustom,
                                    ]}
                                    onPress={() => slot.isCustom && handleRemoveCustomTime(slot.id, slot.label)}
                                    disabled={!slot.isCustom}
                                    activeOpacity={slot.isCustom ? 0.7 : 1}
                                >
                                    <Text style={[
                                        styles.scheduleTime,
                                        slot.isCustom && styles.scheduleTimeCustom,
                                    ]}>
                                        {slot.label}
                                    </Text>
                                    {slot.isCustom && (
                                        <Text style={styles.removeIcon}>×</Text>
                                    )}
                                </TouchableOpacity>
                            ))}
                        </View>

                        {customSlotCount > 0 && (
                            <Text style={styles.customHint}>
                                Tap custom times (highlighted) to remove
                            </Text>
                        )}
                    </View>

                    {/* About Section */}
                    <View style={styles.aboutSection}>
                        <Text style={styles.aboutSymbol}>☀</Text>
                        <Text style={styles.aboutTitle}>Mind Traffic</Text>
                        <Text style={styles.aboutText}>
                            Inspired by Brahma Kumaris Rajyoga Meditation
                        </Text>
                        <Text style={styles.versionText}>Version 1.0.0</Text>
                    </View>
                </ScrollView>
            </SafeAreaView>

            {/* Time Picker Modal */}
            <TimePickerModal
                visible={showTimePicker}
                onClose={() => setShowTimePicker(false)}
                onSelect={handleAddCustomTime}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    gradient: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    safeArea: {
        flex: 1,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: SPACING.lg,
        paddingBottom: SPACING.xxl * 2,
    },
    loadingText: {
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginTop: SPACING.xxl,
    },
    header: {
        marginBottom: SPACING.xl,
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '300',
        color: COLORS.textPrimary,
        letterSpacing: 2,
        marginBottom: SPACING.xs,
    },
    headerSubtitle: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    card: {
        backgroundColor: COLORS.backgroundCard,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.lg,
        marginBottom: SPACING.md,
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.card,
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    settingInfo: {
        flex: 1,
        marginRight: SPACING.md,
    },
    settingLabel: {
        fontSize: 16,
        fontWeight: '500',
        color: COLORS.textPrimary,
        marginBottom: 4,
    },
    settingDescription: {
        fontSize: 13,
        color: COLORS.textSecondary,
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.border,
        marginVertical: SPACING.md,
    },
    scheduleHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: SPACING.md,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: COLORS.textPrimary,
        marginBottom: SPACING.xs,
    },
    scheduleNote: {
        fontSize: 12,
        color: COLORS.textMuted,
    },
    addButton: {
        backgroundColor: COLORS.accentGlow,
        paddingVertical: SPACING.sm,
        paddingHorizontal: SPACING.md,
        borderRadius: BORDER_RADIUS.sm,
        borderWidth: 1,
        borderColor: COLORS.accent,
    },
    addButtonText: {
        fontSize: 13,
        color: COLORS.accent,
        fontWeight: '500',
    },
    scheduleGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SPACING.sm,
    },
    scheduleItem: {
        backgroundColor: COLORS.glass,
        paddingVertical: SPACING.sm,
        paddingHorizontal: SPACING.md,
        borderRadius: BORDER_RADIUS.sm,
        borderWidth: 1,
        borderColor: COLORS.borderLight,
        flexDirection: 'row',
        alignItems: 'center',
    },
    scheduleItemCustom: {
        backgroundColor: COLORS.accentGlow,
        borderColor: COLORS.accent,
    },
    scheduleTime: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    scheduleTimeCustom: {
        color: COLORS.accent,
        fontWeight: '500',
    },
    removeIcon: {
        fontSize: 16,
        color: COLORS.accent,
        marginLeft: SPACING.xs,
        fontWeight: 'bold',
    },
    customHint: {
        fontSize: 11,
        color: COLORS.textMuted,
        marginTop: SPACING.sm,
        fontStyle: 'italic',
    },
    aboutSection: {
        marginTop: SPACING.xl,
        alignItems: 'center',
        paddingVertical: SPACING.xl,
    },
    aboutSymbol: {
        fontSize: 40,
        color: COLORS.accent,
        marginBottom: SPACING.sm,
    },
    aboutTitle: {
        fontSize: 20,
        fontWeight: '300',
        color: COLORS.textPrimary,
        letterSpacing: 2,
        marginBottom: SPACING.xs,
    },
    aboutText: {
        fontSize: 13,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginBottom: SPACING.sm,
    },
    versionText: {
        fontSize: 12,
        color: COLORS.textMuted,
    },
});
