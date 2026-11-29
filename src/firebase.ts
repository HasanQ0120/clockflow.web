import { initializeApp, getApps } from 'firebase/app';

const firebaseConfig = {
  apiKey: 'AIzaSyCl6QeSIjI_wx3NDlSeo8PNinNF8gD9lQI',
  authDomain: 'cloakflow-v2.firebaseapp.com',
  projectId: 'cloakflow-v2',
  storageBucket: 'cloakflow-v2.firebasestorage.app',
  messagingSenderId: '1048962349635',
  appId: '1:1048962349635:web:5ec22658bdcda7e27c32f6',
};
export const isFirebaseConfigured = () => !!firebaseConfig.apiKey;
export const CLOUD_MODEL = import.meta.env.VITE_GEMINI_MODEL || 'gemini-3.6-flash';

export const getFirebaseApp = () => getApps()[0] ?? initializeApp(firebaseConfig);
