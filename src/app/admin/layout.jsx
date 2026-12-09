import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE_NAME, verifySessionCookie } from '@/lib/session';
import AdminNav from './AdminNav';
import './admin.css';

export default async function AdminLayout({ children }) {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const decoded = await verifySessionCookie(sessionCookie);

  if (!decoded) {
    redirect('/login');
  }

  return (
    <div className="admin-page">
      <div className="admin-content">
        <AdminNav userEmail={decoded.email} />
        {children}
      </div>
    </div>
  );
}
