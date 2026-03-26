import React from 'react';
import { useTranslation } from 'react-i18next';
// import qrImage from './qrImage.jpg';

const Contact = () => {
  const { t } = useTranslation();

  return (
    <div className="section-padding bg-white min-h-screen relative">
      <div className="container-custom max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-secondary-800 mb-6">{t('contact.title')}</h1>
        <h2 className="text-xl text-secondary-600 mb-4">{t('contact.subtitle')}</h2>

        <form className="space-y-4">
          <input className="input-field" type="text" placeholder={t('contact.form.name')} required />
          <input className="input-field" type="email" placeholder={t('contact.form.email')} required />
          <input className="input-field" type="text" placeholder={t('contact.form.phone')} />
          <input className="input-field" type="text" placeholder={t('contact.form.subject')} required />
          <textarea className="input-field" placeholder={t('contact.form.message')} rows={5} required />
          <button className="btn-primary w-full" type="submit">{t('contact.form.submit')}</button>
        </form>

        <div className="mt-8 text-secondary-700 space-y-2">
          <div><strong>{t('contact.info.address')}:</strong> MKRTCHYAN Logistics Company, Yerevan, Armenia</div>
          <div><strong>{t('contact.info.phone')}:</strong> +374 99 303445</div>
          <div><strong>{t('contact.info.email')}:</strong> gor.mkrtchyan1@icloud.com</div>
          <div><strong>{t('contact.info.hours')}:</strong> 09:00 - 18:00 (Mon-Fri)</div>
        </div>

        {/* ✅ QR կոդը — աջ կողմում ֆիքսված դիրքով */}
        {/* <div className="absolute top-1/2 right-20 -translate-y-1/2 text-center">
    
          <img
            src={qrImage}
            alt="QR Code"
            className="w-80 h-80 rounded-xl shadow-md border border-gray-200"
          />
        </div> */}
      </div>
    </div>
  );
};

export default Contact;
