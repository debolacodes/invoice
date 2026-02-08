# Task: Finalize Android Google Sign-In Configuration

The user is encountering an `invalid_request` error (Error 400) during Google Sign-In on Android, citing Google's OAuth 2.0 security policies. This typically indicates a mismatch in Redirect URIs, missing SHA fingerprints, or usage of disallowed browser environments (like untrusted webviews in some contexts).

We have already configured `app.json` with Intent Filters and `google-services.json`. Now we need to ensure the Auth implementation correctly uses these configurations.

## Todo List
- [ ] **Update AuthContext.js**: Explicitly configure the `redirectUri` in `useIdTokenAuthRequest` to ensure it matches the native app scheme (`com.jaji.pos` or `invoiceapp`) rather than a generic Expo proxy. <!-- id: 0 -->
- [ ] **Verify app.json Android Config**: Ensure the `package` name and `intentFilters` implementation align perfectly with `google-services.json`. <!-- id: 1 -->
- [ ] **Instructions for SHA-1**: Create a clear guide (or script) for the user to verify their Keystore SHA-1 matches what is in the Firebase console, as this is the #1 cause of this specific Android error. <!-- id: 2 -->
