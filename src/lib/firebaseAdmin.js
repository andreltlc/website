import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

function getAdminApp() {
  if (getApps().length) return getApps()[0];

  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n');

  if (!projectId || !clientEmail || !privateKey) {
    console.error('firebaseAdmin: variável(is) FIREBASE_ADMIN_* ausente(s).', {
      hasProjectId: Boolean(projectId),
      hasClientEmail: Boolean(clientEmail),
      hasPrivateKey: Boolean(privateKey),
    });
    return null;
  }

  try {
    return initializeApp({
      credential: cert({ projectId, clientEmail, privateKey }),
    });
  } catch (error) {
    console.error('firebaseAdmin: falha ao inicializar o app (chave privada inválida?):', error.message);
    return null;
  }
}

export function getAdminAuth() {
  try {
    const app = getAdminApp();
    return app ? getAuth(app) : null;
  } catch (error) {
    console.error('firebaseAdmin: falha ao obter Auth:', error.message);
    return null;
  }
}

export function getAdminDb() {
  try {
    const app = getAdminApp();
    return app ? getFirestore(app) : null;
  } catch (error) {
    console.error('firebaseAdmin: falha ao obter Firestore:', error.message);
    return null;
  }
}
