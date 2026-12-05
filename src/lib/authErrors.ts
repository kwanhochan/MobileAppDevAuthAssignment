import { isAuthApiError, isAuthRetryableFetchError, isAuthWeakPasswordError } from '@supabase/supabase-js';

/** Turns any error from Supabase Auth into a short message a user can understand. */
export function getAuthErrorMessage(error: unknown): string {
  if (isAuthRetryableFetchError(error) || (error instanceof TypeError && /fetch|network/i.test(error.message))) {
    return 'Network error. Check your internet connection and try again.';
  }

  if (isAuthWeakPasswordError(error)) {
    return `Password is too weak. ${error.message}`;
  }

  if (isAuthApiError(error)) {
    switch (error.code) {
      case 'invalid_credentials':
        return 'Incorrect email or password.';
      case 'user_already_exists':
      case 'email_exists':
        return 'An account with this email already exists. Try signing in instead.';
      case 'email_not_confirmed':
        return 'Please confirm your email address before signing in.';
      case 'over_request_rate_limit':
      case 'over_email_send_rate_limit':
        return 'Too many attempts. Please wait a moment and try again.';
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }
  return 'Something went wrong. Please try again.';
}
