import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const Quote = () => {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: '',
    origin: '',
    destination: '',
    cargoType: '',
    weight: '',
    dimensions: '',
    specialRequirements: '',
    language: t('nav.home') // default to current language
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Here you would send the form to the backend
  };

  return (
    <div className="section-padding bg-white min-h-screen flex items-center justify-center">
      <form className="card max-w-lg w-full space-y-6" onSubmit={handleSubmit}>
        <h1 className="text-3xl font-bold text-secondary-800 mb-2">{t('quote.title')}</h1>
        <input className="input-field" type="text" name="name" placeholder={t('contact.form.name')} value={form.name} onChange={handleChange} required />
        <input className="input-field" type="email" name="email" placeholder={t('contact.form.email')} value={form.email} onChange={handleChange} required />
        <input className="input-field" type="text" name="phone" placeholder={t('contact.form.phone')} value={form.phone} onChange={handleChange} required />
        <select className="input-field" name="serviceType" value={form.serviceType} onChange={handleChange} required>
          <option value="">{t('quote.form.serviceType')}</option>
          <option value="air">{t('services.air.title')}</option>
          <option value="land">{t('services.land.title')}</option>
          <option value="sea">{t('services.sea.title')}</option>
        </select>
        <input className="input-field" type="text" name="origin" placeholder={t('quote.form.origin')} value={form.origin} onChange={handleChange} required />
        <input className="input-field" type="text" name="destination" placeholder={t('quote.form.destination')} value={form.destination} onChange={handleChange} required />
        <input className="input-field" type="text" name="cargoType" placeholder={t('quote.form.cargoType')} value={form.cargoType} onChange={handleChange} required />
        <input className="input-field" type="number" name="weight" placeholder={t('quote.form.weight')} value={form.weight} onChange={handleChange} required />
        <input className="input-field" type="text" name="dimensions" placeholder={t('quote.form.dimensions')} value={form.dimensions} onChange={handleChange} />
        <textarea className="input-field" name="specialRequirements" placeholder={t('quote.form.specialRequirements')} value={form.specialRequirements} onChange={handleChange} rows={3} />
        <button className="btn-primary w-full" type="submit">{t('quote.form.submit')}</button>
        {submitted && <div className="text-green-600 text-center mt-2">Thank you! We will contact you soon.</div>}
      </form>
    </div>
  );
};

export default Quote; 