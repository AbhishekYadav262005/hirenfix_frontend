import apiFetch from './apiClient';

// Profile routes are mounted at /api/profile
export const userApi = {
  updateProfile:  (body) => apiFetch('/api/profile',          { method: 'PUT',  body: JSON.stringify(body) }),
  changePassword: (body) => apiFetch('/api/profile/password', { method: 'POST', body: JSON.stringify(body) }),
  getProfile:     ()     => apiFetch('/api/profile'),
};
