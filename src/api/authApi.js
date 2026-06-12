import apiFetch from './apiClient';

// Auth routes are at ROOT "/" not "/auth/"
// POST /login, /signup, /verify-otp, /resend-otp, /forget-password, /reset-password/:token
// NOTE: No /logout or /me endpoint exists in backend — handled via localStorage
export const authApi = {
  login:          (body)        => apiFetch('/login',                   { method: 'POST', body: JSON.stringify(body) }),
  signup:         (body)        => apiFetch('/signup',                  { method: 'POST', body: JSON.stringify(body) }),
  verifyOtp:      (body)        => apiFetch('/verify-otp',              { method: 'POST', body: JSON.stringify(body) }),
  resendOtp:      (body)        => apiFetch('/resend-otp',              { method: 'POST', body: JSON.stringify(body) }),
  forgotPassword: (body)        => apiFetch('/forget-password',         { method: 'POST', body: JSON.stringify(body) }),
  resetPassword:  (token, body) => apiFetch(`/reset-password/${token}`, { method: 'POST', body: JSON.stringify(body) }),
};
