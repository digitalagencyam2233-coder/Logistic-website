// Static drivers dataset for the static site functionality.
// Reviews and registrations are persisted in localStorage at runtime.

export const DRIVERS = [
  {
    id: 'drv-001',
    name: 'Abel Tesfaye',
    country: 'Ethiopia',
    city: 'Addis Ababa',
    vehicleType: 'Truck',
    truckType: 'Flatbed',
    capacityTons: 20,
    maxDistanceKm: 1500,
    payPerKm: 1.2,
    languages: ['am', 'en'],
    rating: 4.6,
    tripsCompleted: 182,
  },
  {
    id: 'drv-002',
    name: 'Selamawit Bekele',
    country: 'Ethiopia',
    city: 'Dire Dawa',
    vehicleType: 'Truck',
    truckType: 'Refrigerated',
    capacityTons: 12,
    maxDistanceKm: 900,
    payPerKm: 1.5,
    languages: ['am'],
    rating: 4.8,
    tripsCompleted: 240,
  },
  {
    id: 'drv-003',
    name: 'Mulugeta Alemu',
    country: 'Kenya',
    city: 'Nairobi',
    vehicleType: 'Truck',
    truckType: 'Tanker',
    capacityTons: 28,
    maxDistanceKm: 2200,
    payPerKm: 1.8,
    languages: ['en'],
    rating: 4.3,
    tripsCompleted: 120,
  },
  {
    id: 'drv-004',
    name: 'Alem Tsegaye',
    country: 'Ethiopia',
    city: 'Mekelle',
    vehicleType: 'Truck',
    truckType: 'Box Truck',
    capacityTons: 8,
    maxDistanceKm: 700,
    payPerKm: 0.9,
    languages: ['am'],
    rating: 4.1,
    tripsCompleted: 96,
  },
  {
    id: 'drv-005',
    name: 'Samuel Nkurunziza',
    country: 'Rwanda',
    city: 'Kigali',
    vehicleType: 'Truck',
    truckType: 'Container',
    capacityTons: 24,
    maxDistanceKm: 1800,
    payPerKm: 1.4,
    languages: ['en'],
    rating: 4.7,
    tripsCompleted: 210,
  },
  // ... add more sample drivers up to ~20 to keep list realistic
  {
    id: 'drv-006', name: 'Hanna Kassa', country: 'Ethiopia', city: 'Hawassa', vehicleType: 'Truck', truckType: 'Flatbed', capacityTons: 18, maxDistanceKm: 1200, payPerKm: 1.1, languages: ['am', 'en'], rating: 4.5, tripsCompleted: 155,
  },
  {
    id: 'drv-007', name: 'Yonas Adugna', country: 'Ethiopia', city: 'Bahir Dar', vehicleType: 'Truck', truckType: 'Lowboy', capacityTons: 32, maxDistanceKm: 1600, payPerKm: 2.1, languages: ['am'], rating: 4.0, tripsCompleted: 88,
  },
  {
    id: 'drv-008', name: 'Joseph Mwangi', country: 'Kenya', city: 'Mombasa', vehicleType: 'Truck', truckType: 'Container', capacityTons: 22, maxDistanceKm: 2000, payPerKm: 1.6, languages: ['en'], rating: 4.2, tripsCompleted: 130,
  },
  {
    id: 'drv-009', name: 'Aida Mohammed', country: 'Ethiopia', city: 'Adama', vehicleType: 'Truck', truckType: 'Refrigerated', capacityTons: 10, maxDistanceKm: 800, payPerKm: 1.3, languages: ['am'], rating: 4.9, tripsCompleted: 265,
  },
  {
    id: 'drv-010', name: 'Nahom Getachew', country: 'Ethiopia', city: 'Gondar', vehicleType: 'Truck', truckType: 'Tanker', capacityTons: 26, maxDistanceKm: 1400, payPerKm: 1.7, languages: ['am'], rating: 3.9, tripsCompleted: 70,
  },
  {
    id: 'drv-011', name: 'Lilian Achieng', country: 'Kenya', city: 'Nakuru', vehicleType: 'Truck', truckType: 'Box Truck', capacityTons: 6, maxDistanceKm: 600, payPerKm: 0.8, languages: ['en'], rating: 4.4, tripsCompleted: 102,
  },
  {
    id: 'drv-012', name: 'Bereket Yilma', country: 'Ethiopia', city: 'Jimma', vehicleType: 'Truck', truckType: 'Flatbed', capacityTons: 16, maxDistanceKm: 1100, payPerKm: 1.0, languages: ['am'], rating: 4.2, tripsCompleted: 118,
  },
  {
    id: 'drv-013', name: 'Ruth Gebre', country: 'Ethiopia', city: 'Debre Markos', vehicleType: 'Truck', truckType: 'Lowboy', capacityTons: 30, maxDistanceKm: 1700, payPerKm: 2.0, languages: ['am', 'en'], rating: 4.6, tripsCompleted: 175,
  },
  {
    id: 'drv-014', name: 'Dawit Fikadu', country: 'Ethiopia', city: 'Shashemene', vehicleType: 'Truck', truckType: 'Container', capacityTons: 20, maxDistanceKm: 1500, payPerKm: 1.3, languages: ['am'], rating: 4.1, tripsCompleted: 97,
  },
  {
    id: 'drv-015', name: 'Kidist Alem', country: 'Ethiopia', city: 'Harar', vehicleType: 'Truck', truckType: 'Refrigerated', capacityTons: 14, maxDistanceKm: 900, payPerKm: 1.4, languages: ['am'], rating: 4.8, tripsCompleted: 220,
  },
  {
    id: 'drv-016', name: 'Muluken Abate', country: 'Ethiopia', city: 'Addis Ababa', vehicleType: 'Truck', truckType: 'Tanker', capacityTons: 25, maxDistanceKm: 1300, payPerKm: 1.6, languages: ['am'], rating: 4.0, tripsCompleted: 92,
  },
  {
    id: 'drv-017', name: 'Tesfanesh Lemma', country: 'Ethiopia', city: 'Adigrat', vehicleType: 'Truck', truckType: 'Box Truck', capacityTons: 7, maxDistanceKm: 500, payPerKm: 0.85, languages: ['am'], rating: 4.3, tripsCompleted: 111,
  },
  {
    id: 'drv-018', name: 'John Kamau', country: 'Kenya', city: 'Eldoret', vehicleType: 'Truck', truckType: 'Flatbed', capacityTons: 18, maxDistanceKm: 1200, payPerKm: 1.2, languages: ['en'], rating: 4.2, tripsCompleted: 125,
  },
  {
    id: 'drv-019', name: 'Meron Tadesse', country: 'Ethiopia', city: 'Axum', vehicleType: 'Truck', truckType: 'Container', capacityTons: 21, maxDistanceKm: 1600, payPerKm: 1.45, languages: ['am'], rating: 4.7, tripsCompleted: 205,
  },
  {
    id: 'drv-020', name: 'Getahun Haile', country: 'Ethiopia', city: 'Debre Birhan', vehicleType: 'Truck', truckType: 'Lowboy', capacityTons: 34, maxDistanceKm: 1800, payPerKm: 2.2, languages: ['am'], rating: 4.1, tripsCompleted: 99,
  },
];

export function getDriverById(id) {
  return DRIVERS.find((d) => d.id === id);
}

export function getAllDrivers() {
  return DRIVERS;
}

export function getDriverReviews(id) {
  const key = `driver_reviews_${id}`;
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : [];
}

export function addDriverReview(id, review) {
  const key = `driver_reviews_${id}`;
  const existing = getDriverReviews(id);
  const updated = [
    {
      id: `${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...review,
    },
    ...existing,
  ];
  localStorage.setItem(key, JSON.stringify(updated));
  return updated;
}

export function saveDriverRegistration(data) {
  const key = 'driver_registrations';
  const raw = localStorage.getItem(key);
  const list = raw ? JSON.parse(raw) : [];
  const entry = { id: `reg-${Date.now()}`, createdAt: new Date().toISOString(), ...data };
  list.unshift(entry);
  localStorage.setItem(key, JSON.stringify(list));
  return entry;
}


