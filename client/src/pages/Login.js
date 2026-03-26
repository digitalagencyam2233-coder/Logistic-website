import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const { t } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await login(form.email, form.password);
    setLoading(false);
    if (result.success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="section-padding bg-white min-h-screen flex items-center justify-center">
      <form className="card max-w-md w-full space-y-6" onSubmit={handleSubmit}>
        <h1 className="text-3xl font-bold text-secondary-800 mb-2">{t('auth.login.title')}</h1>
        <input
          className="input-field"
          type="email"
          name="email"
          placeholder={t('auth.login.email')}
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          className="input-field"
          type="password"
          name="password"
          placeholder={t('auth.login.password')}
          value={form.password}
          onChange={handleChange}
          required
        />
        <button className="btn-primary w-full" type="submit" disabled={loading}>
          {loading ? t('common.loading') : t('auth.login.submit')}
        </button>
        <div className="text-center text-sm text-secondary-600">
          {t('auth.login.noAccount')}{' '}
          <Link to="/register" className="text-primary-600 hover:underline">{t('auth.login.register')}</Link>
        </div>
      </form>
    </div>
  );
};

export default Login; 