import { getAdminDb } from './firebaseAdmin';

const COLLECTION = 'posts';

function serialize(doc) {
  const data = doc.data();
  return {
    id: doc.id,
    title: data.title || '',
    excerpt: data.excerpt || '',
    body: data.body || '',
    published: Boolean(data.published),
    createdAt: data.createdAt?.toMillis ? data.createdAt.toMillis() : data.createdAt || null,
    updatedAt: data.updatedAt?.toMillis ? data.updatedAt.toMillis() : data.updatedAt || null,
  };
}

export async function listPublishedPosts(limit = 20) {
  const db = getAdminDb();
  if (!db) return [];
  try {
    const snap = await db
      .collection(COLLECTION)
      .where('published', '==', true)
      .orderBy('createdAt', 'desc')
      .limit(limit)
      .get();
    return snap.docs.map(serialize);
  } catch (error) {
    console.error('Falha ao buscar posts publicados (pode faltar criar o índice composto no Firestore):', error);
    return [];
  }
}

export async function listAllPosts() {
  const db = getAdminDb();
  if (!db) return [];
  const snap = await db.collection(COLLECTION).orderBy('createdAt', 'desc').get();
  return snap.docs.map(serialize);
}

export async function getPost(id) {
  const db = getAdminDb();
  if (!db) return null;
  const doc = await db.collection(COLLECTION).doc(id).get();
  if (!doc.exists) return null;
  return serialize(doc);
}

export async function createPost({ title, excerpt, body, published }) {
  const db = getAdminDb();
  if (!db) throw new Error('Firebase não está configurado neste ambiente.');
  const now = new Date();
  const ref = await db.collection(COLLECTION).add({
    title,
    excerpt,
    body,
    published: Boolean(published),
    createdAt: now,
    updatedAt: now,
  });
  return ref.id;
}

export async function updatePost(id, { title, excerpt, body, published }) {
  const db = getAdminDb();
  if (!db) throw new Error('Firebase não está configurado neste ambiente.');
  await db.collection(COLLECTION).doc(id).set(
    { title, excerpt, body, published: Boolean(published), updatedAt: new Date() },
    { merge: true }
  );
}

export async function deletePost(id) {
  const db = getAdminDb();
  if (!db) throw new Error('Firebase não está configurado neste ambiente.');
  await db.collection(COLLECTION).doc(id).delete();
}
