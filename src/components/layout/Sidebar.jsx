import { IHome, ISearch, IBooking, IBell, IUser, ILogout, IWorker } from '../common/Icons';
import { Avatar } from '../common';
import { useAuth } from '../../context/AuthContext';

export function Sidebar({ active, setActive, notifCount }) {
  const { user, logout } = useAuth();
  const isWorker = user?.role === 'worker';

  const navItems = [
    { id: 'home',          label: 'Home',          icon: <IHome /> },
    ...(!isWorker ? [{ id: 'search', label: 'Find Workers', icon: <ISearch /> }] : []),
    { id: 'bookings',      label: 'Bookings',       icon: <IBooking /> },
    { id: 'notifications', label: 'Notifications',  icon: <IBell />, badge: notifCount },
    { id: 'profile',       label: 'Profile',        icon: <IUser /> },
    ...(isWorker ? [{ id: 'worker', label: 'Worker Panel', icon: <IWorker /> }] : []),
  ];

  return (
    <nav style={{
      width: 240, height: '100vh',
      background: 'var(--surface)',
      borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
      padding: 20, position: 'sticky', top: 0, flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 32, padding: '8px 0' }}>
        <span style={{ fontSize: 28 }}>🔧</span>
        <span style={{ fontFamily: "'Fraunces', serif", fontSize: 22, fontWeight: 700 }}>HireNFix</span>
      </div>

      {/* Nav items */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
        {navItems.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '11px 14px', borderRadius: 10,
                background: isActive ? 'var(--accent-light)' : 'transparent',
                color: isActive ? 'var(--accent)' : 'var(--text2)',
                fontWeight: isActive ? 600 : 400,
                fontSize: 14, border: 'none', cursor: 'pointer',
                transition: 'all 0.15s', width: '100%', textAlign: 'left',
                position: 'relative',
              }}
            >
              <span style={{ opacity: isActive ? 1 : 0.7 }}>{item.icon}</span>
              {item.label}
              {item.badge > 0 && (
                <span style={{
                  marginLeft: 'auto',
                  background: 'var(--accent)', color: '#fff',
                  fontSize: 11, fontWeight: 700,
                  padding: '2px 7px', borderRadius: 100,
                }}>{item.badge}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* User footer */}
      <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 14px', marginBottom: 8 }}>
          <Avatar name={user?.name} size={36} fontSize={16} />
          <div style={{ overflow: 'hidden' }}>
            <div style={{ fontWeight: 600, fontSize: 14, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user?.name ?? 'User'}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text3)', textTransform: 'capitalize' }}>
              {user?.role ?? 'user'}
            </div>
          </div>
        </div>
        <button
          className="btn-ghost"
          style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, color: 'var(--red)' }}
          onClick={logout}
        >
          <ILogout /> Logout
        </button>
      </div>
    </nav>
  );
}
