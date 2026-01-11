/**
 * Brahma Kumaris inspired theme for Mind Traffic
 * Dark bronze gradients, glassmorphism, spiritual aesthetic
 */
export const COLORS = {
    // Primary backgrounds - warm dark gradient
    background: '#1a1410',
    backgroundLight: '#2a2018',
    backgroundCard: 'rgba(255, 255, 255, 0.08)',
    backgroundCardSolid: '#2d2420',

    // Gradient colors for hero sections
    gradientStart: '#1a1410',
    gradientMiddle: '#3d2d1f',
    gradientEnd: '#5d4037',
    goldGlow: 'rgba(180, 140, 80, 0.3)',

    // Text colors
    textPrimary: '#f5f0e8',
    textSecondary: '#c4b8a8',
    textMuted: '#8a7e70',

    // Brand accent - Brahma Kumaris warm gold/amber
    accent: '#d4a574',
    accentLight: '#e8c89e',
    accentGlow: 'rgba(212, 165, 116, 0.25)',

    // Brahma Kumaris red (sparingly used)
    brandRed: '#c41e3a',

    // Status colors
    success: '#7cb342',
    warning: '#ffb74d',
    error: '#e57373',

    // UI elements - glassmorphism
    border: 'rgba(255, 255, 255, 0.12)',
    borderLight: 'rgba(255, 255, 255, 0.08)',
    overlay: 'rgba(0, 0, 0, 0.6)',
    glass: 'rgba(255, 255, 255, 0.05)',

    // Session-specific
    sessionBackground: '#0f0c08',
    timerGlow: 'rgba(212, 165, 116, 0.2)',
    timerRing: 'rgba(212, 165, 116, 0.4)',

    // Light content areas
    contentLight: '#f5f5f0',
    contentCard: '#ffffff',
};

export const FONTS = {
    light: 'System',
    regular: 'System',
    medium: 'System',
    bold: 'System',
};

export const SPACING = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
};

export const BORDER_RADIUS = {
    sm: 12,
    md: 20,
    lg: 24,
    full: 9999,
};

/**
 * Glassmorphism shadow for cards
 */
export const SHADOWS = {
    card: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
        elevation: 8,
    },
    glow: {
        shadowColor: '#d4a574',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
};
