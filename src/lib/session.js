import { getAdminAuth } from './firebaseAdmin';

export const SESSION_COOKIE_NAME = '__session';
export const SESSION_EXPIRES_IN_MS = 1000 * 60 * 60 * 24 * 5; // 5 dias

export async function verifySessionCookie(sessionCookie) {
  if (!sessionCookie) return null;
  const adminAuth = getAdminAuth();
  if (!adminAuth) return null;

  try {
    return await adminAuth.verifySessionCookie(sessionCookie, true);
  } catch {
    return null;
  }
}
