import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LanguageSwitcher from './components/LanguageSwitcher';
import LoadingSpinner from './components/LoadingSpinner';
import ChatBot from './components/ChatBot';


// Pages
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Quote from './pages/Quote';
import Buyer from './pages/Buyer';
import CategoryProducts from './pages/CategoryProducts';
import SellerDashboard from './pages/SellerDashboard';
import Drivers from './pages/Drivers';
import DriverProfile from './pages/DriverProfile';
import DriverRegister from './pages/DriverRegister';

// Context
import { AuthProvider } from './context/AuthContext';

//Managers

import Managers from './pages/managers';

function App() {
  const { i18n } = useTranslation();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Set document direction for RTL languages if needed
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-primary flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center">
              <span className="text-white text-xl font-bold">L</span>
            </div>
          </div>
          <h2 className="text-white text-2xl font-bold mb-2">Logistick</h2>
          <LoadingSpinner size="lg" text="Loading your dashboard..." className="text-white" />
        </motion.div>
      </div>
    );
  }

  return (
    <AuthProvider>
      <div className="min-h-screen bg-white" key={i18n.language}>
        <Navbar />
        <LanguageSwitcher />
        <ChatBot />
        
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/quote" element={<Quote />} />
            <Route path="/buyer" element={<Buyer />} />
            <Route path="/buyer/category/:categoryId" element={<CategoryProducts />} />
            <Route path="/seller" element={<SellerDashboard />} />
            <Route path="/drivers" element={<Drivers />} />
            <Route path="/drivers/:id" element={<DriverProfile />} />
            <Route path="/drivers/register" element={<DriverRegister />} />
            <Route path="/pages/managers" element={<Managers />} />
          </Routes>
        </AnimatePresence>
        
        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App; 