import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { 
  Package, 
  Truck, 
  DollarSign, 
  Users, 
  FileText, 
  Settings,
  ShoppingCart,
  Store,
  TrendingUp,
  Calendar,
  Clock,
  CheckCircle,
  ArrowUpRight,
  Eye
} from 'lucide-react';
import ShipmentTracker from '../components/ShipmentTracker';

const Dashboard = () => {
  const { user } = useAuth();
  const { t } = useTranslation();
  const [selectedTrackingNumber, setSelectedTrackingNumber] = useState(null);

  const BuyerDashboard = () => (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <div className="card-elevated">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-primary-100 rounded-xl">
                <ShoppingCart className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-secondary-800">{t('dashboard.buyer.myOrders')}</h3>
            </div>
            <div className="flex items-center space-x-1 text-success-600">
              <ArrowUpRight className="w-4 h-4" />
              <span className="text-sm font-medium">+12%</span>
            </div>
          </div>
          <div className="text-3xl font-bold text-secondary-800 mb-2">12</div>
          <p className="text-secondary-600 text-sm">{t('dashboard.buyer.activeShipments')}</p>
        </div>

        <div className="card-elevated">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-success-100 rounded-xl">
                <Truck className="w-6 h-6 text-success-600" />
              </div>
              <h3 className="text-lg font-semibold text-secondary-800">{t('dashboard.buyer.inTransit')}</h3>
            </div>
            <div className="flex items-center space-x-1 text-success-600">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-medium">Live</span>
            </div>
          </div>
          <div className="text-3xl font-bold text-secondary-800 mb-2">5</div>
          <p className="text-secondary-600 text-sm">{t('dashboard.buyer.currentDeliveries')}</p>
        </div>

        <div className="card-elevated">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-accent-100 rounded-xl">
                <DollarSign className="w-6 h-6 text-accent-600" />
              </div>
              <h3 className="text-lg font-semibold text-secondary-800">{t('dashboard.buyer.totalSpent')}</h3>
            </div>
            <div className="flex items-center space-x-1 text-success-600">
              <ArrowUpRight className="w-4 h-4" />
              <span className="text-sm font-medium">+8.2%</span>
            </div>
          </div>
          <div className="text-3xl font-bold text-secondary-800 mb-2">$24,500</div>
          <p className="text-secondary-600 text-sm">{t('dashboard.buyer.thisMonth')}</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card"
      >
        <h3 className="text-xl font-semibold mb-4">{t('dashboard.buyer.recentShipments')}</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-success-50 to-success-100 rounded-xl border border-success-200">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-success-500 rounded-lg">
                <Truck className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="font-semibold text-secondary-800">Electronics from China</div>
                <div className="text-sm text-secondary-600">{t('dashboard.buyer.tracking', { tracking: 'TRK123456' })}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="status-badge status-success mb-1">
                <CheckCircle className="w-3 h-3 mr-1" />
                {t('dashboard.buyer.inTransit')}
              </div>
              <div className="text-xs text-secondary-500">{t('dashboard.buyer.eta', { days: 3 })}</div>
              <button
                onClick={() => setSelectedTrackingNumber('TRK123456')}
                className="mt-2 p-1 text-primary-600 hover:bg-primary-100 rounded-lg transition-colors"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-warning-50 to-warning-100 rounded-xl border border-warning-200">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-warning-500 rounded-lg">
                <Package className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="font-semibold text-secondary-800">Textiles from India</div>
                <div className="text-sm text-secondary-600">{t('dashboard.buyer.tracking', { tracking: 'TRK123457' })}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="status-badge status-warning mb-1">
                <Clock className="w-3 h-3 mr-1" />
                Processing
              </div>
              <div className="text-xs text-secondary-500">{t('dashboard.buyer.eta', { days: 7 })}</div>
              <button
                onClick={() => setSelectedTrackingNumber('TRK123457')}
                className="mt-2 p-1 text-primary-600 hover:bg-primary-100 rounded-lg transition-colors"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );

  const SellerDashboard = () => (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <div className="card-elevated">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-primary-100 rounded-xl">
                <Store className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-secondary-800">{t('dashboard.seller.productsListed')}</h3>
            </div>
            <div className="flex items-center space-x-1 text-success-600">
              <ArrowUpRight className="w-4 h-4" />
              <span className="text-sm font-medium">+3</span>
            </div>
          </div>
          <div className="text-3xl font-bold text-secondary-800 mb-2">45</div>
          <p className="text-secondary-600 text-sm">{t('dashboard.seller.activeListings')}</p>
        </div>

        <div className="card-elevated">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-success-100 rounded-xl">
                <TrendingUp className="w-6 h-6 text-success-600" />
              </div>
              <h3 className="text-lg font-semibold text-secondary-800">{t('dashboard.seller.sales')}</h3>
            </div>
            <div className="flex items-center space-x-1 text-success-600">
              <ArrowUpRight className="w-4 h-4" />
              <span className="text-sm font-medium">+24%</span>
            </div>
          </div>
          <div className="text-3xl font-bold text-secondary-800 mb-2">$18,750</div>
          <p className="text-secondary-600 text-sm">{t('dashboard.buyer.thisMonth')}</p>
        </div>

        <div className="card-elevated">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-accent-100 rounded-xl">
                <Users className="w-6 h-6 text-accent-600" />
              </div>
              <h3 className="text-lg font-semibold text-secondary-800">{t('dashboard.seller.customers')}</h3>
            </div>
            <div className="flex items-center space-x-1 text-success-600">
              <ArrowUpRight className="w-4 h-4" />
              <span className="text-sm font-medium">+7</span>
            </div>
          </div>
          <div className="text-3xl font-bold text-secondary-800 mb-2">127</div>
          <p className="text-secondary-600 text-sm">{t('dashboard.seller.totalCustomers')}</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card"
      >
        <h3 className="text-xl font-semibold mb-4">{t('dashboard.seller.recentOrders')}</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-success-50 to-success-100 rounded-xl border border-success-200">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-success-500 rounded-lg">
                <CheckCircle className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="font-semibold text-secondary-800">Order #ORD001</div>
                <div className="text-sm text-secondary-600">Electronics - 50 units</div>
              </div>
            </div>
            <div className="text-right">
              <div className="status-badge status-success mb-1">
                <Truck className="w-3 h-3 mr-1" />
                Shipped
              </div>
              <div className="text-xs text-secondary-500">2 days ago</div>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-warning-50 to-warning-100 rounded-xl border border-warning-200">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-warning-500 rounded-lg">
                <Clock className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="font-semibold text-secondary-800">Order #ORD002</div>
                <div className="text-sm text-secondary-600">Textiles - 200 units</div>
              </div>
            </div>
            <div className="text-right">
              <div className="status-badge status-warning mb-1">
                <Package className="w-3 h-3 mr-1" />
                Processing
              </div>
              <div className="text-xs text-secondary-500">1 day ago</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );

  // Show shipment tracker if tracking number is selected
  if (selectedTrackingNumber) {
    return (
      <ShipmentTracker
        trackingNumber={selectedTrackingNumber}
        onClose={() => setSelectedTrackingNumber(null)}
      />
    );
  }

  return (
    <div className="section-padding bg-white min-h-screen">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-secondary-800 mb-2">
            {t('dashboard.welcome', { name: user?.firstName || 'User' })}
          </h1>
          <p className="text-secondary-600">
            {t('dashboard.registeredAs', { 
              type: user?.userType === 'buyer' ? t('auth.register.buyer') : t('auth.register.seller')
            })}
          </p>
        </motion.div>

        {user?.userType === 'buyer' ? <BuyerDashboard /> : <SellerDashboard />}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 card"
        >
          <h3 className="text-xl font-semibold mb-4">{t('dashboard.quickActions')}</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button className="flex items-center space-x-3 p-4 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors">
              <Package className="w-6 h-6 text-primary-600" />
              <span className="font-medium">{t('dashboard.newShipment')}</span>
            </button>
            <button className="flex items-center space-x-3 p-4 bg-secondary-50 rounded-lg hover:bg-secondary-100 transition-colors">
              <FileText className="w-6 h-6 text-secondary-600" />
              <span className="font-medium">{t('dashboard.viewReports')}</span>
            </button>
            <button className="flex items-center space-x-3 p-4 bg-accent-50 rounded-lg hover:bg-accent-100 transition-colors">
              <Calendar className="w-6 h-6 text-accent-600" />
              <span className="font-medium">{t('dashboard.schedulePickup')}</span>
            </button>
            <button className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
              <Settings className="w-6 h-6 text-green-600" />
              <span className="font-medium">{t('dashboard.settings')}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard; 