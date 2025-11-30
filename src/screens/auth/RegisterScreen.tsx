import { useState, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAuth } from '../../context/AuthContext';
import { colors, spacing } from '../../theme';
import type { RegisterScreenProps } from '@app-types/navigation';

export default function RegisterScreen({ navigation }: RegisterScreenProps) {
  const insets = useSafeAreaInsets();
  const { signUp, isLoading } = useAuth();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Validation
  const validation = useMemo(() => {
    const errors: string[] = [];

    const hasUsername = username.trim().length > 0;
    const hasEmail = email.trim().length > 0;
    const hasPassword = password.length > 0;
    const hasConfirmPassword = confirmPassword.length > 0;
    const passwordsMatch = password === confirmPassword;
    const passwordLongEnough = password.length >= 8;

    if (!hasUsername) errors.push('Username is required');
    if (!hasEmail) errors.push('Email is required');
    if (!hasPassword) errors.push('Password is required');
    if (hasPassword && !passwordLongEnough) errors.push('Password must be at least 8 characters');
    if (!hasConfirmPassword) errors.push('Please confirm your password');
    if (hasPassword && hasConfirmPassword && !passwordsMatch) errors.push('Passwords do not match');

    const isValid = hasUsername && hasEmail && hasPassword && hasConfirmPassword && passwordsMatch && passwordLongEnough;

    return { isValid, errors, passwordsMatch };
  }, [username, email, password, confirmPassword]);

  const isButtonDisabled = !validation.isValid || isLoading;

  const handleRegister = async () => {
    if (!validation.isValid) {
      Alert.alert('Validation Error', validation.errors[0]);
      return;
    }

    try {
      await signUp({
        username: username.trim(),
        email: email.trim(),
        password,
      });
    } catch (error) {
      Alert.alert('Registration Failed', 'Could not create account. Please try again.');
    }
  };

  const handleNavigateToLogin = () => {
    navigation.navigate('Login');
  };

  // Show password mismatch indicator
  const showPasswordMismatch = confirmPassword.length > 0 && !validation.passwordsMatch;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>Instagram</Text>
          <Text style={styles.subtitle}>
            Sign up to see photos and videos{'\n'}from your friends.
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Username"
            placeholderTextColor={colors.placeholder}
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="username"
            editable={!isLoading}
            returnKeyType="next"
          />

          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor={colors.placeholder}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            editable={!isLoading}
            returnKeyType="next"
          />

          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor={colors.placeholder}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            autoComplete="new-password"
            editable={!isLoading}
            returnKeyType="next"
          />

          <View>
            <TextInput
              style={[
                styles.input,
                showPasswordMismatch && styles.inputError,
              ]}
              placeholder="Confirm Password"
              placeholderTextColor={colors.placeholder}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              autoCapitalize="none"
              autoComplete="new-password"
              editable={!isLoading}
              returnKeyType="done"
              onSubmitEditing={handleRegister}
            />
            {showPasswordMismatch && (
              <Text style={styles.errorText}>Passwords do not match</Text>
            )}
          </View>

          <Pressable
            style={[styles.button, isButtonDisabled && styles.buttonDisabled]}
            onPress={handleRegister}
            disabled={isButtonDisabled}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={styles.buttonText}>Sign Up</Text>
            )}
          </Pressable>
        </View>

        {/* Terms */}
        <Text style={styles.terms}>
          By signing up, you agree to our{' '}
          <Text style={styles.termsLink}>Terms</Text>,{' '}
          <Text style={styles.termsLink}>Privacy Policy</Text> and{' '}
          <Text style={styles.termsLink}>Cookies Policy</Text>.
        </Text>

        {/* Divider */}
        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Login Link */}
        <Pressable
          style={styles.loginButton}
          onPress={handleNavigateToLogin}
          disabled={isLoading}
        >
          <Text style={styles.loginText}>
            Already have an account?{' '}
            <Text style={styles.loginLink}>Log in</Text>
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logo: {
    fontSize: 48,
    fontWeight: '500',
    fontStyle: 'italic',
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  form: {
    marginBottom: spacing.xl,
  },
  input: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  inputError: {
    borderColor: colors.like,
  },
  errorText: {
    color: colors.like,
    fontSize: 12,
    marginTop: -8,
    marginBottom: spacing.md,
    marginLeft: spacing.xs,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.sm,
    minHeight: 50,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  terms: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
  termsLink: {
    color: colors.primary,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.xxl,
  },
  dividerLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
  },
  dividerText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '600',
    marginHorizontal: spacing.lg,
  },
  loginButton: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  loginText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  loginLink: {
    color: colors.primary,
    fontWeight: '600',
  },
});
