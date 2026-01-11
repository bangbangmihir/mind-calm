import { SoundOption } from '../types';

/**
 * Bundled sound options for meditation sessions.
 * Files are in assets/audio/
 */
export const SOUND_OPTIONS: SoundOption[] = [
    {
        id: 'tibetan_bowl',
        name: 'Peace of Mind',
        file: 'tibetan_bowl.mp3',
    },
    {
        id: 'gentle_chime',
        name: 'Caterpillar to Butterfly',
        file: 'gentle_chime.mp3',
    },
    {
        id: 'soft_bell',
        name: 'Inner Stillness',
        file: 'soft_bell.mp3',
    },
];

/**
 * Get sound option by ID
 */
export function getSoundById(id: string): SoundOption | undefined {
    return SOUND_OPTIONS.find(s => s.id === id);
}

/**
 * Default sound ID
 */
export const DEFAULT_SOUND_ID = 'tibetan_bowl';
