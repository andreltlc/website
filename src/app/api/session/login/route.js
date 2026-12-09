import { NextResponse } from 'next/server';
import { getAdminAuth } from '@/lib/firebaseAdmin';
import { SESSION_COOKIE_NAME, SESSION_EXPIRES_IN_MS } from '@/lib/session';

export async function POST(request) {
  const adminAuth = getAdminAuth();
  if (!adminAuth) {
    console.error('getAdminAuth() retornou null: variáveis FIREBASE_ADMIN_* ausentes.');
    return NextResponse.json(
      { error: 'Variáveis FIREBASE_ADMIN_* ausentes no servidor.' },
      { status: 500 }
    );
  }

  const { idToken } = await request.json();
  if (!idToken) {
    return NextResponse.json({ error: 'Token ausente.' }, { status: 400 });
  }

  try {
    await getAdminAuth().verifyIdToken(idToken);
    const sessionCookie = await adminAuth.createSessionCookie(idToken, {
      expiresIn: SESSION_EXPIRES_IN_MS,
    });

    const response = NextResponse.json({ ok: true });
    response.cookies.set(SESSION_COOKIE_NAME, sessionCookie, {
      maxAge: SESSION_EXPIRES_IN_MS / 1000,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      sameSite: 'lax',
    });
    return response;
  } catch (error) {
    console.error('Falha ao criar sessão:', error);
    return NextResponse.json(
      { error: error.message || 'Credenciais inválidas.', code: error.code },
      { status: 401 }
    );
  }
}
