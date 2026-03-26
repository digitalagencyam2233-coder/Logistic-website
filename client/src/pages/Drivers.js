import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Search, Filter, Truck, MapPin, Star } from 'lucide-react';
import { getAllDrivers } from '../data/drivers';

const allDrivers = getAllDrivers();

const unique = (arr) => Array.from(new Set(arr)).filter(Boolean);

const Drivers = () => {
  const { t, i18n } = useTranslation();
  const [query, setQuery] = useState('');
  const [vehicleType, setVehicleType] = useState('');
  const [truckType, setTruckType] = useState('');
  const [minTons, setMinTons] = useState('');
  const [minKm, setMinKm] = useState('');
  const [maxPay, setMaxPay] = useState('');
  const [city, setCity] = useState('');

  const vehicleTypes = useMemo(() => unique(allDrivers.map(d => d.vehicleType)), []);
  const truckTypes = useMemo(() => unique(allDrivers.map(d => d.truckType)), []);
  const cities = useMemo(() => unique(allDrivers.map(d => d.city)), []);

  // Helper function to translate language codes
  const translateLanguage = useMemo(() => {
    const langMap = {
      'en': i18n.language === 'am' ? 'Անգլերեն' : i18n.language === 'ru' ? 'Английский' : 'English',
      'ru': i18n.language === 'am' ? 'Ռուսերեն' : i18n.language === 'ru' ? 'Русский' : 'Russian',
      'am': i18n.language === 'am' ? 'Հայերեն' : i18n.language === 'ru' ? 'Армянский' : 'Armenian'
    };
    return (langCode) => langMap[langCode] || langCode;
  }, [i18n.language]);

  const filtered = useMemo(() => {
    return allDrivers.filter(d => {
      const matchesQuery = query
        ? d.name.toLowerCase().includes(query.toLowerCase()) ||
          d.city.toLowerCase().includes(query.toLowerCase()) ||
          d.country.toLowerCase().includes(query.toLowerCase())
        : true;
      const matchesVehicle = vehicleType ? d.vehicleType === vehicleType : true;
      const matchesTruck = truckType ? d.truckType === truckType : true;
      const matchesCity = city ? d.city === city : true;
      const matchesTons = minTons ? d.capacityTons >= Number(minTons) : true;
      const matchesKm = minKm ? d.maxDistanceKm >= Number(minKm) : true;
      const matchesPay = maxPay ? d.payPerKm <= Number(maxPay) : true;
      return (
        matchesQuery && matchesVehicle && matchesTruck && matchesCity &&
        matchesTons && matchesKm && matchesPay
      );
    });
  }, [query, vehicleType, truckType, minTons, minKm, maxPay, city]);

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Header Section */}
      <div className="bg-white shadow-sm">
        <div className="container-custom py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {t('drivers.title')}
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              {t('drivers.subtitle')}
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder={t('drivers.searchPlaceholder')}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent text-lg"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Filters */}
      <div className="container-custom py-6">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto">
            <Filter className="w-5 h-5 text-gray-600" />
            <select
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
              className="border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">{t('drivers.allVehicleTypes')}</option>
              {vehicleTypes.map(v => <option key={v} value={v}>{v}</option>)}
            </select>
            <select
              value={truckType}
              onChange={(e) => setTruckType(e.target.value)}
              className="border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">{t('drivers.allTruckTypes')}</option>
              {truckTypes.map(v => <option key={v} value={v}>{v}</option>)}
            </select>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">{t('drivers.allCities')}</option>
              {cities.map(v => <option key={v} value={v}>{v}</option>)}
            </select>
          </div>
          
          {/* Advanced Filters */}
          <div className="flex items-center gap-2 flex-wrap">
            <input
              type="number"
              min="0"
              value={minTons}
              onChange={(e) => setMinTons(e.target.value)}
              placeholder={t('drivers.minTonsPlaceholder')}
              className="border border-gray-200 rounded-lg px-3 py-2 w-28 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <input
              type="number"
              min="0"
              value={minKm}
              onChange={(e) => setMinKm(e.target.value)}
              placeholder={t('drivers.minKmPlaceholder')}
              className="border border-gray-200 rounded-lg px-3 py-2 w-28 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <input
              type="number"
              min="0"
              step="0.1"
              value={maxPay}
              onChange={(e) => setMaxPay(e.target.value)}
              placeholder={t('drivers.maxPayPlaceholder')}
              className="border border-gray-200 rounded-lg px-3 py-2 w-32 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Drivers Grid */}
      <div className="container-custom pb-16">
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Truck className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-xl text-gray-600">{t('drivers.noDriversFound')}</p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((d, index) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-1">{d.name}</h3>
                      <div className="flex items-center text-gray-600 text-sm">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span>{d.city}, {d.country}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center text-yellow-500 mb-1">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="ml-1 text-sm font-semibold">{d.rating.toFixed(1)}</span>
                      </div>
                      <div className="text-xs text-gray-500">{d.tripsCompleted} {t('drivers.trips')}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-gray-50 rounded-lg px-3 py-2">
                      <div className="text-xs text-gray-500 mb-1">{t('drivers.vehicleType')}</div>
                      <div className="text-sm font-medium text-gray-900">{d.vehicleType}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg px-3 py-2">
                      <div className="text-xs text-gray-500 mb-1">{t('drivers.truckType')}</div>
                      <div className="text-sm font-medium text-gray-900">{d.truckType}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg px-3 py-2">
                      <div className="text-xs text-gray-500 mb-1">{t('drivers.capacity')}</div>
                      <div className="text-sm font-medium text-gray-900">{d.capacityTons}{t('drivers.ton')}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg px-3 py-2">
                      <div className="text-xs text-gray-500 mb-1">{t('drivers.maxDistance')}</div>
                      <div className="text-sm font-medium text-gray-900">{d.maxDistanceKm}{t('drivers.km')}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg px-3 py-2">
                      <div className="text-xs text-gray-500 mb-1">{t('drivers.payPerKm')}</div>
                      <div className="text-sm font-medium text-gray-900">${d.payPerKm}/{t('drivers.km')}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg px-3 py-2">
                      <div className="text-xs text-gray-500 mb-1">{t('drivers.languages')}</div>
                      <div className="text-sm font-medium text-gray-900">{d.languages.map(lang => translateLanguage(lang)).join(', ')}</div>
                    </div>
                  </div>

                  <Link
                    to={`/drivers/${d.id}`}
                    className="w-full bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors font-medium text-center block"
                  >
                    {t('drivers.view')}
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default Drivers;


