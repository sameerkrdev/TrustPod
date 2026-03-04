import "express-serve-static-core";

declare module "express-serve-static-core" {
  interface Request {
    /** Firebase UID extracted from the verified ID token */
    firebaseUid?: string;
    /** Solana wallet address (from Firebase custom claims, if set) */
    wallet?: string;
  }
}

export {};
