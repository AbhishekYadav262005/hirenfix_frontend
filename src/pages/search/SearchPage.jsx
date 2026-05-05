import { useState } from 'react';
import { workerApi, bookingApi } from '../../api';
import { ISearch, IMapPin, IStar, Spinner, Modal, FormField } from '../../components/common';

const SKILL_CHIPS = ['Plumbing', 'Electrical', 'Carpentry', 'Painting', 'Cleaning', 'Welding', 'AC Repair'];

export function SearchPage({ toast }) {
  const [skill,    setSkill]    = useState('');
  const [location, setLocation] = useState('');
  const [workers,  setWorkers]  = useState([]);
  const [loading,  setLoading]  = useState(false);

  const [bookingWorker, setBookingWorker] = useState(null);
  const [bookingForm,   setBookingForm]   = useState({});
  const [bookLoading,   setBookLoading]   = useState(false);

  const search = async () => {
  setLoading(true);

  const params = {};

  if (skill) {
    params.skills = skill;
  }

  if (location) {
    const coords = await getCoordinates(location);

    if (!coords) {
      toast("Location not found", "error");
      setLoading(false);
      return;
    }

    params.lat = coords.lat;
    params.lng = coords.lng;
  }

  const { ok, data } = await workerApi.search(params);

  setLoading(false);

  if (ok) setWorkers(data.workers ?? data ?? []);
  else toast(data.error ?? data.message ?? 'Search failed', 'error');
};

  async function getCoordinates(location) {
  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?q=${location}&format=json`
  );
  const data = await res.json();

  if (!data.length) return null;

  return {
    lat: Number(data[0].lat),
    lng: Number(data[0].lon),
  };
}
  const submitBooking = async () => {
    if (!bookingForm.startDate || !bookingForm.endDate)
      return toast('Select start and end dates', 'error');
    setBookLoading(true);
    // POST /api/bookings  { workerId, startDate, endDate, description }
    const { ok, data } = await bookingApi.create({
      workerId:    bookingWorker._id,
      startDate:   bookingForm.startDate,
      endDate:     bookingForm.endDate,
      description: bookingForm.description,
    });
    setBookLoading(false);
    if (ok) {
      toast('Booking request sent!', 'success');
      setBookingWorker(null);
      setBookingForm({});
    } else {
      toast(data.error ?? data.message ?? 'Booking failed', 'error');
    }
  };

  return (
    <div style={{ padding: 32 }}>
      <div className="fade-up" style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Find Workers</h1>
        <p style={{ color: 'var(--text2)' }}>Search verified professionals by skill or location</p>
      </div>

      {/* Search bar */}
      <div className="card fade-up-1" style={{ padding: 20, marginBottom: 24 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 12, alignItems: 'flex-end' }}>
          <FormField label="Skill / Service">
            <input placeholder="e.g. Plumbing" value={skill}
              onChange={(e) => setSkill(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && search()} />
          </FormField>
          <FormField label="Location">
            <input placeholder="e.g. Delhi" value={location}
              onChange={(e) => setLocation(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && search()} />
          </FormField>
          <button className="btn-primary"
            style={{ height: 46, display: 'flex', alignItems: 'center', gap: 8, paddingInline: 24 }}
            onClick={search}>
            {loading ? <Spinner /> : <><ISearch /> Search</>}
          </button>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14 }}>
          {SKILL_CHIPS.map((s) => (
            <button key={s} onClick={() => setSkill(s)} style={{
              padding: '6px 14px', borderRadius: 100, fontSize: 13, fontWeight: 500,
              background: skill === s ? 'var(--accent)' : 'var(--surface2)',
              color: skill === s ? '#fff' : 'var(--text2)',
              border: '1px solid var(--border)', cursor: 'pointer', transition: 'all 0.15s',
            }}>{s}</button>
          ))}
        </div>
      </div>

      {workers.length === 0 && !loading && (
        <div className="fade-up-2" style={{ textAlign: 'center', padding: 60, color: 'var(--text3)' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
          <div style={{ fontSize: 16, fontWeight: 500 }}>Search for workers to get started</div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
        {workers.map((w, i) => (
          <WorkerCard key={w._id ?? i} worker={w} index={i} onBook={() => setBookingWorker(w)} />
        ))}
      </div>

      {/* Booking Modal */}
      {bookingWorker && (
        <Modal onClose={() => setBookingWorker(null)}>
          <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 24, fontWeight: 700, marginBottom: 6 }}>
            Book {bookingWorker.name}
          </h3>
          <p style={{ color: 'var(--text2)', marginBottom: 24, fontSize: 14 }}>
            ₹{bookingWorker.dailyRate ?? bookingWorker.rate ?? '—'}/day · {(bookingWorker.skills ?? []).join(', ')}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <FormField label="Start Date">
              <input type="date" value={bookingForm.startDate ?? ''}
                onChange={(e) => setBookingForm((p) => ({ ...p, startDate: e.target.value }))} />
            </FormField>
            <FormField label="End Date">
              <input type="date" value={bookingForm.endDate ?? ''}
                onChange={(e) => setBookingForm((p) => ({ ...p, endDate: e.target.value }))} />
            </FormField>
            <FormField label="Work Details">
              <textarea rows={3} placeholder="Describe the work needed…"
                value={bookingForm.description ?? ''}
                onChange={(e) => setBookingForm((p) => ({ ...p, description: e.target.value }))}
                style={{ resize: 'vertical' }} />
            </FormField>
            <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
              <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setBookingWorker(null)}>Cancel</button>
              <button className="btn-primary"
                style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
                onClick={submitBooking} disabled={bookLoading}>
                {bookLoading ? <Spinner /> : 'Send Request'}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function WorkerCard({ worker: w, index, onBook }) {
  return (
    <div className={`card fade-up-${Math.min(index + 1, 5)}`}
      style={{ padding: 24, transition: 'transform 0.2s, box-shadow 0.2s' }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 14 }}>
        <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Fraunces', serif", fontSize: 22, fontWeight: 700, color: 'var(--accent)', flexShrink: 0 }}>
          {(w.name ?? 'W')[0].toUpperCase()}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 2 }}>{w.name ?? 'Worker'}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text2)', fontSize: 13 }}>
            <IMapPin />{w.location ?? w.city ?? w.address ?? 'Location N/A'}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 2 }}>
          {[1, 2, 3, 4, 5].map((n) => <IStar key={n} filled={n <= Math.round(w.rating ?? 4)} />)}
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
        {(w.skills ?? []).slice(0, 4).map((s, j) => (
          <span key={j} className="chip" style={{ fontSize: 12 }}>{s}</span>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div>
          <span style={{ fontFamily: "'Fraunces', serif", fontSize: 20, fontWeight: 700 }}>
            ₹{w.dailyRate ?? w.rate ?? '—'}
          </span>
          <span style={{ color: 'var(--text3)', fontSize: 12, marginLeft: 4 }}>/day</span>
        </div>
        <span className={`chip ${w.isAvailable !== false ? 'green' : 'red'}`}>
          {w.isAvailable !== false ? 'Available' : 'Busy'}
        </span>
      </div>

      <button className="btn-primary" style={{ width: '100%' }} onClick={onBook}>Book Now</button>
    </div>
  );
}
