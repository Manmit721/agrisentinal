import { initializeApp, getApp, getApps, FirebaseApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";
import { getFirestore, Firestore } from "firebase/firestore";

// User's custom Firebase configuration
export const USER_CONFIG = {
  apiKey: "AIzaSyDnXS1W9GQBMuR5NMRVuZH9GX2lWUQASJw",
  authDomain: "agri-sentinal.firebaseapp.com",
  projectId: "agri-sentinal",
  storageBucket: "agri-sentinal.firebasestorage.app",
  messagingSenderId: "164179122114",
  appId: "1:164179122114:web:6304e7be1eb581287ce85b"
};

// Pre-provisioned Sandbox Firebase configuration
export const SANDBOX_CONFIG = {
  apiKey: "AIzaSyDikjxQ0CG39syL_C2vuhYYitq6WUxtrJM",
  authDomain: "pacific-garage-d8kj5.firebaseapp.com",
  projectId: "pacific-garage-d8kj5",
  storageBucket: "pacific-garage-d8kj5.firebasestorage.app",
  messagingSenderId: "274628220464",
  appId: "1:274628220464:web:4dc3ed22b106cf0788fff5"
};

// Detect active configuration (default to custom)
const storedConfigType = localStorage.getItem("agrisentinel_firebase_type") || "custom";
export const activeConfigType = storedConfigType as "custom" | "sandbox";
export const activeConfig = activeConfigType === "sandbox" ? SANDBOX_CONFIG : USER_CONFIG;

let app: FirebaseApp;
if (getApps().length > 0) {
  try {
    app = getApp();
  } catch {
    app = initializeApp(activeConfig);
  }
} else {
  app = initializeApp(activeConfig);
}

export const auth: Auth = getAuth(app);
export const db: Firestore = getFirestore(app);

export function switchFirebaseConfig(type: "custom" | "sandbox") {
  localStorage.setItem("agrisentinel_firebase_type", type);
  window.location.reload();
}

// Firestore error logging as mandated by security and debugging guidelines
export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}
