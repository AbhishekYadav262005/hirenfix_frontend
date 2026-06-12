import { useState } from 'react';
import { userApi } from '../../api';
import { useAuth } from '../../context/AuthContext';
import { Avatar, IQr, FormField, Spinner } from '../../components/common';

const TABS = ['info', 'security'];

export function ProfilePage({ toast }) {
  const { user, setUser } = useAuth();
  const [tab, setTab] = useState('info');

  const [form, setForm] = useState({
    name:    user?.name    ?? '',
    phone:   user?.phone   ?? '',
    address: user?.address ?? '',
  });
  const [infoLoading, setInfoLoading] = useState(false);

  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '' });
  const [pwLoading, setPwLoading] = useState(false);

  const updateProfile = async () => {
    setInfoLoading(true);
    // PUT /api/profile
    const { ok, data } = await userApi.updateProfile(form);
    setInfoLoading(false);
    if (ok) {
      toast('Profile updated!', 'success');
      setUser(form); // updateUser in AuthContext merges & persists to localStorage
    } else {
      toast(data.error ?? data.message ?? 'Update failed', 'error');
    }
  };

  const changePassword = async () => {
    if (!pwForm.currentPassword || !pwForm.newPassword)
      return toast('Fill both fields', 'error');
    setPwLoading(true);
    // POST /api/profile/password
    const { ok, data } = await userApi.changePassword(pwForm);
    setPwLoading(false);
    if (ok) {
      toast('Password changed!', 'success');
      setPwForm({ currentPassword: '', newPassword: '' });
    } else {
      toast(data.error ?? data.message ?? 'Failed', 'error');
    }
  };

  return (
    <div style={{ padding: 32, maxWidth: 600 }}>
      <div className="fade-up" style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Profile</h1>
        <p style={{ color: 'var(--text2)' }}>Manage your account information</p>
      </div>

      {/* Identity card */}
      <div className="card fade-up-1" style={{ padding: 24, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 20 }}>
        <Avatar name={user?.name} size={72} fontSize={30} />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "'Fraunces', serif", fontSize: 22, fontWeight: 700 }}>{user?.name}</div>
          <div style={{ color: 'var(--text2)', fontSize: 14 }}>{user?.email}</div>
          <span className={`chip ${user?.role === 'worker' ? '' : 'blue'}`}
            style={{ marginTop: 6, textTransform: 'capitalize', display: 'inline-flex' }}>
            {user?.role ?? 'user'}
          </span>
        </div>
        {user?.qrCode && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text2)', fontSize: 13, marginBottom: 4 }}>
              <IQr /> QR Code
            </div>
            <img src={user.qrCode} alt="QR" style={{ width: 72, height: 72, borderRadius: 8, border: '1px solid var(--border)' }} />
          </div>
        )}
      </div>

      {/* Tab selector */}
      <div className="fade-up-2" style={{ display: 'flex', gap: 4, background: 'var(--surface2)', borderRadius: 12, padding: 4, marginBottom: 20 }}>
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)} style={{
            flex: 1, padding: 10, borderRadius: 10, fontWeight: 600, fontSize: 14,
            background: tab === t ? 'var(--surface)' : 'transparent',
            color: tab === t ? 'var(--text)' : 'var(--text2)',
            border: tab === t ? '1px solid var(--border)' : 'none',
            cursor: 'pointer', transition: 'all 0.15s', textTransform: 'capitalize',
            boxShadow: tab === t ? 'var(--shadow)' : 'none',
          }}>{t === 'info' ? 'Personal Info' : 'Security'}</button>
        ))}
      </div>

      {tab === 'info' && (
        <div className="card fade-up-3" style={{ padding: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <FormField label="Full Name">
              <input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
            </FormField>
            <FormField label="Phone">
              <input value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} />
            </FormField>
            <FormField label="Address">
              <input value={form.address} onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
                placeholder="Your city / address" />
            </FormField>
            <FormField label="Email">
              <input value={user?.email ?? ''} disabled style={{ opacity: 0.6 }} />
            </FormField>
            <button className="btn-primary"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
              onClick={updateProfile} disabled={infoLoading}>
              {infoLoading ? <Spinner /> : 'Save Changes'}
            </button>
          </div>
        </div>
      )}

      {tab === 'security' && (
        <div className="card fade-up-3" style={{ padding: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <FormField label="Current Password">
              <input type="password" value={pwForm.currentPassword}
                onChange={(e) => setPwForm((p) => ({ ...p, currentPassword: e.target.value }))} />
            </FormField>
            <FormField label="New Password">
              <input type="password" value={pwForm.newPassword}
                onChange={(e) => setPwForm((p) => ({ ...p, newPassword: e.target.value }))} />
            </FormField>
            <button className="btn-primary"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
              onClick={changePassword} disabled={pwLoading}>
              {pwLoading ? <Spinner /> : 'Update Password'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
