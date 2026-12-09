import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { getSiteContent, saveSiteContent } from '@/lib/content';
import { SESSION_COOKIE_NAME, verifySessionCookie } from '@/lib/session';

export async function GET() {
  const content = await getSiteContent();
  return NextResponse.json(content);
}

export async function PATCH(request) {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const decoded = await verifySessionCookie(sessionCookie);

  if (!decoded) {
    return NextResponse.json({ error: 'Não autenticado.' }, { status: 401 });
  }

  const content = await request.json();

  try {
    await saveSiteContent(content);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Falha ao salvar conteúdo:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
