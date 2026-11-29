import { initializeAppCheck, CustomProvider } from 'firebase/app-check';
import { getFirebaseApp } from '../firebase';

const firebaseApp = getFirebaseApp();

export function initAppCheck() {
  const debugToken = import.meta.env.VITE_FIREBASE_APPCHECK_DEBUG_TOKEN;
  if (import.meta.env.DEV && debugToken) {
    // @ts-ignore
    self.FIREBASE_APPCHECK_DEBUG_TOKEN = debugToken;
  }
  if (!import.meta.env.DEV) return null;
  try {
    return initializeAppCheck(firebaseApp, {
      // No site key: with the debug global set, the SDK exchanges the debug token and never calls this provider.
      provider: new CustomProvider({
        getToken: () => Promise.reject(new Error('Set VITE_FIREBASE_APPCHECK_DEBUG_TOKEN in .env')),
      }),
      isTokenAutoRefreshEnabled: true,
    });
  } catch (e) {
    // already initialized
    return null;
  }
}
