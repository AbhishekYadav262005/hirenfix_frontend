import apiFetch from './apiClient';

// Notification routes are under /api (check notificationRoutes mount path)
// GET  /api/notifications        → get all notifications
// PUT  /api/notifications/:id/read → mark one as read
export const notificationApi = {
  getAll:     ()   => apiFetch('/api/notifications'),
  markRead:   (id) => apiFetch(`/api/notifications/${id}/read`, { method: 'PUT' }),
  // mark-all-read doesn't exist in backend — handled client-side only
};
