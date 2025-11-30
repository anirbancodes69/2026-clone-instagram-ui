import { StyleSheet, Text, View, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, spacing } from '../theme';

export default function FeedHeader() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.content}>
        <Text style={styles.logo}>Instagram</Text>
        <View style={styles.actions}>
          <Pressable style={styles.iconButton} hitSlop={8}>
            <Text style={styles.icon}>♡</Text>
          </Pressable>
          <Pressable style={styles.iconButton} hitSlop={8}>
            <Text style={styles.icon}>✉</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  logo: {
    fontSize: 24,
    fontWeight: '600',
    fontStyle: 'italic',
    color: colors.textPrimary,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    marginLeft: spacing.xl,
  },
  icon: {
    fontSize: 24,
    color: colors.textPrimary,
  },
});

