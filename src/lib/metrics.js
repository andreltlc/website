import { getAdminDb } from './firebaseAdmin';
import { FieldValue } from 'firebase-admin/firestore';

const DOC_PATH = ['metrics', 'pageviews'];

function todayKey() {
  return new Date().toISOString().slice(0, 10); // YYYY-MM-DD
}

export async function registerPageView() {
  const db = getAdminDb();
  if (!db) return;
  const key = todayKey();
  await db
    .collection(DOC_PATH[0])
    .doc(DOC_PATH[1])
    .set(
      {
        total: FieldValue.increment(1),
        byDate: { [key]: FieldValue.increment(1) },
      },
      { merge: true }
    );
}

export async function getMetricsSummary() {
  const db = getAdminDb();
  if (!db) return { total: 0, today: 0, last7Days: [] };

  try {
    const doc = await db.collection(DOC_PATH[0]).doc(DOC_PATH[1]).get();
    const data = doc.exists ? doc.data() : {};
    const byDate = data.byDate || {};
    const total = data.total || 0;
    const today = byDate[todayKey()] || 0;

    const last7Days = [];
    for (let i = 6; i >= 0; i -= 1) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const key = date.toISOString().slice(0, 10);
      last7Days.push({ date: key, views: byDate[key] || 0 });
    }

    return { total, today, last7Days };
  } catch (error) {
    console.error('Falha ao buscar métricas:', error);
    return { total: 0, today: 0, last7Days: [] };
  }
}
