import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { listPublishedPosts, listAllPosts, createPost } from '@/lib/posts';
import { SESSION_COOKIE_NAME, verifySessionCookie } from '@/lib/session';

async function requireAuth() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionCookie(sessionCookie);
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  if (searchParams.get('all') === '1') {
    const decoded = await requireAuth();
    if (!decoded) return NextResponse.json({ error: 'Não autenticado.' }, { status: 401 });
    const posts = await listAllPosts();
    return NextResponse.json(posts);
  }

  const posts = await listPublishedPosts();
  return NextResponse.json(posts);
}

export async function POST(request) {
  const decoded = await requireAuth();
  if (!decoded) return NextResponse.json({ error: 'Não autenticado.' }, { status: 401 });

  const body = await request.json();
  try {
    const id = await createPost(body);
    return NextResponse.json({ ok: true, id });
  } catch (error) {
    console.error('Falha ao criar post:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
