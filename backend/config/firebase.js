const admin = require('firebase-admin');

let firebaseInitialized = false;

const initFirebase = () => {
  if (firebaseInitialized) return admin;

  try {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId:   process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey:  process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      }),
    });
    firebaseInitialized = true;
    console.log('✅ Firebase Admin initialized');
  } catch (err) {
    console.warn('⚠️  Firebase not configured:', err.message);
  }

  return admin;
};

// Verify a Firebase ID token (Google login)
const verifyFirebaseToken = async (idToken) => {
  const fb = initFirebase();
  if (!firebaseInitialized) return null;
  try {
    const decoded = await fb.auth().verifyIdToken(idToken);
    return decoded;
  } catch (err) {
    console.error('Firebase token verification failed:', err.message);
    return null;
  }
};

module.exports = { initFirebase, verifyFirebaseToken };
