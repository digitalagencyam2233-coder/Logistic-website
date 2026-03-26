import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import LanguageSwitcher from './LanguageSwitcher';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  X, 
  User, 
  LogOut, 
  Truck, 
  Plane, 
  Ship,
  Globe
} from 'lucide-react';

const Navbar = () => {
  const { t } = useTranslation();
  const { user, logout, isAuthenticated } = useAuth();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navItems = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.drivers'), path: '/drivers' },
    { name: t('nav.marketplace'), path: '/buyer' },
    { name: t('nav.services'), path: '/services' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.contact'), path: '/contact' },
    // { name: t('nav.sell'), path: '/seller'}
  ];

  const serviceItems = [
    { name: 'Air Freight', path: '/services#air', icon: Plane },
    { name: 'Land Transport', path: '/services#land', icon: Truck },
    { name: 'Sea Freight', path: '/services#sea', icon: Ship },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl md:text-2xl font-bold text-gradient">
              Logistick
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors duration-200 ${
                  location.pathname === item.path
                    ? 'text-primary-600'
                    : 'text-secondary-600 hover:text-primary-600'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop Right Side: Auth */}
          <div className="hidden lg:flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
              
                <Link to="/dashboard" className="btn-secondary">
                  <User className="w-4 h-4 mr-2" />
                  {t('nav.dashboard')}
                </Link>
                <button
                  onClick={logout}
                  className="btn-outline"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" className="btn-secondary">
                  {t('nav.login')}
                </Link>
                <Link to="/register" className="btn-primary">
                  {t('nav.register')}
                </Link>
              </>
            )}
          </div>

          {/* Language Switcher (single instance, visible on all sizes) */}
          {/* <div className="ml-2">
            <LanguageSwitcher inline />
          </div> */}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-secondary-100 transition-colors"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-secondary-600" />
            ) : (
              <Menu className="w-6 h-6 text-secondary-600" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-white border-t border-secondary-200"
            >
              <div className="py-4 space-y-4">
                {/* Navigation Items */}
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`block px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      location.pathname === item.path
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-secondary-600 hover:bg-secondary-50'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}

                {/* Services Dropdown */}
                <div className="px-4">
                  <div className="text-sm font-medium text-secondary-600 mb-2">
                    Services
                  </div>
                  <div className="space-y-2 ml-4">
                    {serviceItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          className="flex items-center space-x-2 text-sm text-secondary-600 hover:text-primary-600 transition-colors"
                        >
                          <Icon className="w-4 h-4" />
                          <span>{item.name}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                {/* Auth Buttons */}
                <div className="px-4 pt-4 border-t border-secondary-200">
                  {isAuthenticated ? (
                    <div className="space-y-2">
                      <Link
                        to="/seller"
                        className="flex items-center justify-center w-full btn-outline"
                      >
                        Sell Products
                      </Link>
                      <Link
                        to="/dashboard"
                        className="flex items-center justify-center w-full btn-secondary"
                      >
                        <User className="w-4 h-4 mr-2" />
                        {t('nav.dashboard')}
                      </Link>
                      <button
                        onClick={logout}
                        className="flex items-center justify-center w-full btn-outline"
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        Logout
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Link
                        to="/login"
                        className="flex items-center justify-center w-full btn-secondary"
                      >
                        {t('nav.login')}
                      </Link>
                      <Link
                        to="/register"
                        className="flex items-center justify-center w-full btn-primary"
                      >
                        {t('nav.register')}
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar; 