import { useState, useEffect, useCallback } from 'react';
import { bookingApi } from '../api';
import { useAuth } from '../context/AuthContext';

export function useBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);

  const fetchBookings = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    // Backend only has /api/bookings/worker for workers
    // Users booking history endpoint may not exist yet
    const fn = user.role === 'worker' ? bookingApi.workerBookings : bookingApi.myBookings;
    const { ok, data } = await fn();
    setLoading(false);
    if (ok) setBookings(data.bookings ?? data ?? []);
    else    setError(data.error ?? data.message ?? 'Failed to load bookings');
  }, [user]);

  useEffect(() => { fetchBookings(); }, [fetchBookings]);

  // Backend uses PUT /api/bookings/respond with { bookingId, status } in body
  const respondToBooking = async (bookingId, status) => {
    const { ok, data } = await bookingApi.respond({ bookingId, status });
    if (ok) setBookings((prev) => prev.map((b) => (b._id === bookingId ? { ...b, status } : b)));
    return { ok, data };
  };

  return { bookings, loading, error, refresh: fetchBookings, respondToBooking };
}
