import "dotenv/config";
import admin from "firebase-admin";
import type { Auth } from "firebase-admin/auth";

// Initialize Firebase Admin SDK
// Option 1 (production): GOOGLE_APPLICATION_CREDENTIALS env var → full service account
// Option 2 (development): FIREBASE_PROJECT_ID env var → sufficient for token verification

if (!admin.apps.length) {
  if (process.env["GOOGLE_APPLICATION_CREDENTIALS"]) {
    // Full service account credentials available
    admin.initializeApp({
      credential: admin.credential.applicationDefault(),
    });
  } else {
    // Minimal init with just project ID — enough for verifyIdToken()
    // Firebase fetches Google's public keys to verify token signatures
    const projectId = process.env["FIREBASE_PROJECT_ID"];
    if (!projectId) {
      throw new Error(
        "Firebase not configured. Set GOOGLE_APPLICATION_CREDENTIALS (production) " +
          "or FIREBASE_PROJECT_ID (development) in your .env file.",
      );
    }
    admin.initializeApp({ projectId });
  }
}

export const firebaseAdmin: typeof admin = admin;
export const firebaseAuth: Auth = admin.auth();
