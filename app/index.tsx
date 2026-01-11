import React, { useEffect, useCallback, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
    Dimensions,
    Animated,
    Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { MeditationSession } from '../components';
import { useSettings, useSessionTrigger } from '../hooks';
import { NotificationService, StorageService } from '../services';
import { getSlotDateKey } from '../constants/schedule';

const { height: SCREEN_HEIGHT, width: SCREEN_WIDTH } = Dimensions.get('window');

/**
 * Home screen with Brahma Kumaris inspired design
 */
export default function HomeScreen() {
    const router = useRouter();
    const { settings, isLoading } = useSettings();
    const { shouldStartSession, triggeredSlotId, clearTrigger, manualTrigger } = useSessionTrigger();
    const [sessionActive, setSessionActive] = useState(false);
    const fadeAnim = useState(new Animated.Value(0))[0];
    const slideAnim = useState(new Animated.Value(30))[0];

    // Handle session auto-start from trigger
    useEffect(() => {
        if (shouldStartSession && settings.enabled && !sessionActive) {
            setSessionActive(true);
        }
    }, [shouldStartSession, settings.enabled, sessionActive]);

    // Setup notification response listener
    useEffect(() => {
        const cleanup = NotificationService.addResponseListener(async (slotId) => {
            if (slotId && settings.enabled) {
                const slotKey = getSlotDateKey(slotId);
                const alreadyTriggered = await StorageService.isSlotTriggered(slotKey);

                if (!alreadyTriggered) {
                    await StorageService.markSlotTriggered(slotKey);
                    manualTrigger(slotId);
                    setSessionActive(true);
                }
            }
        });

        return cleanup;
    }, [settings.enabled, manualTrigger]);

    // Entrance animation
    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 800,
                useNativeDriver: true,
            }),
        ]).start();
    }, [fadeAnim, slideAnim]);

    const handleSessionComplete = useCallback(() => {
        setSessionActive(false);
        clearTrigger();
    }, [clearTrigger]);

    const handleSessionDismiss = useCallback(() => {
        setSessionActive(false);
        clearTrigger();
    }, [clearTrigger]);

    const handleSettingsPress = useCallback(() => {
        router.push('/settings');
    }, [router]);

    const handleStartSession = useCallback(() => {
        if (settings.enabled) {
            setSessionActive(true);
        }
    }, [settings.enabled]);

    if (isLoading) {
        return (
            <View style={styles.container}>
                <LinearGradient
                    colors={[COLORS.gradientStart, COLORS.gradientMiddle, COLORS.gradientEnd]}
                    style={styles.gradient}
                />
                <StatusBar style="light" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[COLORS.gradientStart, COLORS.gradientMiddle, COLORS.gradientEnd]}
                style={styles.gradient}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
            />
            <StatusBar style="light" />

            {/* Golden glow at top */}
            <View style={styles.topGlow} />

            {/* Active meditation session overlay */}
            <MeditationSession
                isActive={sessionActive}
                soundId={settings.selectedSound}
                quietMode={settings.quietMode}
                onComplete={handleSessionComplete}
                onDismiss={handleSessionDismiss}
            />

            {/* Idle state */}
            {!sessionActive && (
                <SafeAreaView style={styles.safeArea}>
                    <Animated.View
                        style={[
                            styles.content,
                            {
                                opacity: fadeAnim,
                                transform: [{ translateY: slideAnim }],
                            }
                        ]}
                    >
                        {/* Brahma Kumaris inspired header */}
                        <View style={styles.header}>
                            <Text style={styles.symbol}>☀</Text>
                            <Text style={styles.title}>Mind Traffic</Text>
                            <Text style={styles.tagline}>Rajyoga Meditation</Text>
                        </View>

                        {/* Main card with glassmorphism */}
                        <View style={styles.mainCard}>
                            <Text style={styles.cardTitle}>Daily Meditation Cues</Text>
                            <Text style={styles.cardDescription}>
                                Gentle reminders throughout the day to pause, breathe, and reconnect with your inner peace.
                            </Text>

                            {/* Status */}
                            <View style={styles.statusContainer}>
                                <View style={[
                                    styles.statusDot,
                                    settings.enabled ? styles.statusActive : styles.statusInactive
                                ]} />
                                <Text style={styles.statusText}>
                                    {settings.enabled ? '8 daily reminders active' : 'Reminders paused'}
                                </Text>
                            </View>
                        </View>

                        {/* Action buttons */}
                        <View style={styles.actionsContainer}>
                            <TouchableOpacity
                                style={styles.primaryButton}
                                onPress={handleStartSession}
                                activeOpacity={0.8}
                                disabled={!settings.enabled}
                            >
                                <LinearGradient
                                    colors={[COLORS.accent, COLORS.accentLight]}
                                    style={styles.buttonGradient}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                >
                                    <Text style={styles.primaryButtonText}>Begin Meditation</Text>
                                </LinearGradient>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.secondaryButton}
                                onPress={handleSettingsPress}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.secondaryButtonText}>Settings</Text>
                            </TouchableOpacity>
                        </View>
                    </Animated.View>

                    {/* Footer quote */}
                    <View style={styles.footer}>
                        <Text style={styles.footerQuote}>
                            "Peace begins with a peaceful mind"
                        </Text>
                        <Text style={styles.footerCredit}>— Brahma Kumaris</Text>
                    </View>
                </SafeAreaView>
            )}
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
    topGlow: {
        position: 'absolute',
        top: -50,
        left: SCREEN_WIDTH * 0.15,
        right: SCREEN_WIDTH * 0.15,
        height: 200,
        backgroundColor: COLORS.goldGlow,
        borderRadius: 150,
        opacity: 0.6,
    },
    safeArea: {
        flex: 1,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: SPACING.lg,
    },
    header: {
        alignItems: 'center',
        marginBottom: SPACING.xl,
    },
    symbol: {
        fontSize: 56,
        color: COLORS.accent,
        marginBottom: SPACING.sm,
    },
    title: {
        fontSize: 36,
        fontWeight: '300',
        color: COLORS.textPrimary,
        letterSpacing: 4,
        marginBottom: SPACING.xs,
    },
    tagline: {
        fontSize: 14,
        color: COLORS.accent,
        letterSpacing: 3,
        textTransform: 'uppercase',
    },
    mainCard: {
        backgroundColor: COLORS.backgroundCard,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.xl,
        marginBottom: SPACING.xl,
        width: '100%',
        maxWidth: 340,
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.card,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: '500',
        color: COLORS.textPrimary,
        marginBottom: SPACING.sm,
        textAlign: 'center',
    },
    cardDescription: {
        fontSize: 14,
        color: COLORS.textSecondary,
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: SPACING.lg,
    },
    statusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    statusDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        marginRight: SPACING.sm,
    },
    statusActive: {
        backgroundColor: COLORS.success,
    },
    statusInactive: {
        backgroundColor: COLORS.textMuted,
    },
    statusText: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    actionsContainer: {
        alignItems: 'center',
        gap: SPACING.md,
    },
    primaryButton: {
        borderRadius: 30,
        overflow: 'hidden',
        ...SHADOWS.glow,
    },
    buttonGradient: {
        paddingVertical: SPACING.md + 2,
        paddingHorizontal: SPACING.xl * 2,
    },
    primaryButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.gradientStart,
        letterSpacing: 1,
    },
    secondaryButton: {
        paddingVertical: SPACING.md,
        paddingHorizontal: SPACING.xl,
        borderRadius: 30,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    secondaryButtonText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        letterSpacing: 1,
    },
    footer: {
        paddingVertical: SPACING.xl,
        alignItems: 'center',
    },
    footerQuote: {
        fontSize: 14,
        fontStyle: 'italic',
        color: COLORS.accent,
        opacity: 0.8,
        marginBottom: SPACING.xs,
    },
    footerCredit: {
        fontSize: 12,
        color: COLORS.textMuted,
    },
});
