import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { useToast } from './hooks/useToast';
import { Toast } from './components/common';
import { Sidebar } from './components/layout';
import {
  AuthPage,
  HomePage,
  SearchPage,
  BookingsPage,
  NotificationsPage,
  ProfilePage,
  WorkerPanelPage,
} from './pages';

function Shell() {
  const { user, loading } = useAuth();
  const { toasts, toast, removeToast } = useToast();
  const [activePage,  setActivePage]  = useState('home');
  const [notifCount,  setNotifCount]  = useState(0);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
        <span className="spinner dark" style={{ width: 36, height: 36 }} />
      </div>
    );
  }

  if (!user) return <AuthPage />;

  const pageProps = { toast };

  const pages = {
    home:          <HomePage          setActive={setActivePage} />,
    search:        <SearchPage        {...pageProps} />,
    bookings:      <BookingsPage      {...pageProps} />,
    notifications: <NotificationsPage {...pageProps} setNotifCount={setNotifCount} />,
    profile:       <ProfilePage       {...pageProps} />,
    worker:        <WorkerPanelPage   {...pageProps} />,
  };

  return (
    <>
      <Toast toasts={toasts} removeToast={removeToast} />
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        <Sidebar
          active={activePage}
          setActive={setActivePage}
          notifCount={notifCount}
        />
        <main style={{ flex: 1, overflowY: 'auto', minHeight: '100vh' }}>
          {pages[activePage] ?? pages.home}
        </main>
      </div>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Shell />
    </AuthProvider>
  );
}
