import React, { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { addDriverReview, getDriverById, getDriverReviews } from '../data/drivers';

const DriverProfile = () => {
  const { id } = useParams();
  const driver = getDriverById(id);
  const [reviews, setReviews] = useState(() => getDriverReviews(id));
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);

  const avgRating = useMemo(() => {
    if (!reviews.length) return driver?.rating ?? 0;
    const r = (reviews.reduce((s, r) => s + Number(r.rating || 0), 0) / reviews.length);
    return Math.round((r + (driver?.rating ?? 0)) / 2 * 10) / 10;
  }, [reviews, driver]);

  if (!driver) {
    return (
      <div className="container-custom py-10">
        <div className="card p-6">Driver not found.</div>
      </div>
    );
  }

  function submitReview(e) {
    e.preventDefault();
    if (!name || !comment) return;
    const updated = addDriverReview(id, { name, comment, rating: Number(rating) });
    setReviews(updated);
    setName('');
    setComment('');
    setRating(5);
  }

  return (
    <div className="container-custom py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold">{driver.name}</h1>
              <div className="text-secondary-600">{driver.city}, {driver.country}</div>
            </div>
            <div className="text-right">
              <div className="text-lg">⭐ {avgRating.toFixed(1)}</div>
              <div className="text-xs text-secondary-600">{driver.tripsCompleted} trips</div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            <div className="badge">{driver.vehicleType}</div>
            <div className="badge">{driver.truckType}</div>
            <div>Capacity: {driver.capacityTons}t</div>
            <div>Max distance: {driver.maxDistanceKm}km</div>
            <div>Pay: ${driver.payPerKm}/km</div>
            <div>Languages: {driver.languages.join(', ')}</div>
          </div>

          <div className="mt-8">
            <h2 className="text-lg font-semibold mb-3">Performance</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="stat">
                <div className="stat-title">Trips</div>
                <div className="stat-value">{driver.tripsCompleted}</div>
              </div>
              <div className="stat">
                <div className="stat-title">Rating</div>
                <div className="stat-value">{avgRating.toFixed(1)}</div>
              </div>
              <div className="stat">
                <div className="stat-title">Capacity</div>
                <div className="stat-value">{driver.capacityTons}t</div>
              </div>
              <div className="stat">
                <div className="stat-title">Max km</div>
                <div className="stat-value">{driver.maxDistanceKm}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-lg font-semibold mb-3">Write a review</h2>
          <form onSubmit={submitReview} className="space-y-3">
            <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Your name" className="input w-full" />
            <select value={rating} onChange={(e)=>setRating(e.target.value)} className="input w-full">
              {[5,4,3,2,1].map(r => <option key={r} value={r}>{r} stars</option>)}
            </select>
            <textarea value={comment} onChange={(e)=>setComment(e.target.value)} placeholder="Your comment" className="input w-full h-24" />
            <button type="submit" className="btn-primary w-full">Submit</button>
          </form>

          <h3 className="text-md font-semibold mt-6 mb-2">Recent reviews</h3>
          <div className="space-y-3 max-h-80 overflow-auto pr-2">
            {reviews.length === 0 && <div className="text-secondary-600 text-sm">No reviews yet.</div>}
            {reviews.map(r => (
              <div key={r.id} className="p-3 rounded-lg border border-secondary-200">
                <div className="flex items-center justify-between">
                  <div className="font-medium">{r.name}</div>
                  <div className="text-sm">⭐ {Number(r.rating).toFixed(1)}</div>
                </div>
                <div className="text-secondary-700 text-sm mt-1">{r.comment}</div>
                <div className="text-secondary-500 text-xs mt-1">{new Date(r.createdAt).toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverProfile;


