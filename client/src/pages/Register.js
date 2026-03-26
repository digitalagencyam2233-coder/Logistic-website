import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const { t, i18n } = useTranslation();
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    password: '',
    confirmPassword: '',
    language: i18n.language || 'en', // Սկզբնական արժեքը i18n.language-ից
    userType: 'buyer'
  });
  const [loading, setLoading] = useState(false);

  // Ավելացնել useEffect լեզուն թարմացնելու համար
  useEffect(() => {
    setForm(prevForm => ({
      ...prevForm,
      language: i18n.language
    }));
  }, [i18n.language]); // Կախված i18n.language-ից

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    setLoading(true);
    const result = await register(form);
    setLoading(false);
    if (result.success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="section-padding bg-white min-h-screen flex items-center justify-center">
      <form className="card max-w-md w-full space-y-6" onSubmit={handleSubmit}>
        <h1 className="text-3xl font-bold text-secondary-800 mb-2">{t('auth.register.title')}</h1>
        <input className="input-field" type="text" name="firstName" placeholder={t('auth.register.firstName')} value={form.firstName} onChange={handleChange} required />
        <input className="input-field" type="text" name="lastName" placeholder={t('auth.register.lastName')} value={form.lastName} onChange={handleChange} required />
        <input className="input-field" type="email" name="email" placeholder={t('auth.register.email')} value={form.email} onChange={handleChange} required />
        <input className="input-field" type="text" name="phone" placeholder={t('auth.register.phone')} value={form.phone} onChange={handleChange} required />
        <input className="input-field" type="text" name="company" placeholder={t('auth.register.company')} value={form.company} onChange={handleChange} />
        <input className="input-field" type="password" name="password" placeholder={t('auth.register.password')} value={form.password} onChange={handleChange} required />
        <input className="input-field" type="password" name="confirmPassword" placeholder={t('auth.register.confirmPassword')} value={form.confirmPassword} onChange={handleChange} required />
        
        {/* Language Select - այժմ այն կթարմացվի ավտոմատ կերպով */}
        <select className="input-field" name="language" value={form.language} onChange={handleChange} required>
          <option value="en">English</option>
          <option value="ru">Русский</option>
          <option value="am">Հայերեն</option>
        </select>
        
        <select className="input-field" name="userType" value={form.userType} onChange={handleChange} required>
          <option value="">{t('auth.register.userType')}</option>
          <option value="buyer">{t('auth.register.buyer')}</option>
          <option value="seller">{t('auth.register.seller')}</option>
        </select>
        <button className="btn-primary w-full" type="submit" disabled={loading}>
          {loading ? t('common.loading') : t('auth.register.submit')}
        </button>
        <div className="text-center text-sm text-secondary-600">
          {t('auth.register.hasAccount')}{' '}
          <Link to="/login" className="text-primary-600 hover:underline">{t('auth.register.login')}</Link>
        </div>
      </form>
    </div>
  );
};

export default Register;