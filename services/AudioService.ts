import { Audio } from 'expo-av';
import { SoundId } from '../types';
import { SESSION_DURATION_MS } from '../constants/schedule';

// Audio source mapping - using require for bundled assets
const AUDIO_SOURCES: Record<SoundId, any> = {
    tibetan_bowl: require('../assets/audio/tibetan_bowl.mp3'),
    gentle_chime: require('../assets/audio/gentle_chime.mp3'),
    soft_bell: require('../assets/audio/soft_bell.mp3'),
};

let currentSound: Audio.Sound | null = null;
let stopTimeout: ReturnType<typeof setTimeout> | null = null;

/**
 * Audio service for meditation session playback
 */
export const AudioService = {
    /**
     * Initialize audio mode for playback
     * Must be called before playing sounds
     */
    async initialize(): Promise<void> {
        try {
            await Audio.setAudioModeAsync({
                playsInSilentModeIOS: false, // Respect silent mode
                staysActiveInBackground: false, // No background audio
                shouldDuckAndroid: true,
            });
        } catch (error) {
            console.error('Error initializing audio:', error);
        }
    },

    /**
     * Play the selected meditation sound
     * Audio will automatically stop after 60 seconds
     * 
     * @param soundId - ID of the sound to play
     * @param onComplete - Optional callback when audio stops
     */
    async playSound(soundId: SoundId, onComplete?: () => void): Promise<void> {
        try {
            // Stop any existing playback
            await this.stopSound();

            const source = AUDIO_SOURCES[soundId];
            if (!source) {
                console.error('Unknown sound ID:', soundId);
                return;
            }

            // Create and load the sound
            const { sound } = await Audio.Sound.createAsync(
                source,
                {
                    shouldPlay: true,
                    isLooping: true, // Loop the sound for the full 60 seconds
                    volume: 1.0, // Respect system volume
                }
            );

            currentSound = sound;

            // Set up 60-second timeout to stop audio
            stopTimeout = setTimeout(async () => {
                await this.stopSound();
                onComplete?.();
            }, SESSION_DURATION_MS);

            // Handle playback status updates
            sound.setOnPlaybackStatusUpdate((status) => {
                if (status.isLoaded && status.didJustFinish && !status.isLooping) {
                    this.stopSound();
                    onComplete?.();
                }
            });
        } catch (error) {
            console.error('Error playing sound:', error);
            throw error;
        }
    },

    /**
     * Stop the currently playing sound
     */
    async stopSound(): Promise<void> {
        try {
            // Clear the timeout
            if (stopTimeout) {
                clearTimeout(stopTimeout);
                stopTimeout = null;
            }

            // Stop and unload the sound
            if (currentSound) {
                await currentSound.stopAsync();
                await currentSound.unloadAsync();
                currentSound = null;
            }
        } catch (error) {
            console.error('Error stopping sound:', error);
        }
    },

    /**
     * Check if audio is currently playing
     */
    isPlaying(): boolean {
        return currentSound !== null;
    },

    /**
     * Get the session duration in milliseconds
     */
    getSessionDuration(): number {
        return SESSION_DURATION_MS;
    },
};
