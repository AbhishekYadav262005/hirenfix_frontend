import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useBookings } from '../../hooks/useBookings';
import { ICheck, IXMark, Spinner } from '../../components/common';

const STATUS_FILTERS = ['all', 'pending', 'accepted', 'rejected', 'completed'];
const STATUS_CHIP    = { pending: 'gray', accepted: 'green', rejected: 'red', completed: 'blue' };

export function BookingsPage({ toast }) {
  const { user }    = useAuth();
  const [filter, setFilter] = useState('all');
  const { bookings, loading, respondToBooking } = useBookings();

  const handleRespond = async (bookingId, status) => {
    const { ok, data } = await respondToBooking(bookingId, status);
    if (ok) toast(`Booking ${status}!`, 'success');
    else    toast(data.error ?? data.message ?? 'Update failed', 'error');
  };

  const filtered = filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div style={{ padding: 32 }}>
      <div className="fade-up" style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Bookings</h1>
        <p style={{ color: 'var(--text2)' }}>Track and manage all your bookings</p>
      </div>

      <div className="fade-up-1" style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {STATUS_FILTERS.map((f) => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: '8px 18px', borderRadius: 100, fontSize: 13, fontWeight: 600,
            background: filter === f ? 'var(--accent)' : 'var(--surface)',
            color: filter === f ? '#fff' : 'var(--text2)',
            border: '1px solid var(--border)', cursor: 'pointer', transition: 'all 0.15s',
            textTransform: 'capitalize',
          }}>{f}</button>
        ))}
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}>
          <Spinner dark size={32} />
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text3)' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📅</div>
          <div style={{ fontSize: 16, fontWeight: 500 }}>No bookings found</div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map((b, i) => (
            <BookingCard
              key={b._id ?? i}
              booking={b}
              index={i}
              isWorker={user?.role === 'worker'}
              onAccept={() => handleRespond(b._id, 'accepted')}
              onReject={() => handleRespond(b._id, 'rejected')}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function BookingCard({ booking: b, index, isWorker, onAccept, onReject }) {
  const counterparty = isWorker
    ? (b.user?.name ?? b.userId?.name ?? 'User')
    : (b.worker?.name ?? b.workerId?.name ?? 'Worker');
  const chipClass = STATUS_CHIP[b.status] ?? 'gray';

  return (
    <div className={`card fade-up-${Math.min(index + 1, 5)}`} style={{ padding: 24 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <span style={{ fontWeight: 700, fontSize: 16 }}>{counterparty}</span>
            <span className={`chip ${chipClass}`} style={{ textTransform: 'capitalize' }}>{b.status ?? 'pending'}</span>
          </div>
          <div style={{ color: 'var(--text2)', fontSize: 14, marginBottom: 6 }}>
            {b.description ?? b.message ?? 'No description'}
          </div>
          <div style={{ display: 'flex', gap: 16, color: 'var(--text3)', fontSize: 13 }}>
            <span>
              📅 {b.startDate ? new Date(b.startDate).toLocaleDateString() : '—'}
              {' → '}
              {b.endDate ? new Date(b.endDate).toLocaleDateString() : '—'}
            </span>
            {b.totalAmount && <span>💰 ₹{b.totalAmount}</span>}
          </div>
        </div>
        {isWorker && (b.status === 'pending' || !b.status) && (
          <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
            <ActionBtn onClick={onAccept} bg="#ECFDF5" color="#065F46" border="#A7F3D0" icon={<ICheck />} label="Accept" />
            <ActionBtn onClick={onReject} bg="#FEF2F2" color="#991B1B" border="#FECACA" icon={<IXMark />} label="Reject" />
          </div>
        )}
      </div>
    </div>
  );
}

function ActionBtn({ onClick, bg, color, border, icon, label }) {
  return (
    <button onClick={onClick} style={{
      display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 8,
      background: bg, color, border: `1px solid ${border}`, fontWeight: 600, fontSize: 13, cursor: 'pointer',
    }}>
      {icon}{label}
    </button>
  );
}
