import { StyleSheet } from 'react-native';
import { colors } from './colors';

/**
 * Typography styles
 */
export const typography = StyleSheet.create({
  // Usernames, bold labels
  labelBold: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  
  // Regular body text
  body: {
    fontSize: 14,
    fontWeight: '400',
    color: colors.textPrimary,
    lineHeight: 18,
  },
  
  // Secondary text (likes count, etc.)
  bodySecondary: {
    fontSize: 14,
    fontWeight: '400',
    color: colors.textSecondary,
  },
  
  // Small muted text (timestamps)
  caption: {
    fontSize: 11,
    fontWeight: '400',
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.2,
  },
  
  // Link-style text
  link: {
    fontSize: 14,
    fontWeight: '400',
    color: colors.textSecondary,
  },
});

