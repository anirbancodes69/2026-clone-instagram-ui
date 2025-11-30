import { StyleSheet, View, ActivityIndicator, Text } from 'react-native';

import { colors, typography } from '../theme';

export default function LoadingScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Instagram</Text>
      <ActivityIndicator
        size="large"
        color={colors.textSecondary}
        style={styles.spinner}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    fontSize: 42,
    fontWeight: '500',
    fontStyle: 'italic',
    color: colors.textPrimary,
    marginBottom: 24,
  },
  spinner: {
    marginTop: 20,
  },
});

