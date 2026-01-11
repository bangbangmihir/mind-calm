import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { COLORS, SPACING } from '../constants/theme';
import { SESSION_DURATION_SECONDS } from '../constants/schedule';

interface CountdownTimerProps {
    isActive: boolean;
    onComplete?: () => void;
    style?: object;
}

export function CountdownTimer({ isActive, onComplete, style }: CountdownTimerProps) {
    const [seconds, setSeconds] = useState(SESSION_DURATION_SECONDS);
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const glowAnim = useRef(new Animated.Value(0.3)).current;
    const rotateAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (!isActive) {
            setSeconds(SESSION_DURATION_SECONDS);
            return;
        }

        const interval = setInterval(() => {
            setSeconds(prev => {
                if (prev <= 1) {
                    clearInterval(interval);
                    onComplete?.();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [isActive, onComplete]);

    useEffect(() => {
        if (!isActive) return;

        const pulseSequence = Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1.08,
                    duration: 3000,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 3000,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
            ])
        );

        const glowSequence = Animated.loop(
            Animated.sequence([
                Animated.timing(glowAnim, {
                    toValue: 0.6,
                    duration: 3000,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
                Animated.timing(glowAnim, {
                    toValue: 0.3,
                    duration: 3000,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
            ])
        );

        const rotateSequence = Animated.loop(
            Animated.timing(rotateAnim, {
                toValue: 1,
                duration: 60000,
                easing: Easing.linear,
                useNativeDriver: true,
            })
        );

        pulseSequence.start();
        glowSequence.start();
        rotateSequence.start();

        return () => {
            pulseSequence.stop();
            glowSequence.stop();
            rotateSequence.stop();
        };
    }, [isActive, pulseAnim, glowAnim, rotateAnim]);

    const formatTime = (s: number): string => {
        const mins = Math.floor(s / 60);
        const secs = s % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const spin = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    return (
        <Animated.View
            style={[
                styles.container,
                style,
                { transform: [{ scale: pulseAnim }] },
            ]}
        >
            <Animated.View
                style={[
                    styles.outerRing,
                    { opacity: glowAnim, transform: [{ rotate: spin }] },
                ]}
            />
            <View style={styles.innerGlow} />
            <Text style={styles.timerText}>{formatTime(seconds)}</Text>
            <Text style={styles.labelText}>remaining</Text>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 200,
        height: 200,
    },
    outerRing: {
        position: 'absolute',
        width: 220,
        height: 220,
        borderRadius: 110,
        borderWidth: 2,
        borderColor: COLORS.accent,
        borderStyle: 'dashed',
    },
    innerGlow: {
        position: 'absolute',
        width: 180,
        height: 180,
        borderRadius: 90,
        backgroundColor: COLORS.timerGlow,
        borderWidth: 1,
        borderColor: COLORS.timerRing,
    },
    timerText: {
        fontSize: 64,
        fontWeight: '200',
        color: COLORS.accentLight,
        letterSpacing: 4,
    },
    labelText: {
        fontSize: 14,
        color: COLORS.textMuted,
        letterSpacing: 2,
        marginTop: SPACING.xs,
        textTransform: 'uppercase',
    },
});
