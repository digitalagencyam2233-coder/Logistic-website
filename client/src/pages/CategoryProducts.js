import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  Search,
  Filter,
  ArrowLeft,
  Smartphone,
  Monitor,
  Headphones,
  Watch,
  Battery,
  Cog,
  Cpu,
  Wrench,
  Home,
  Lightbulb,
  Palette,
  Gem,
  Diamond,
  Crown,
  Car,
  Zap,
  Shirt,
  Heart,
  Pill,
  Microscope,
  Shield,
  Hammer,
  Package
} from 'lucide-react';

const CategoryProducts = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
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

  const category = categories.find(cat => cat.id === categoryId);

  if (!category) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Category Not Found</h1>
          <button
            onClick={() => navigate('/buyer')}
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            ← Back to Marketplace
          </button>
        </div>
      </div>
    );
  }

  const Icon = category.icon;

  // Filter and sort products
  const filteredProducts = category.products
    .filter(product => 
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'popularity':
          return b.count - a.count;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'count':
          return b.count - a.count;
        default:
          return 0;
      }
    });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Header Section */}
      <div className="bg-white shadow-sm">
        <div className="container-custom py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <button
              onClick={() => navigate('/buyer')}
              className="flex items-center gap-2 text-gray-600 hover:text-primary-600 mb-6 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>{t('marketplace.backToMarketplace') || 'Back to Marketplace'}</span>
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center`}>
                <Icon className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                  {category.name}
                </h1>
                <p className="text-gray-600 mt-1">
                  {filteredProducts.length} {t('marketplace.productsAvailable') || 'products available'}
                </p>
              </div>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder={t('marketplace.searchPlaceholder')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Filters */}
      <div className="container-custom py-6">
        <div className="flex items-center gap-4">
          <Filter className="w-5 h-5 text-gray-600" />
          <span className="text-gray-600">{t('marketplace.sortBy')}</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="popularity">{t('marketplace.popularity')}</option>
            <option value="name">{t('marketplace.nameAsc')}</option>
            <option value="count">{t('marketplace.countDesc') || 'Count (High to Low)'}</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container-custom pb-16">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {t('marketplace.noProductsFound') || 'No products found'}
            </h3>
            <p className="text-gray-600">
              {t('marketplace.tryDifferentSearch') || 'Try adjusting your search terms'}
            </p>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredProducts.map((product, index) => {
              const ProductIcon = product.icon;
              return (
                <motion.div
                  key={product.nameKey}
                  variants={itemVariants}
                  className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                        <ProductIcon className="w-6 h-6 text-gray-600 group-hover:text-primary-600 transition-colors" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                          {product.name}
                        </h3>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <span className="text-sm text-gray-500">
                        {t('marketplace.available') || 'Available'}
                      </span>
                      <span className="text-lg font-bold text-primary-600">
                        {product.count}
                      </span>
                    </div>

                    <button className="w-full mt-4 bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors font-medium">
                      {t('marketplace.viewProducts') || 'View Products'}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CategoryProducts;

