import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  Search,
  Filter,
  Truck,
  Globe,
  Package,
  Smartphone,
  Monitor,
  Headphones,
  Watch,
  Battery,
  Cog,
  Cpu,         // Engine-ի փոխարինում
  Wrench,
  Home,
  Lightbulb,
  Palette,
  Gem,
  Diamond,
  Crown,
  Car,
  Zap,         // Generator-ի փոխարինում
  Shirt,
  Heart,
  Pill,
  Microscope,
  Shield,
  Hammer
} from 'lucide-react';

const Buyer = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popularity');

  const categories = useMemo(() => [
    {
      id: 'tech',
      name: t('marketplace.categories.tech'),
      icon: Smartphone,
      color: 'from-blue-500 to-purple-600',
      products: [
        { nameKey: 'laptops', name: t('marketplace.products.laptops'), icon: Monitor, count: 1247 },
        { nameKey: 'phones', name: t('marketplace.products.phones'), icon: Smartphone, count: 2893 },
        { nameKey: 'headphones', name: t('marketplace.products.headphones'), icon: Headphones, count: 892 },
        { nameKey: 'watches', name: t('marketplace.products.watches'), icon: Watch, count: 456 },
        { nameKey: 'bluetooth', name: t('marketplace.products.bluetooth'), icon: Headphones, count: 234 },
        { nameKey: 'batteries', name: t('marketplace.products.batteries'), icon: Battery, count: 567 },
      ]
    },
    {
      id: 'industrial',
      name: t('marketplace.categories.industrial'),
      icon: Cog,
      color: 'from-gray-600 to-gray-800',
      products: [
        { nameKey: 'electrical', name: t('marketplace.products.electrical'), icon: Zap, count: 234 },
        { nameKey: 'generators', name: t('marketplace.products.generators'), icon: Cpu, count: 189 },
        { nameKey: 'manufacturing', name: t('marketplace.products.manufacturing'), icon: Cog, count: 156 },
        { nameKey: 'laser', name: t('marketplace.products.laser'), icon: Wrench, count: 78 },
        { nameKey: 'construction', name: t('marketplace.products.construction'), icon: Wrench, count: 445 },
        { nameKey: 'factory', name: t('marketplace.products.factory'), icon: Cog, count: 267 },
      ]
    },
    {
      id: 'furniture',
      name: t('marketplace.categories.furniture'),
      icon: Home,
      color: 'from-amber-500 to-orange-600',
      products: [
        { nameKey: 'homeFurniture', name: t('marketplace.products.homeFurniture'), icon: Home, count: 1456 },
        { nameKey: 'lighting', name: t('marketplace.products.lighting'), icon: Lightbulb, count: 789 },
        { nameKey: 'led', name: t('marketplace.products.led'), icon: Lightbulb, count: 234 },
        { nameKey: 'lampshades', name: t('marketplace.products.lampshades'), icon: Lightbulb, count: 123 },
        { nameKey: 'decorative', name: t('marketplace.products.decorative'), icon: Palette, count: 567 },
      ]
    },
    {
      id: 'jewelry',
      name: t('marketplace.categories.jewelry'),
      icon: Gem,
      color: 'from-yellow-400 to-yellow-600',
      products: [
        { nameKey: 'jewelryDiamonds', name: t('marketplace.products.jewelryDiamonds'), icon: Diamond, count: 234 },
        { nameKey: 'luxuryWatches', name: t('marketplace.products.luxuryWatches'), icon: Crown, count: 189 },
        { nameKey: 'preciousAccessories', name: t('marketplace.products.preciousAccessories'), icon: Gem, count: 156 },
        { nameKey: 'limitedEdition', name: t('marketplace.products.limitedEdition'), icon: Crown, count: 78 },
      ]
    },
    {
      id: 'automotive',
      name: t('marketplace.categories.automotive'),
      icon: Car,
      color: 'from-red-500 to-red-700',
      products: [
        { nameKey: 'newUsedCars', name: t('marketplace.products.newUsedCars'), icon: Car, count: 456 },
        { nameKey: 'engines', name: t('marketplace.products.engines'), icon: Cpu, count: 789 },
        { nameKey: 'wheels', name: t('marketplace.products.wheels'), icon: Wrench, count: 1234 },
        { nameKey: 'motorcycles', name: t('marketplace.products.motorcycles'), icon: Car, count: 234 },
        { nameKey: 'electricScooters', name: t('marketplace.products.electricScooters'), icon: Car, count: 123 },
      ]
    },
    {
      id: 'fashion',
      name: t('marketplace.categories.fashion'),
      icon: Shirt,
      color: 'from-pink-500 to-rose-600',
      products: [
        { nameKey: 'fashionProducts', name: t('marketplace.products.fashionProducts'), icon: Shirt, count: 3456 },
        { nameKey: 'brandedClothing', name: t('marketplace.products.brandedClothing'), icon: Shirt, count: 2345 },
        { nameKey: 'shoes', name: t('marketplace.products.shoes'), icon: Package, count: 1234 },
        { nameKey: 'bags', name: t('marketplace.products.bags'), icon: Package, count: 567 },
      ]
    },
    {
      id: 'medical',
      name: t('marketplace.categories.medical'),
      icon: Heart,
      color: 'from-green-500 to-emerald-600',
      products: [
        { nameKey: 'medicines', name: t('marketplace.products.medicines'), icon: Pill, count: 1234 },
        { nameKey: 'medicalDevices', name: t('marketplace.products.medicalDevices'), icon: Heart, count: 567 },
        { nameKey: 'labEquipment', name: t('marketplace.products.labEquipment'), icon: Microscope, count: 234 },
        { nameKey: 'vitamins', name: t('marketplace.products.vitamins'), icon: Pill, count: 789 },
        { nameKey: 'medicalPlastics', name: t('marketplace.products.medicalPlastics'), icon: Shield, count: 123 },
        { nameKey: 'protectiveEquipment', name: t('marketplace.products.protectiveEquipment'), icon: Shield, count: 456 },
      ]
    },
    {
      id: 'tools',
      name: t('marketplace.categories.tools'),
      icon: Hammer,
      color: 'from-indigo-500 to-blue-600',
      products: [
        { nameKey: 'drills', name: t('marketplace.products.drills'), icon: Wrench, count: 567 },
        { nameKey: 'powerTools', name: t('marketplace.products.powerTools'), icon: Hammer, count: 789 },
        { nameKey: 'industrialTools', name: t('marketplace.products.industrialTools'), icon: Wrench, count: 234 },
        { nameKey: 'handTools', name: t('marketplace.products.handTools'), icon: Hammer, count: 456 },
      ]
    }
  ], [t, i18n.language]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  // Filter and sort logic
  const filteredCategories = categories
    .filter(cat => {
      if (selectedCategory === 'all') return true;
      return cat.id === selectedCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'popularity':
          // Sort by total product count
          const totalA = a.products.reduce((sum, p) => sum + p.count, 0);
          const totalB = b.products.reduce((sum, p) => sum + p.count, 0);
          return totalB - totalA;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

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
              {t('marketplace.title')}
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              {t('marketplace.subtitle')}
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder={t('marketplace.searchPlaceholder')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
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
          <div className="flex items-center gap-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">{t('marketplace.allCategories')}</option>
              {categories.map(category => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-gray-600">{t('marketplace.sortBy')}</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="popularity">{t('marketplace.popularity')}</option>
              <option value="name">{t('marketplace.nameAsc')}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="container-custom pb-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredCategories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.id}
                variants={itemVariants}
                onClick={() => navigate(`/buyer/category/${category.id}`)}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group overflow-hidden"
              >
                <div className={`h-32 bg-gradient-to-br ${category.color} flex items-center justify-center relative overflow-hidden`}>
                  <Icon className="w-16 h-16 text-white group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300"></div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                    {category.name}
                  </h3>
                  
                  <div className="space-y-2">
                    {category.products
                      .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
                      .slice(0, 3)
                      .map((product, index) => {
                        const ProductIcon = product.icon;
                        return (
                          <div key={index} className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2">
                              <ProductIcon className="w-4 h-4 text-gray-500" />
                              <span className="text-gray-700">{product.name}</span>
                            </div>
                            <span className="text-gray-500">{product.count}</span>
                          </div>
                        );
                      })}
                    
                    {category.products.length > 3 && (
                      <div className="text-sm text-primary-600 font-medium pt-2">
                        {t('marketplace.moreProducts', { count: category.products.length - 3 })}
                      </div>
                    )}
                  </div>
                  
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/buyer/category/${category.id}`);
                    }}
                    className="w-full mt-4 bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors font-medium"
                  >
                    {t('marketplace.browseProducts')}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Logistics Features */}
      <div className="bg-white py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t('marketplace.whyChoose')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('marketplace.whyChooseDesc')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {t('marketplace.globalShipping')}
              </h3>
              <p className="text-gray-600">
                {t('marketplace.globalShippingDesc')}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {t('marketplace.securePackaging')}
              </h3>
              <p className="text-gray-600">
                {t('marketplace.securePackagingDesc')}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {t('marketplace.worldwideReach')}
              </h3>
              <p className="text-gray-600">
                {t('marketplace.worldwideReachDesc')}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Buyer;
