import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check';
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
      provider: new ReCaptchaV3Provider('unused-placeholder'),
      isTokenAutoRefreshEnabled: true,
    });
  } catch (e) {
    // already initialized
    return null;
  }
}
