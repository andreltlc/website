import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { getPost, updatePost, deletePost } from '@/lib/posts';
import { SESSION_COOKIE_NAME, verifySessionCookie } from '@/lib/session';

async function requireAuth() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionCookie(sessionCookie);
}

export async function GET(request, { params }) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) return NextResponse.json({ error: 'Post não encontrado.' }, { status: 404 });

  if (!post.published) {
    const decoded = await requireAuth();
    if (!decoded) return NextResponse.json({ error: 'Não autenticado.' }, { status: 401 });
  }

  return NextResponse.json(post);
}

export async function PATCH(request, { params }) {
  const decoded = await requireAuth();
  if (!decoded) return NextResponse.json({ error: 'Não autenticado.' }, { status: 401 });

  const { id } = await params;
  const body = await request.json();
  try {
    await updatePost(id, body);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Falha ao atualizar post:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const decoded = await requireAuth();
  if (!decoded) return NextResponse.json({ error: 'Não autenticado.' }, { status: 401 });

  const { id } = await params;
  try {
    await deletePost(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Falha ao remover post:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
