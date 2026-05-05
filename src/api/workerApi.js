import apiFetch from './apiClient';

// Search route is at GET /api/search (mounted under /api in searchRoutes)
// Profile update is at /api/profile (mounted under /api/profile in profileRoutes)
export const workerApi = {
  search:        (params) => apiFetch(`/api/search?${new URLSearchParams(params)}`),
  updateProfile: (body)   => apiFetch('/api/profile/worker', { method: 'PUT', body: JSON.stringify(body) }),
};
