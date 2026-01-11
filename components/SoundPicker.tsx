import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS } from '../constants/theme';
import { SOUND_OPTIONS } from '../constants/sounds';
import { SoundId } from '../types';

interface SoundPickerProps {
    /** Currently selected sound ID */
    selectedId: SoundId;
    /** Callback when a sound is selected */
    onSelect: (id: SoundId) => void;
    /** Whether the picker is disabled */
    disabled?: boolean;
}

/**
 * Sound selection with Brahma Kumaris styling
 */
export function SoundPicker({ selectedId, onSelect, disabled }: SoundPickerProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>Meditation Sound</Text>
            <Text style={styles.sublabel}>Choose your audio commentary</Text>

            <View style={styles.optionsContainer}>
                {SOUND_OPTIONS.map((option, index) => (
                    <TouchableOpacity
                        key={option.id}
                        style={[
                            styles.option,
                            selectedId === option.id && styles.optionSelected,
                            disabled && styles.optionDisabled,
                            index < SOUND_OPTIONS.length - 1 && styles.optionBorder,
                        ]}
                        onPress={() => onSelect(option.id)}
                        disabled={disabled}
                        activeOpacity={0.7}
                    >
                        <View style={[
                            styles.radioOuter,
                            selectedId === option.id && styles.radioOuterSelected,
                        ]}>
                            {selectedId === option.id && <View style={styles.radioInner} />}
                        </View>
                        <Text
                            style={[
                                styles.optionText,
                                selectedId === option.id && styles.optionTextSelected,
                                disabled && styles.optionTextDisabled,
                            ]}
                        >
                            {option.name}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: SPACING.sm,
    },
    label: {
        fontSize: 16,
        fontWeight: '500',
        color: COLORS.textPrimary,
        marginBottom: SPACING.xs,
    },
    sublabel: {
        fontSize: 12,
        color: COLORS.textMuted,
        marginBottom: SPACING.md,
    },
    optionsContainer: {
        backgroundColor: COLORS.glass,
        borderRadius: BORDER_RADIUS.md,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: COLORS.borderLight,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: SPACING.md,
        paddingHorizontal: SPACING.md,
    },
    optionBorder: {
        borderBottomWidth: 1,
        borderBottomColor: COLORS.borderLight,
    },
    optionSelected: {
        backgroundColor: COLORS.accentGlow,
    },
    optionDisabled: {
        opacity: 0.5,
    },
    radioOuter: {
        width: 22,
        height: 22,
        borderRadius: 11,
        borderWidth: 2,
        borderColor: COLORS.textMuted,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: SPACING.md,
    },
    radioOuterSelected: {
        borderColor: COLORS.accent,
    },
    radioInner: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: COLORS.accent,
    },
    optionText: {
        fontSize: 15,
        color: COLORS.textPrimary,
    },
    optionTextSelected: {
        fontWeight: '500',
        color: COLORS.accentLight,
    },
    optionTextDisabled: {
        color: COLORS.textMuted,
    },
});
