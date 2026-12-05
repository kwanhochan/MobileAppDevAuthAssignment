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
import { SignUpForm, signUpSchema } from '@/schemas/authSchemas';

export default function SignUpScreen() {
  const { signUp } = useAuth();
  const [authError, setAuthError] = useState<string | null>(null);
  const [confirmEmailSent, setConfirmEmailSent] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<SignUpForm>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = async (data: SignUpForm) => {
    setAuthError(null);
    setConfirmEmailSent(false);
    try {
      const signedIn = await signUp(data.email, data.password);
      if (!signedIn) {
        // "Confirm email" is turned on in Supabase, so there is no session until the link is clicked.
        setConfirmEmailSent(true);
        reset();
      }
      // If signed in, AuthGuard sees the new session and redirects to /home.
    } catch (error) {
      setAuthError(getAuthErrorMessage(error));
    }
  };

  return (
    <KeyboardAvoidingView style={screenStyles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={screenStyles.content} keyboardShouldPersistTaps="handled">
        <Text style={screenStyles.title}>Sign Up</Text>
        <Text style={screenStyles.subtitle}>Create an account to get started.</Text>

        <View style={screenStyles.card}>
          {authError && (
            <View style={screenStyles.errorBox} accessibilityLiveRegion="polite">
              <Text style={screenStyles.errorBoxText}>{authError}</Text>
            </View>
          )}
          {confirmEmailSent && (
            <View style={screenStyles.infoBox} accessibilityLiveRegion="polite">
              <Text style={screenStyles.infoBoxText}>
                Account created. Check your email for a confirmation link, then sign in.
              </Text>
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
            placeholder="At least 6 characters"
            secureTextEntry
            autoCapitalize="none"
          />
          <FormField
            control={control}
            name="confirmPassword"
            label="Confirm Password"
            placeholder="Re-enter your password"
            secureTextEntry
            autoCapitalize="none"
          />

          <PrimaryButton title="Sign Up" onPress={handleSubmit(onSubmit)} loading={isSubmitting} />
        </View>

        <View style={screenStyles.footer}>
          <Text style={screenStyles.footerText}>Already have an account?</Text>
          <Link href="/sign-in" replace style={screenStyles.link}>
            Sign In
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
