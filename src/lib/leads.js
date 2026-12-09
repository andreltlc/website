import { getAdminDb } from './firebaseAdmin';

const COLLECTION = 'leads';
export const LEAD_STATUSES = ['novo', 'em-contato', 'fechado', 'perdido'];

function serialize(doc) {
  const data = doc.data();
  return {
    id: doc.id,
    name: data.name || '',
    contact: data.contact || '',
    source: data.source || '',
    status: data.status || 'novo',
    notes: data.notes || '',
    createdAt: data.createdAt?.toMillis ? data.createdAt.toMillis() : data.createdAt || null,
    updatedAt: data.updatedAt?.toMillis ? data.updatedAt.toMillis() : data.updatedAt || null,
  };
}

export async function listLeads() {
  const db = getAdminDb();
  if (!db) return [];
  try {
    const snap = await db.collection(COLLECTION).orderBy('createdAt', 'desc').get();
    return snap.docs.map(serialize);
  } catch (error) {
    console.error('Falha ao buscar leads:', error);
    return [];
  }
}

export async function createLead({ name, contact, source, status, notes }) {
  const db = getAdminDb();
  if (!db) throw new Error('Firebase não está configurado neste ambiente.');
  const now = new Date();
  const ref = await db.collection(COLLECTION).add({
    name,
    contact,
    source: source || '',
    status: status || 'novo',
    notes: notes || '',
    createdAt: now,
    updatedAt: now,
  });
  return ref.id;
}

export async function updateLead(id, fields) {
  const db = getAdminDb();
  if (!db) throw new Error('Firebase não está configurado neste ambiente.');
  await db.collection(COLLECTION).doc(id).set({ ...fields, updatedAt: new Date() }, { merge: true });
}

export async function deleteLead(id) {
  const db = getAdminDb();
  if (!db) throw new Error('Firebase não está configurado neste ambiente.');
  await db.collection(COLLECTION).doc(id).delete();
}
