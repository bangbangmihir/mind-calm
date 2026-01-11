import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Modal,
    ScrollView,
} from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';

interface TimePickerModalProps {
    visible: boolean;
    onClose: () => void;
    onSelect: (hour: number, minute: number) => void;
}

/**
 * Modal for selecting a custom meditation time
 */
export function TimePickerModal({ visible, onClose, onSelect }: TimePickerModalProps) {
    const [selectedHour, setSelectedHour] = useState(8);
    const [selectedMinute, setSelectedMinute] = useState(0);

    const hours = Array.from({ length: 24 }, (_, i) => i);
    const minutes = Array.from({ length: 60 }, (_, i) => i);

    const handleConfirm = () => {
        onSelect(selectedHour, selectedMinute);
        onClose();
    };

    const formatHour = (hour: number): string => {
        const period = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
        return `${displayHour} ${period}`;
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <View style={styles.container}>
                    <Text style={styles.title}>Add Custom Time</Text>
                    <Text style={styles.subtitle}>Select hour and minute</Text>

                    <View style={styles.pickersRow}>
                        {/* Hour picker */}
                        <View style={styles.pickerColumn}>
                            <Text style={styles.pickerLabel}>Hour</Text>
                            <ScrollView
                                style={styles.scrollPicker}
                                showsVerticalScrollIndicator={false}
                            >
                                {hours.map((hour) => (
                                    <TouchableOpacity
                                        key={hour}
                                        style={[
                                            styles.pickerItem,
                                            selectedHour === hour && styles.pickerItemSelected,
                                        ]}
                                        onPress={() => setSelectedHour(hour)}
                                    >
                                        <Text
                                            style={[
                                                styles.pickerItemText,
                                                selectedHour === hour && styles.pickerItemTextSelected,
                                            ]}
                                        >
                                            {formatHour(hour)}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>

                        {/* Minute picker */}
                        <View style={styles.pickerColumn}>
                            <Text style={styles.pickerLabel}>Minute</Text>
                            <ScrollView
                                style={styles.scrollPicker}
                                showsVerticalScrollIndicator={false}
                            >
                                {minutes.map((minute) => (
                                    <TouchableOpacity
                                        key={minute}
                                        style={[
                                            styles.pickerItem,
                                            selectedMinute === minute && styles.pickerItemSelected,
                                        ]}
                                        onPress={() => setSelectedMinute(minute)}
                                    >
                                        <Text
                                            style={[
                                                styles.pickerItemText,
                                                selectedMinute === minute && styles.pickerItemTextSelected,
                                            ]}
                                        >
                                            :{minute.toString().padStart(2, '0')}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>
                    </View>

                    {/* Preview */}
                    <View style={styles.preview}>
                        <Text style={styles.previewLabel}>Selected time:</Text>
                        <Text style={styles.previewTime}>
                            {formatHour(selectedHour).replace(' ', ':')}
                            {selectedMinute.toString().padStart(2, '0')}
                        </Text>
                    </View>

                    {/* Actions */}
                    <View style={styles.actions}>
                        <TouchableOpacity
                            style={styles.cancelButton}
                            onPress={onClose}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.cancelText}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.confirmButton}
                            onPress={handleConfirm}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.confirmText}>Add Time</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: COLORS.overlay,
        justifyContent: 'center',
        alignItems: 'center',
        padding: SPACING.lg,
    },
    container: {
        backgroundColor: COLORS.backgroundCardSolid,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.xl,
        width: '100%',
        maxWidth: 340,
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.card,
    },
    title: {
        fontSize: 20,
        fontWeight: '500',
        color: COLORS.textPrimary,
        textAlign: 'center',
        marginBottom: SPACING.xs,
    },
    subtitle: {
        fontSize: 14,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginBottom: SPACING.lg,
    },
    pickersRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: SPACING.lg,
    },
    pickerColumn: {
        flex: 1,
        alignItems: 'center',
    },
    pickerLabel: {
        fontSize: 12,
        color: COLORS.textMuted,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: SPACING.sm,
    },
    scrollPicker: {
        maxHeight: 180,
        width: '100%',
    },
    pickerItem: {
        paddingVertical: SPACING.sm,
        paddingHorizontal: SPACING.md,
        marginVertical: 2,
        borderRadius: BORDER_RADIUS.sm,
        alignItems: 'center',
    },
    pickerItemSelected: {
        backgroundColor: COLORS.accentGlow,
        borderWidth: 1,
        borderColor: COLORS.accent,
    },
    pickerItemText: {
        fontSize: 16,
        color: COLORS.textSecondary,
    },
    pickerItemTextSelected: {
        color: COLORS.accentLight,
        fontWeight: '500',
    },
    preview: {
        backgroundColor: COLORS.glass,
        padding: SPACING.md,
        borderRadius: BORDER_RADIUS.md,
        marginBottom: SPACING.lg,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.borderLight,
    },
    previewLabel: {
        fontSize: 12,
        color: COLORS.textMuted,
        marginBottom: SPACING.xs,
    },
    previewTime: {
        fontSize: 24,
        fontWeight: '300',
        color: COLORS.accent,
        letterSpacing: 2,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: SPACING.md,
    },
    cancelButton: {
        flex: 1,
        paddingVertical: SPACING.md,
        borderRadius: BORDER_RADIUS.md,
        borderWidth: 1,
        borderColor: COLORS.border,
        alignItems: 'center',
    },
    cancelText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
    confirmButton: {
        flex: 1,
        paddingVertical: SPACING.md,
        borderRadius: BORDER_RADIUS.md,
        backgroundColor: COLORS.accent,
        alignItems: 'center',
    },
    confirmText: {
        fontSize: 14,
        color: COLORS.gradientStart,
        fontWeight: '600',
    },
});
