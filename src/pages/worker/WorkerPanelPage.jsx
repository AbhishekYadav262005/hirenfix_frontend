import { useState, useEffect } from 'react';
import { bookingApi, workerApi } from '../../api';
import { useAuth } from '../../context/AuthContext';
import { FormField, Toggle, Spinner } from '../../components/common';

export function WorkerPanelPage({ toast }) {
  const { user } = useAuth();

  const [form, setForm] = useState({
    skills:      (user?.skills ?? []).join(', '),
    dailyRate:   user?.dailyRate ?? '',
    isAvailable: user?.isAvailable !== false,
  });
  const [saveLoading, setSaveLoading] = useState(false);
  const [bookings,    setBookings]    = useState([]);
  const [bLoading,    setBLoading]    = useState(true);

  useEffect(() => {
    bookingApi.workerBookings()
      .then(({ ok, data }) => {
        if (ok) setBookings(data.bookings ?? data ?? []);
      })
      .finally(() => setBLoading(false));
  }, []);

  const saveProfile = async () => {
    setSaveLoading(true);
    const payload = {
      skills:      form.skills.split(',').map((s) => s.trim()).filter(Boolean),
      dailyRate:   Number(form.dailyRate),
      isAvailable: form.isAvailable,
    };
    const { ok, data } = await workerApi.updateProfile(payload);
    setSaveLoading(false);
    if (ok) toast('Profile updated!', 'success');
    else    toast(data.error ?? data.message ?? 'Update failed', 'error');
  };

  const handleRespond = async (bookingId, status) => {
    // PUT /api/bookings/respond  { bookingId, status }
    const { ok, data } = await bookingApi.respond({ bookingId, status });
    if (ok) {
      toast(`Booking ${status}!`, 'success');
      setBookings((prev) => prev.map((b) => (b._id === bookingId ? { ...b, status } : b)));
    } else {
      toast(data.error ?? data.message ?? 'Failed', 'error');
    }
  };

  const pending = bookings.filter((b) => b.status === 'pending' || !b.status);

  return (
    <div style={{ padding: 32 }}>
      <div className="fade-up" style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Worker Panel</h1>
        <p style={{ color: 'var(--text2)' }}>Manage your skills, rates, and availability</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, alignItems: 'start' }}>

        {/* Profile settings */}
        <div className="card fade-up-1" style={{ padding: 24 }}>
          <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 20 }}>⚙️ My Profile</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <FormField label="Skills (comma separated)">
              <input value={form.skills} onChange={(e) => setForm((p) => ({ ...p, skills: e.target.value }))}
                placeholder="Plumbing, Electrical…" />
            </FormField>
            <FormField label="Daily Rate (₹)">
              <input type="number" value={form.dailyRate} onChange={(e) => setForm((p) => ({ ...p, dailyRate: e.target.value }))}
                placeholder="500" />
            </FormField>
            <Toggle
              value={form.isAvailable}
              onChange={(val) => setForm((p) => ({ ...p, isAvailable: val }))}
              label="Available for Work"
              description="Toggle your availability"
            />
            <button className="btn-primary"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
              onClick={saveProfile} disabled={saveLoading}>
              {saveLoading ? <Spinner /> : 'Save Profile'}
            </button>
          </div>
        </div>

        {/* Pending requests */}
        <div className="card fade-up-2" style={{ padding: 24 }}>
          <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 4 }}>🔔 Pending Requests</h3>
          <p style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 16 }}>
            {pending.length} request{pending.length !== 1 ? 's' : ''} awaiting response
          </p>
          {bLoading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: 32 }}><Spinner dark /></div>
          ) : pending.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 32, color: 'var(--text3)', fontSize: 14 }}>No pending requests</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {pending.map((b, i) => (
                <PendingCard key={b._id ?? i} booking={b}
                  onAccept={() => handleRespond(b._id, 'accepted')}
                  onReject={() => handleRespond(b._id, 'rejected')} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PendingCard({ booking: b, onAccept, onReject }) {
  return (
    <div style={{ padding: 16, background: 'var(--surface2)', borderRadius: 10, border: '1px solid var(--border)' }}>
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{b.user?.name ?? b.userId?.name ?? 'User'}</div>
      <div style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 4 }}>{b.description ?? b.message ?? 'No description'}</div>
      <div style={{ color: 'var(--text3)', fontSize: 12, marginBottom: 10 }}>
        {b.startDate ? new Date(b.startDate).toLocaleDateString() : '—'}
        {' – '}
        {b.endDate ? new Date(b.endDate).toLocaleDateString() : '—'}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={onAccept} style={{ flex: 1, padding: 8, borderRadius: 8, background: '#ECFDF5', color: '#065F46', border: '1px solid #A7F3D0', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>
          ✓ Accept
        </button>
        <button onClick={onReject} style={{ flex: 1, padding: 8, borderRadius: 8, background: '#FEF2F2', color: '#991B1B', border: '1px solid #FECACA', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>
          ✗ Reject
        </button>
      </div>
    </div>
  );
}
