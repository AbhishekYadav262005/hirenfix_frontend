import { useState, useEffect } from 'react';
import { notificationApi } from '../../api';
import { Spinner } from '../../components/common';

function iconFor(type = '') {
  if (type.includes('accept')) return '✅';
  if (type.includes('reject')) return '❌';
  if (type.includes('booking')) return '📅';
  return '🔔';
}

export function NotificationsPage({ toast, setNotifCount }) {
  const [notifs,  setNotifs]  = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    notificationApi.getAll()
      .then(({ ok, data }) => {
        if (ok) {
          const list = data.notifications ?? data ?? [];
          setNotifs(list);
          setNotifCount(list.filter((n) => !n.isRead && !n.read).length);
        } else {
          toast(data.error ?? data.message ?? 'Failed to load notifications', 'error');
        }
      })
      .finally(() => setLoading(false));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const markRead = async (id) => {
    // PUT /api/notifications/:id/read
    const { ok } = await notificationApi.markRead(id);
    if (ok) {
      setNotifs((prev) => prev.map((n) => (n._id === id ? { ...n, isRead: true, read: true } : n)));
      setNotifCount((prev) => Math.max(0, prev - 1));
    }
  };

  // mark all read — handled client-side since backend doesn't have this endpoint
  const markAllRead = async () => {
    const unread = notifs.filter((n) => !n.isRead && !n.read);
    await Promise.all(unread.map((n) => notificationApi.markRead(n._id)));
    setNotifs((prev) => prev.map((n) => ({ ...n, isRead: true, read: true })));
    setNotifCount(0);
  };

  const isRead = (n) => n.isRead || n.read;
  const unreadCount = notifs.filter((n) => !isRead(n)).length;

  return (
    <div style={{ padding: 32 }}>
      <div className="fade-up" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 32, fontWeight: 700, marginBottom: 4 }}>Notifications</h1>
          <p style={{ color: 'var(--text2)' }}>{unreadCount} unread</p>
        </div>
        {unreadCount > 0 && (
          <button className="btn-secondary" style={{ fontSize: 13 }} onClick={markAllRead}>
            Mark all read
          </button>
        )}
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}>
          <Spinner dark size={32} />
        </div>
      ) : notifs.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text3)' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🔔</div>
          <div style={{ fontSize: 16, fontWeight: 500 }}>No notifications yet</div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {notifs.map((n, i) => (
            <div
              key={n._id ?? i}
              className={`card fade-up-${Math.min(i + 1, 5)}`}
              onClick={() => !isRead(n) && markRead(n._id)}
              style={{
                padding: 20,
                cursor: isRead(n) ? 'default' : 'pointer',
                background: isRead(n) ? 'var(--surface)' : 'var(--accent-light)',
                borderColor: isRead(n) ? 'var(--border)' : '#F4C4A8',
              }}
            >
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 24, flexShrink: 0 }}>{iconFor(n.type ?? '')}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: isRead(n) ? 400 : 600, fontSize: 15, marginBottom: 4 }}>
                    {n.message ?? n.title ?? n.content ?? 'Notification'}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text3)' }}>
                    {n.createdAt ? new Date(n.createdAt).toLocaleString() : ''}
                  </div>
                </div>
                {!isRead(n) && (
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)', flexShrink: 0, marginTop: 6 }} />
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
