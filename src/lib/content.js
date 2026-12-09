import { getAdminDb } from './firebaseAdmin';
import { defaultContent } from './defaultContent';

const CONTENT_DOC_PATH = ['siteContent', 'main'];

export async function getSiteContent() {
  try {
    const db = getAdminDb();
    if (!db) return defaultContent;

    const snap = await db.collection(CONTENT_DOC_PATH[0]).doc(CONTENT_DOC_PATH[1]).get();
    if (!snap.exists) return defaultContent;

    return { ...defaultContent, ...snap.data() };
  } catch (error) {
    console.error('Falha ao buscar conteúdo do Firestore, usando conteúdo padrão:', error);
    return defaultContent;
  }
}

export async function saveSiteContent(content) {
  const db = getAdminDb();
  if (!db) {
    throw new Error('Firebase não está configurado neste ambiente.');
  }
  await db.collection(CONTENT_DOC_PATH[0]).doc(CONTENT_DOC_PATH[1]).set(content, { merge: true });
}
