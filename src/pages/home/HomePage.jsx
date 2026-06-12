import { useAuth } from '../../context/AuthContext';
import { ISearch, IBooking, IWorker } from '../../components/common';

export function HomePage({ setActive }) {
  const { user } = useAuth();
  const isWorker = user?.role === 'worker';

  const quickCards = [
    ...(!isWorker ? [{
      id: 'search', emoji: '🔍', bg: 'var(--accent-light)',
      title: 'Find a Worker',
      desc: 'Search by skill or location and book instantly',
      icon: <ISearch />,
    }] : []),
    {
      id: 'bookings', emoji: '📅', bg: '#EFF6FF',
      title: 'My Bookings',
      desc: 'Track your active and past bookings',
      icon: <IBooking />,
    },
    ...(isWorker ? [{
      id: 'worker', emoji: '⚙️', bg: '#ECFDF5',
      title: 'Worker Panel',
      desc: 'Manage your availability, skills & rates',
      icon: <IWorker />,
    }] : []),
  ];

  return (
    <div style={{ padding: 32 }}>
      <div className="fade-up" style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 36, fontWeight: 700, marginBottom: 8 }}>
          Good day, {user?.name?.split(' ')[0] ?? 'there'} 👋
        </h1>
        <p style={{ color: 'var(--text2)', fontSize: 16 }}>
          {isWorker
            ? 'Manage your work and track your bookings'
            : 'Find skilled workers and get things fixed'}
        </p>
      </div>

      {/* Stats row */}
      <div className="fade-up-1" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 32 }}>
        {[
          { label: 'Bookings',  value: '—', icon: '📅' },
          { label: 'Notifications', value: '—', icon: '🔔' },
          { label: isWorker ? 'Rating' : 'Workers Nearby', value: '—', icon: isWorker ? '⭐' : '📍' },
        ].map((s, i) => (
          <div key={i} className="card" style={{ padding: 24 }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontFamily: "'Fraunces', serif", fontSize: 28, fontWeight: 700, marginBottom: 4 }}>{s.value}</div>
            <div style={{ color: 'var(--text2)', fontSize: 13, fontWeight: 500 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Quick-action cards */}
      <div className="fade-up-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {quickCards.map((card) => (
          <div
            key={card.id}
            className="card"
            onClick={() => setActive(card.id)}
            style={{ padding: 28, cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s' }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
          >
            <div style={{ width: 48, height: 48, borderRadius: 14, background: card.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
              {card.icon}
            </div>
            <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 6 }}>{card.title}</h3>
            <p style={{ color: 'var(--text2)', fontSize: 14, lineHeight: 1.5 }}>{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
