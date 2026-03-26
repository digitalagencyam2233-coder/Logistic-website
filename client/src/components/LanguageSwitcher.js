import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, ChevronDown } from 'lucide-react';

const LanguageSwitcher = ({ inline = false }) => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'am', name: 'Հայերեն', flag: '🇦🇲' },

  ];

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  const handleLanguageChange = async (languageCode) => {
    try {
      await i18n.changeLanguage(languageCode);
      setIsOpen(false);
      // Update document language attribute
      document.documentElement.lang = languageCode;
      // Trigger a custom event to notify other components
      window.dispatchEvent(new Event('languageChanged'));
    } catch (error) {
      console.error('Error changing language:', error);
    }
  };

  return (
    <div className={`${inline ? '' : 'fixed top-4 right-4 z-50'}`}>
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-2 bg-white rounded-lg shadow-lg px-3 py-2 hover:shadow-xl transition-shadow duration-200 border border-secondary-200"
        >
          <Globe className="w-4 h-4 text-secondary-600" />
          <span className="text-lg">{currentLanguage.flag}</span>
          <span className="text-sm font-medium text-secondary-700 hidden sm:block">
            {currentLanguage.code.toUpperCase()}
          </span>
          <ChevronDown className={`w-4 h-4 text-secondary-600 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full right-0 mt-2 bg-white rounded-lg shadow-xl border border-secondary-200 min-w-[160px] z-50"
            >
              {languages.map((language) => (
                <button
                  key={language.code}
                  onClick={() => handleLanguageChange(language.code)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-secondary-50 transition-colors duration-200 first:rounded-t-lg last:rounded-b-lg ${
                    i18n.language === language.code ? 'bg-primary-50 text-primary-600' : 'text-secondary-700'
                  }`}
                >
                  <span className="text-lg">{language.flag}</span>
                  <span className="text-sm font-medium">{language.name}</span>
                  {i18n.language === language.code && (
                    <div className="ml-auto w-2 h-2 bg-primary-600 rounded-full"></div>
                  )}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Backdrop */}
      {!inline && (
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
          )}
        </AnimatePresence>
      )}
    </div>
  );
};

export default LanguageSwitcher; 