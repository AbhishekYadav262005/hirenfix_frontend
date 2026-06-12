import apiFetch from './apiClient';

// Backend booking routes (mounted at /api/bookings):
// POST   /api/bookings           → request booking
// PUT    /api/bookings/respond   → accept or reject (worker)
// GET    /api/bookings/worker    → get worker's bookings
// NOTE: No "my-bookings" for users exists — ask backend owner to add it
export const bookingApi = {
  create:         (body)         => apiFetch('/api/bookings',          { method: 'POST',  body: JSON.stringify(body) }),
  respond:        (body)         => apiFetch('/api/bookings/respond',   { method: 'PUT',   body: JSON.stringify(body) }),
  workerBookings: ()             => apiFetch('/api/bookings/worker'),
  // Fallback: user bookings endpoint — update if backend adds this route
  myBookings:     ()             => apiFetch('/api/bookings/my'),
};
