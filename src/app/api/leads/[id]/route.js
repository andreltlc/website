import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { updateLead, deleteLead } from '@/lib/leads';
import { SESSION_COOKIE_NAME, verifySessionCookie } from '@/lib/session';

async function requireAuth() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionCookie(sessionCookie);
}

export async function PATCH(request, { params }) {
  const decoded = await requireAuth();
  if (!decoded) return NextResponse.json({ error: 'Não autenticado.' }, { status: 401 });

  const { id } = await params;
  const body = await request.json();
  try {
    await updateLead(id, body);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Falha ao atualizar lead:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const decoded = await requireAuth();
  if (!decoded) return NextResponse.json({ error: 'Não autenticado.' }, { status: 401 });

  const { id } = await params;
  try {
    await deleteLead(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Falha ao remover lead:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
