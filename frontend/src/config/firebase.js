// ============================================================
// TESTING MOCK — Firebase is stubbed out for local testing.
// Replace this file with the real firebase.js once you have
// your Firebase project credentials.
// ============================================================

// Fake auth object — won't crash the app on load
export const auth = {
  currentUser: null,
  onAuthStateChanged: () => () => {},
};

export const googleProvider = {};

export const signInWithGoogle = async () => {
  // Show a friendly alert instead of crashing
  alert('🔧 Testing Mode: Google Sign-In is not configured yet.\n\nUse email/password login to test, or add your Firebase credentials later.');
  throw new Error('Firebase not configured — testing mode');
};

export const signOutFirebase = async () => {
  // No-op in testing mode
  return Promise.resolve();
};
