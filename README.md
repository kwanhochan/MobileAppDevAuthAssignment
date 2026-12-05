# Supabase Auth App

An Expo (React Native) app with sign-up, sign-in and sign-out using Supabase Auth.
Forms are validated on the device with React Hook Form and Zod, and the Home screen
can only be reached while signed in.

## Features

- **Sign Up** and **Sign In** screens built with React Hook Form and Zod schemas
- A loading spinner on the button while a request is in progress
- Clear error messages for wrong email or password, weak passwords, existing accounts,
  rate limits and network errors
- **Protected routes:** signed-out users are always sent to Sign In and cannot open Home
- **Session restore:** on launch the saved session is checked and a splash screen shows
  until the app knows where to go
- **Home** shows the signed-in user's email and a **Sign Out** button

## Running the app

Requirements: Node.js 20 or later, and the Expo Go app on a phone (or an Android emulator / iOS simulator).

1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/kwanhochan/MobileAppDevAuthAssignment.git
   cd MobileAppDevAuthAssignment
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in the two values from your Supabase project
   (see the setup notes below):
   ```
   EXPO_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```
   `.env` is listed in `.gitignore`, so the URL and key are never committed.
3. Start the app:
   ```bash
   npx expo start
   ```
   Scan the QR code with Expo Go, or press `a` for Android / `i` for iOS.
   If you change `.env`, stop Expo and run `npx expo start -c` so the new values are picked up.
4. Optional checks:
   ```bash
   npx tsc --noEmit   # type check
   npx expo lint      # lint
   ```

## Supabase project setup notes

1. Create a free project at [supabase.com](https://supabase.com).
2. Go to **Connect** (or **Project Settings > API**) and copy:
   - **Project URL** into `EXPO_PUBLIC_SUPABASE_URL`
   - **anon public** key into `EXPO_PUBLIC_SUPABASE_ANON_KEY`
3. Email/password sign-in is on by default under **Authentication > Sign In / Providers > Email**.
4. **Confirm email:** off, so a new account is signed in straight after Sign Up.
   If it is turned on, the Sign Up screen tells the user to check their email instead.
5. Only the anon key is used in the app. Never put the `service_role` key in `.env` or the code.

The Supabase client (`src/lib/supabase.ts`) stores the session in AsyncStorage, so a
signed-in user stays signed in after closing and reopening the app.

## Test accounts

No shared test account is committed. Because **Confirm email** is off, any marker can
create an account from the **Sign Up** screen (any valid email, password of at least
6 characters) and is signed in straight away.

## Project structure

```
src/
  app/
    _layout.tsx          AuthProvider + AuthGuard (redirects and launch splash)
    index.tsx            Launch spinner shown before AuthGuard redirects
    sign-in.tsx          Sign In screen
    sign-up.tsx          Sign Up screen
    (protected)/home.tsx Home screen (email + Sign Out), signed-in users only
  components/
    FormField.tsx        Text input connected to React Hook Form, shows its Zod error
    PrimaryButton.tsx    Button with a loading spinner
    sharedStyles.ts      Colours and shared screen layout
  context/
    AuthContext.tsx      Session state, signIn / signUp / signOut, useAuth()
  lib/
    supabase.ts          Supabase client, reads the URL and key from .env
    authErrors.ts        Turns Supabase errors into user-friendly messages
  schemas/
    authSchemas.ts       Zod schemas for the Sign In and Sign Up forms
```

## Attribution

| Member | Contributions |
| ------ | ------------- |
| **Kwan Ho Chan** (Person 1) | **Repository and project setup:** created the GitHub repository and the Expo Router project (`package.json`, `app.json`, `tsconfig.json` with the `@/` path alias). **Supabase:** created the Supabase project and auth settings, wrote the Supabase client `src/lib/supabase.ts` (session saved in AsyncStorage, URL and key read from environment variables). **Auth state:** `src/context/AuthContext.tsx` with `session`, `user`, `isLoading`, `signIn`, `signUp`, `signOut` and the `useAuth()` hook. **Security and docs:** `.env.example`, `.gitignore` excluding `.env`, the Supabase setup notes in this README. |
| **Ragy Meseha** (Person 2) | **Protected routes and session handling:** `src/app/_layout.tsx` (AuthProvider, AuthGuard redirects for signed-in and signed-out users, splash while the session is restored) and `src/app/index.tsx` (launch spinner). **Screens:** `src/app/(protected)/home.tsx` (user's email, Sign Out with loading state and error message). **Shared components:** `src/components/FormField.tsx`, `src/components/PrimaryButton.tsx`, `src/components/sharedStyles.ts`, used by every screen. **Debugging and testing:** found and fixed the three Part 2 mismatches (Home importing a hook AuthContext does not export, AuthGuard not redirecting signed-out users, Sign Out button spinning before it was tapped), checked the merged app with `npx tsc --noEmit`. **Repository and docs:** worked on the `protected-routes` branch and merged it through pull request #1; wrote the run steps, project structure and attribution sections of this README. |
| **Zain Ahmed** (Person 3) | **Screens:** `src/app/sign-in.tsx` and `src/app/sign-up.tsx` (React Hook Form with `zodResolver`, loading state, error box, "check your email" message when confirmation is on, links between the two screens). **Validation:** `src/schemas/authSchemas.ts` (email format, required password, 6-character minimum, confirm-password match). **Error handling:** `src/lib/authErrors.ts` (friendly messages for invalid credentials, weak password, existing account, unconfirmed email, rate limits and network errors). **Debugging and testing:** found and fixed the three Part 3 mismatches (wrong schema import path, confirm-password error on the wrong field, wrong Supabase error code for invalid credentials). |
