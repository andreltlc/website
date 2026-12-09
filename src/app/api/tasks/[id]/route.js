import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { updateTask, deleteTask } from '@/lib/tasks';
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
    await updateTask(id, body);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Falha ao atualizar tarefa:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const decoded = await requireAuth();
  if (!decoded) return NextResponse.json({ error: 'Não autenticado.' }, { status: 401 });

  const { id } = await params;
  try {
    await deleteTask(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Falha ao remover tarefa:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
