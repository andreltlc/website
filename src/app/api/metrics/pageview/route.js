import { NextResponse } from 'next/server';
import { registerPageView } from '@/lib/metrics';

export async function POST() {
  try {
    await registerPageView();
  } catch (error) {
    console.error('Falha ao registrar pageview:', error);
  }
  return NextResponse.json({ ok: true });
}
