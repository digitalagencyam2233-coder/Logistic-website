import React, { useState } from 'react';
import { saveDriverRegistration } from '../data/drivers';

const steps = ['Account', 'Vehicle', 'Capacity', 'Review'];

const DriverRegister = () => {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    name: '', email: '', phone: '',
    vehicleType: 'Truck', truckType: 'Flatbed',
    capacityTons: '', maxDistanceKm: '', payPerKm: '',
  });
  const [savedId, setSavedId] = useState(null);

  function next() {
    if (step < steps.length - 1) setStep(step + 1);
  }
  function prev() {
    if (step > 0) setStep(step - 1);
  }
  function update(field, value) {
    setData(prev => ({ ...prev, [field]: value }));
  }
  function submit() {
    const entry = saveDriverRegistration(data);
    setSavedId(entry.id);
    setStep(steps.length - 1);
  }

  return (
    <div className="container-custom py-8">
      <div className="max-w-2xl mx-auto card p-6">
        <h1 className="text-2xl font-bold mb-4">Driver Registration</h1>

        <div className="flex items-center justify-between mb-6">
          {steps.map((s, i) => (
            <div key={s} className={`flex-1 text-center text-sm ${i === step ? 'text-primary-600 font-semibold' : 'text-secondary-600'}`}>
              {i+1}. {s}
            </div>
          ))}
        </div>

        {step === 0 && (
          <div className="space-y-3">
            <input className="input w-full" placeholder="Full name" value={data.name} onChange={(e)=>update('name', e.target.value)} />
            <input className="input w-full" placeholder="Email" value={data.email} onChange={(e)=>update('email', e.target.value)} />
            <input className="input w-full" placeholder="Phone" value={data.phone} onChange={(e)=>update('phone', e.target.value)} />
          </div>
        )}

        {step === 1 && (
          <div className="space-y-3">
            <select className="input w-full" value={data.vehicleType} onChange={(e)=>update('vehicleType', e.target.value)}>
              <option>Truck</option>
              <option>Van</option>
            </select>
            <select className="input w-full" value={data.truckType} onChange={(e)=>update('truckType', e.target.value)}>
              <option>Flatbed</option>
              <option>Refrigerated</option>
              <option>Tanker</option>
              <option>Box Truck</option>
              <option>Container</option>
              <option>Lowboy</option>
            </select>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3">
            <input type="number" className="input w-full" placeholder="Capacity (tons)" value={data.capacityTons} onChange={(e)=>update('capacityTons', e.target.value)} />
            <input type="number" className="input w-full" placeholder="Max distance (km)" value={data.maxDistanceKm} onChange={(e)=>update('maxDistanceKm', e.target.value)} />
            <input type="number" className="input w-full" placeholder="Expected pay ($/km)" value={data.payPerKm} onChange={(e)=>update('payPerKm', e.target.value)} />
          </div>
        )}

        {step === 3 && (
          <div className="space-y-2">
            {!savedId ? (
              <>
                <div className="text-secondary-700">Review your details then submit.</div>
                <div className="p-3 rounded border border-secondary-200 text-sm">
                  <div><strong>Name:</strong> {data.name}</div>
                  <div><strong>Email:</strong> {data.email}</div>
                  <div><strong>Phone:</strong> {data.phone}</div>
                  <div><strong>Vehicle:</strong> {data.vehicleType} / {data.truckType}</div>
                  <div><strong>Capacity:</strong> {data.capacityTons} t</div>
                  <div><strong>Max distance:</strong> {data.maxDistanceKm} km</div>
                  <div><strong>Pay:</strong> ${data.payPerKm}/km</div>
                </div>
              </>
            ) : (
              <div className="p-3 rounded border border-green-300 bg-green-50 text-green-700">
                Registration submitted! Reference: {savedId}
              </div>
            )}
          </div>
        )}

        <div className="mt-6 flex items-center justify-between">
          <button className="btn-outline" onClick={prev} disabled={step===0}>Back</button>
          {step < 3 && <button className="btn-primary" onClick={next}>Next</button>}
          {step === 3 && !savedId && <button className="btn-secondary" onClick={submit}>Submit</button>}
        </div>
      </div>
    </div>
  );
};

export default DriverRegister;


