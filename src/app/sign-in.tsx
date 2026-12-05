import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'expo-router';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';

import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { screenStyles } from '@/components/sharedStyles';
import { useAuth } from '@/context/AuthContext';
import { getAuthErrorMessage } from '@/lib/authErrors';
import { SignInForm, signInSchema } from '@/schemas/authSchemas';

export default function SignInScreen() {
  const { signIn } = useAuth();
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<SignInForm>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data: SignInForm) => {
    setAuthError(null);
    try {
      await signIn(data.email, data.password);
      // No navigation here: AuthGuard sees the new session and redirects to /home.
    } catch (error) {
      setAuthError(getAuthErrorMessage(error));
    }
  };

  return (
    <KeyboardAvoidingView style={screenStyles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={screenStyles.content} keyboardShouldPersistTaps="handled">
        <Text style={screenStyles.title}>Sign In</Text>
        <Text style={screenStyles.subtitle}>Welcome back. Sign in to continue.</Text>

        <View style={screenStyles.card}>
          {authError && (
            <View style={screenStyles.errorBox} accessibilityLiveRegion="polite">
              <Text style={screenStyles.errorBoxText}>{authError}</Text>
            </View>
          )}

          <FormField
            control={control}
            name="email"
            label="Email"
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />
          <FormField
            control={control}
            name="password"
            label="Password"
            placeholder="Your password"
            secureTextEntry
            autoCapitalize="none"
          />

          <PrimaryButton title="Sign In" onPress={handleSubmit(onSubmit)} loading={isSubmitting} />
        </View>

        <View style={screenStyles.footer}>
          <Text style={screenStyles.footerText}>Don&apos;t have an account?</Text>
          <Link href="/sign-up" replace style={screenStyles.link}>
            Sign Up
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
