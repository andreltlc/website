import { getAdminDb } from './firebaseAdmin';

const COLLECTION = 'tasks';
export const TASK_STATUSES = ['a-fazer', 'em-andamento', 'concluido'];

function serialize(doc) {
  const data = doc.data();
  return {
    id: doc.id,
    title: data.title || '',
    description: data.description || '',
    status: data.status || 'a-fazer',
    dueDate: data.dueDate || '',
    createdAt: data.createdAt?.toMillis ? data.createdAt.toMillis() : data.createdAt || null,
    updatedAt: data.updatedAt?.toMillis ? data.updatedAt.toMillis() : data.updatedAt || null,
  };
}

export async function listTasks() {
  const db = getAdminDb();
  if (!db) return [];
  try {
    const snap = await db.collection(COLLECTION).orderBy('createdAt', 'desc').get();
    return snap.docs.map(serialize);
  } catch (error) {
    console.error('Falha ao buscar tarefas:', error);
    return [];
  }
}

export async function createTask({ title, description, status, dueDate }) {
  const db = getAdminDb();
  if (!db) throw new Error('Firebase não está configurado neste ambiente.');
  const now = new Date();
  const ref = await db.collection(COLLECTION).add({
    title,
    description: description || '',
    status: status || 'a-fazer',
    dueDate: dueDate || '',
    createdAt: now,
    updatedAt: now,
  });
  return ref.id;
}

export async function updateTask(id, fields) {
  const db = getAdminDb();
  if (!db) throw new Error('Firebase não está configurado neste ambiente.');
  await db.collection(COLLECTION).doc(id).set({ ...fields, updatedAt: new Date() }, { merge: true });
}

export async function deleteTask(id) {
  const db = getAdminDb();
  if (!db) throw new Error('Firebase não está configurado neste ambiente.');
  await db.collection(COLLECTION).doc(id).delete();
}
