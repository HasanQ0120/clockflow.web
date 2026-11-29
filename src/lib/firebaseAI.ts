/**
 * Firebase AI Logic with the Gemini Developer API backend (not Vertex AI).
 * No Gemini key lives in the app: Firebase holds it and proxies the request.
 */
import { getAI, getGenerativeModel, GoogleAIBackend } from 'firebase/ai';
import { CLOUD_MODEL, getFirebaseApp } from '../firebase';

export { getAI, getGenerativeModel, GoogleAIBackend };

export function getCloudModel(systemInstruction: string) {
  const ai = getAI(getFirebaseApp(), { backend: new GoogleAIBackend() });
  return getGenerativeModel(ai, { model: CLOUD_MODEL, systemInstruction });
}
