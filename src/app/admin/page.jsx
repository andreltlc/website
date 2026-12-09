import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE_NAME, verifySessionCookie } from '@/lib/session';
import { getSiteContent } from '@/lib/content';
import ContentEditor from './ContentEditor';
import './admin.css';

export default async function AdminPage() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const decoded = await verifySessionCookie(sessionCookie);

  if (!decoded) {
    redirect('/login');
  }

  const content = await getSiteContent();

  return (
    <div className="admin-page">
      <ContentEditor initialContent={content} userEmail={decoded.email} />
    </div>
  );
}
