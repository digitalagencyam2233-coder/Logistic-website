import React from 'react';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="bg-secondary-900 text-white py-8 mt-16">
      <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <div className="font-bold text-lg mb-2">Logistick</div>
          <div className="text-secondary-200 text-sm mb-2">{t('footer.description')}</div>
          <div className="text-secondary-400 text-xs">{t('footer.copyright')}</div>
        </div>
        <div className="flex flex-col md:flex-row gap-4 text-sm">
          <a href="/services" className="hover:underline">{t('footer.services')}</a>
          <a href="/contact" className="hover:underline">{t('footer.contact')}</a>
          <a href="#" className="hover:underline">{t('footer.privacy')}</a>
          <a href="#" className="hover:underline">{t('footer.terms')}</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 