import React, { useEffect, useState, useCallback } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet } from 'react-native';
import { NotificationService } from '../services';
import { COLORS } from '../constants/theme';

/**
 * Root layout component - initializes notifications and sets up navigation
 */
export default function RootLayout() {
    const [notificationsScheduled, setNotificationsScheduled] = useState(false);

    useEffect(() => {
        // Initialize notifications on app start
        const initNotifications = async () => {
            try {
                await NotificationService.scheduleAllNotifications();
                setNotificationsScheduled(true);
            } catch (error) {
                console.error('Failed to schedule notifications:', error);
            }
        };

        initNotifications();
    }, []);

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <Stack
                screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor: COLORS.background },
                    animation: 'fade',
                }}
            >
                <Stack.Screen name="index" />
                <Stack.Screen
                    name="settings"
                    options={{
                        headerShown: true,
                        headerTitle: 'Settings',
                        headerStyle: {
                            backgroundColor: COLORS.background,
                        },
                        headerTintColor: COLORS.textPrimary,
                        headerTitleStyle: {
                            fontWeight: '500',
                        },
                        presentation: 'modal',
                    }}
                />
            </Stack>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
});
