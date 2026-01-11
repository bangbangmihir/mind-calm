import React, { useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SPACING } from '../constants/theme';
import { CountdownTimer } from './CountdownTimer';
import { AudioService } from '../services';
import { SoundId } from '../types';

interface MeditationSessionProps {
    isActive: boolean;
    soundId: SoundId;
    quietMode: boolean;
    onComplete: () => void;
    onDismiss?: () => void;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export function MeditationSession({
    isActive,
    soundId,
    quietMode,
    onComplete,
    onDismiss,
}: MeditationSessionProps) {
    useEffect(() => {
        if (!isActive) {
            AudioService.stopSound();
            return;
        }

        const startSession = async () => {
            await AudioService.initialize();

            if (!quietMode) {
                try {
                    await AudioService.playSound(soundId, onComplete);
                } catch (error) {
                    console.error('Failed to play audio:', error);
                }
            }
        };

        startSession();

        return () => {
            AudioService.stopSound();
        };
    }, [isActive, soundId, quietMode, onComplete]);

    const handleTimerComplete = useCallback(() => {
        AudioService.stopSound();
        onComplete();
    }, [onComplete]);

    if (!isActive) {
        return null;
    }

    return (
        <View style={styles.container}>
            <StatusBar style="light" hidden />

            <LinearGradient
                colors={[COLORS.gradientStart, COLORS.gradientMiddle, COLORS.gradientEnd]}
                style={styles.gradient}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
            />

            <View style={styles.glowOverlay} />

            <View style={styles.content}>
                <Text style={styles.symbol}>☸</Text>
                <Text style={styles.primaryText}>Sit in Silence</Text>
                <Text style={styles.subText}>One minute. Return to stillness.</Text>

                <View style={styles.timerContainer}>
                    <CountdownTimer
                        isActive={isActive}
                        onComplete={handleTimerComplete}
                    />
                </View>

                <Text style={styles.quote}>"I am a peaceful soul..."</Text>
            </View>

            {onDismiss && (
                <TouchableOpacity
                    style={styles.dismissArea}
                    onPress={onDismiss}
                    activeOpacity={0.8}
                >
                    <View style={styles.dismissButton}>
                        <Text style={styles.dismissText}>End Session</Text>
                    </View>
                </TouchableOpacity>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1000,
    },
    gradient: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    glowOverlay: {
        position: 'absolute',
        top: -100,
        left: SCREEN_WIDTH * 0.1,
        right: SCREEN_WIDTH * 0.1,
        height: 300,
        backgroundColor: COLORS.goldGlow,
        borderRadius: 200,
        opacity: 0.5,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: SPACING.xl,
    },
    symbol: {
        fontSize: 48,
        color: COLORS.accent,
        marginBottom: SPACING.lg,
        opacity: 0.8,
    },
    primaryText: {
        fontSize: 38,
        fontWeight: '300',
        color: COLORS.textPrimary,
        textAlign: 'center',
        marginBottom: SPACING.sm,
        letterSpacing: 3,
    },
    subText: {
        fontSize: 16,
        fontWeight: '300',
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginBottom: SPACING.xxl * 1.5,
        letterSpacing: 1,
    },
    timerContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: SPACING.xxl,
    },
    quote: {
        fontSize: 18,
        fontStyle: 'italic',
        color: COLORS.accent,
        textAlign: 'center',
        opacity: 0.8,
        letterSpacing: 1,
    },
    dismissArea: {
        position: 'absolute',
        bottom: SPACING.xxl * 2,
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    dismissButton: {
        backgroundColor: COLORS.backgroundCard,
        paddingVertical: SPACING.md,
        paddingHorizontal: SPACING.xl,
        borderRadius: 30,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    dismissText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        letterSpacing: 1,
    },
});
