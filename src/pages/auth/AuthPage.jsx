import { useState } from 'react';
import { authApi } from '../../api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../hooks/useToast';
import { Toast, Spinner, FormField } from '../../components/common';

const FEATURES = [
  '🏠 Plumbers, Electricians & more',
  '📍 Find workers nearby',
  '⭐ Verified & rated professionals',
  '📅 Easy booking & tracking',
];

export function AuthPage() {
  const { login } = useAuth();
  const { toasts, toast, removeToast } = useToast();

  const [mode, setMode] = useState('login'); // login | signup | otp | forgotPw | resetPw
  const [role, setRole] = useState('user');
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(false);

  const set = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  /* ── handlers ── */
  const handleLogin = async () => {
    if (!form.email || !form.password) return toast('Enter email & password', 'error');
    setLoading(true);
    const { ok, data } = await authApi.login({ email: form.email, password: form.password });
    setLoading(false);
    if (ok) { toast('Welcome back!', 'success'); login(data.user ?? data); }
    else toast(data.error ?? data.message ?? 'Login failed', 'error');
  };

 const handleSignup = async () => {
  if (!form.name || !form.email || !form.password)
    return toast('Fill all required fields', 'error');

  setLoading(true);

  const { ok, data } = await authApi.signup({
    username: form.name,
    email: form.email,
    password: form.password,
    role,
  });

  console.log("Signup response:", ok, data); // 👈 keep this for debugging

  setLoading(false);

  if (ok && data?.success) {
    toast('OTP sent to your email!', 'success');
    setMode('otp');
  } else {
    toast(data.error ?? data.message ?? 'Signup failed', 'error');
  }
};
  const handleVerifyOtp = async () => {
    if (!form.otp) return toast('Enter the OTP', 'error');
    setLoading(true);
    const { ok, data } = await authApi.verifyOtp({ email: form.email, otp: form.otp });
    setLoading(false);
    if (ok) { toast('Email verified! Please log in.', 'success'); setMode('login'); }
    else toast(data.error ?? data.message ?? 'Invalid OTP', 'error');
  };

  const handleResendOtp = async () => {
    setLoading(true);
    const { ok, data } = await authApi.resendOtp({ email: form.email });
    setLoading(false);
    if (ok) toast('OTP resent!', 'success');
    else toast(data.error ?? data.message ?? 'Could not resend OTP', 'error');
  };

  const handleForgotPw = async () => {
    if (!form.email) return toast('Enter your email', 'error');
    setLoading(true);
    // Backend uses /forget-password (not /forgot-password)
    const { ok, data } = await authApi.forgotPassword({ email: form.email });
    setLoading(false);
    if (ok) { toast('Reset link/token sent to your email!', 'success'); setMode('resetPw'); }
    else toast(data.error ?? data.message ?? 'Error', 'error');
  };

  const handleResetPw = async () => {
    // Backend: POST /reset-password/:token  — token goes in the URL
    if (!form.resetToken || !form.newPassword)
      return toast('Enter the reset token and new password', 'error');
    setLoading(true);
    const { ok, data } = await authApi.resetPassword(form.resetToken, { password: form.newPassword });
    setLoading(false);
    if (ok) { toast('Password reset! Please log in.', 'success'); setMode('login'); }
    else toast(data.error ?? data.message ?? 'Error', 'error');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: 'var(--bg)' }}>
      <Toast toasts={toasts} removeToast={removeToast} />

      {/* ── Left hero panel ── */}
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center', padding: 40,
        background: 'linear-gradient(145deg, #1C1917 0%, #292524 60%, #44403C 100%)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.06,
          backgroundImage:
            'radial-gradient(circle at 20% 50%, var(--accent) 0%, transparent 50%),' +
            'radial-gradient(circle at 80% 20%, var(--accent2) 0%, transparent 40%)',
        }} />
        <div className="fade-up" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>🔧</div>
          <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 40, fontWeight: 700, color: '#FFF', lineHeight: 1.2, marginBottom: 16 }}>
            HireNFix
          </h1>
          <p style={{ color: '#A8A29E', fontSize: 16, maxWidth: 280, lineHeight: 1.6, marginBottom: 40 }}>
            Connect with skilled workers near you for all your home service needs
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {FEATURES.map((text, i) => (
              <div key={i} className={`fade-up-${i + 1}`} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                background: 'rgba(255,255,255,0.05)', borderRadius: 10,
                padding: '10px 16px', border: '1px solid rgba(255,255,255,0.08)',
                color: '#D6D3D1', fontSize: 14,
              }}>{text}</div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right form panel ── */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40, overflowY: 'auto' }}>
        <div style={{ width: '100%', maxWidth: 420 }} className="fade-up">

          {mode === 'login' && (
            <LoginForm form={form} set={set} loading={loading}
              onSubmit={handleLogin} onSignup={() => setMode('signup')} onForgot={() => setMode('forgotPw')} />
          )}
          {mode === 'signup' && (
            <SignupForm form={form} set={set} role={role} setRole={setRole} loading={loading}
              onSubmit={handleSignup} onLogin={() => setMode('login')} />
          )}
          {mode === 'otp' && (
            <OtpForm form={form} set={set} loading={loading}
              onSubmit={handleVerifyOtp} onResend={handleResendOtp} />
          )}
          {mode === 'forgotPw' && (
            <ForgotPwForm form={form} set={set} loading={loading}
              onSubmit={handleForgotPw} onBack={() => setMode('login')} />
          )}
          {mode === 'resetPw' && (
            <ResetPwForm form={form} set={set} loading={loading} onSubmit={handleResetPw} />
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Sub-forms ── */

function LoginForm({ form, set, loading, onSubmit, onSignup, onForgot }) {
  return (
    <>
      <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Welcome back</h2>
      <p style={{ color: 'var(--text2)', marginBottom: 32 }}>Sign in to your account</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <FormField label="Email">
          <input type="email" placeholder="you@example.com" value={form.email ?? ''} onChange={(e) => set('email', e.target.value)} />
        </FormField>
        <FormField label="Password">
          <input type="password" placeholder="••••••••" value={form.password ?? ''} onChange={(e) => set('password', e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onSubmit()} />
        </FormField>
        <div style={{ textAlign: 'right' }}>
          <button className="btn-ghost" style={{ padding: '4px 0', fontSize: 13, color: 'var(--accent)' }} onClick={onForgot}>
            Forgot password?
          </button>
        </div>
        <button className="btn-primary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
          onClick={onSubmit} disabled={loading}>
          {loading ? <Spinner /> : 'Sign In'}
        </button>
        <p style={{ textAlign: 'center', fontSize: 14, color: 'var(--text2)' }}>
          Don't have an account?{' '}
          <button className="btn-ghost" style={{ padding: 0, color: 'var(--accent)', fontWeight: 600 }} onClick={onSignup}>Sign Up</button>
        </p>
      </div>
    </>
  );
}

function SignupForm({ form, set, role, setRole, loading, onSubmit, onLogin }) {
  return (
    <>
      <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Create account</h2>
      <p style={{ color: 'var(--text2)', marginBottom: 24 }}>Join as a user or worker</p>

      {/* Role selector */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24, background: 'var(--surface2)', borderRadius: 12, padding: 4 }}>
        {['user', 'worker'].map((r) => (
          <button key={r} onClick={() => setRole(r)} style={{
            flex: 1, padding: 10, borderRadius: 10, fontWeight: 600, fontSize: 14,
            background: role === r ? 'var(--accent)' : 'transparent',
            color: role === r ? '#fff' : 'var(--text2)',
            border: 'none', cursor: 'pointer', transition: 'all 0.2s', textTransform: 'capitalize',
          }}>
            {r === 'user' ? '👤 User' : '🔧 Worker'}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <FormField label="Full Name">
          <input placeholder="John Smith" value={form.name ?? ''} onChange={(e) => set('name', e.target.value)} />
        </FormField>
        <FormField label="Email">
          <input type="email" placeholder="you@example.com" value={form.email ?? ''} onChange={(e) => set('email', e.target.value)} />
        </FormField>
        <FormField label="Password">
          <input type="password" placeholder="min 8 characters" value={form.password ?? ''} onChange={(e) => set('password', e.target.value)} />
        </FormField>
        {role === 'worker' && (
          <>
            <FormField label="Skills (comma separated)">
              <input placeholder="Plumbing, Electrical, Carpentry" value={form.skills ?? ''} onChange={(e) => set('skills', e.target.value)} />
            </FormField>
            <FormField label="Daily Rate (₹)">
              <input type="number" placeholder="500" value={form.dailyRate ?? ''} onChange={(e) => set('dailyRate', e.target.value)} />
            </FormField>
          </>
        )}
        <button className="btn-primary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
          onClick={onSubmit} disabled={loading}>
          {loading ? <Spinner /> : 'Create Account'}
        </button>
        <p style={{ textAlign: 'center', fontSize: 14, color: 'var(--text2)' }}>
          Already have an account?{' '}
          <button className="btn-ghost" style={{ padding: 0, color: 'var(--accent)', fontWeight: 600 }} onClick={onLogin}>Sign In</button>
        </p>
      </div>
    </>
  );
}

function OtpForm({ form, set, loading, onSubmit, onResend }) {
  return (
    <>
      <div style={{ fontSize: 48, marginBottom: 16, textAlign: 'center' }}>📧</div>
      <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 32, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Check your email</h2>
      <p style={{ color: 'var(--text2)', marginBottom: 32, textAlign: 'center' }}>
        We sent a 6-digit OTP to <strong>{form.email}</strong>
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <FormField label="Enter OTP">
          <input placeholder="• • • • • •" value={form.otp ?? ''} onChange={(e) => set('otp', e.target.value)}
            style={{ textAlign: 'center', fontSize: 24, letterSpacing: 8 }} />
        </FormField>
        <button className="btn-primary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
          onClick={onSubmit} disabled={loading}>
          {loading ? <Spinner /> : 'Verify OTP'}
        </button>
        <button className="btn-ghost" style={{ width: '100%', textAlign: 'center', fontSize: 13 }} onClick={onResend} disabled={loading}>
          Didn't receive it? Resend OTP
        </button>
      </div>
    </>
  );
}

function ForgotPwForm({ form, set, loading, onSubmit, onBack }) {
  return (
    <>
      <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Reset password</h2>
      <p style={{ color: 'var(--text2)', marginBottom: 32 }}>Enter your email to receive a reset OTP</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <FormField label="Email">
          <input type="email" placeholder="you@example.com" value={form.email ?? ''} onChange={(e) => set('email', e.target.value)} />
        </FormField>
        <button className="btn-primary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
          onClick={onSubmit} disabled={loading}>
          {loading ? <Spinner /> : 'Send Reset OTP'}
        </button>
        <button className="btn-ghost" style={{ width: '100%', textAlign: 'center' }} onClick={onBack}>← Back to Login</button>
      </div>
    </>
  );
}

function ResetPwForm({ form, set, loading, onSubmit }) {
  return (
    <>
      <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 32, fontWeight: 700, marginBottom: 8 }}>New password</h2>
      <p style={{ color: 'var(--text2)', marginBottom: 32 }}>
        Paste the reset token from your email and choose a new password
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <FormField label="Reset Token (from email)">
          <input placeholder="Paste token here" value={form.resetToken ?? ''} onChange={(e) => set('resetToken', e.target.value)} />
        </FormField>
        <FormField label="New Password">
          <input type="password" placeholder="••••••••" value={form.newPassword ?? ''} onChange={(e) => set('newPassword', e.target.value)} />
        </FormField>
        <button className="btn-primary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
          onClick={onSubmit} disabled={loading}>
          {loading ? <Spinner /> : 'Reset Password'}
        </button>
      </div>
    </>
  );
}
