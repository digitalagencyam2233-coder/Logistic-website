import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Clock, 
  Package, 
  Truck, 
  CheckCircle, 
  AlertCircle,
  Calendar,
  Navigation
} from 'lucide-react';

const ShipmentTracker = ({ trackingNumber, onClose }) => {
  const [trackingData, setTrackingData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate API call for tracking data
  useEffect(() => {
    const fetchTrackingData = async () => {
      setIsLoading(true);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock tracking data
      const mockData = {
        trackingNumber,
        status: 'In Transit',
        statusCode: 'in_transit',
        origin: {
          city: 'Shanghai',
          country: 'China',
          facility: 'Shanghai Port Terminal'
        },
        destination: {
          city: 'Los Angeles',
          country: 'United States',
          facility: 'LA Port Terminal'
        },
        estimatedDelivery: '2024-01-15',
        currentLocation: {
          city: 'Pacific Ocean',
          country: 'International Waters',
          coordinates: { lat: 35.6762, lng: 139.6503 }
        },
        timeline: [
          {
            id: 1,
            status: 'Delivered',
            description: 'Package delivered to recipient',
            location: 'Los Angeles, CA, USA',
            timestamp: '2024-01-15T14:30:00Z',
            completed: true
          },
          {
            id: 2,
            status: 'Out for Delivery',
            description: 'Package is out for delivery',
            location: 'Los Angeles, CA, USA',
            timestamp: '2024-01-15T08:00:00Z',
            completed: true
          },
          {
            id: 3,
            status: 'Arrived at Destination',
            description: 'Package arrived at destination facility',
            location: 'Los Angeles, CA, USA',
            timestamp: '2024-01-14T16:45:00Z',
            completed: true
          },
          {
            id: 4,
            status: 'In Transit',
            description: 'Package is in transit to destination',
            location: 'Pacific Ocean',
            timestamp: '2024-01-12T10:20:00Z',
            completed: true
          },
          {
            id: 5,
            status: 'Departed Origin',
            description: 'Package departed from origin facility',
            location: 'Shanghai, China',
            timestamp: '2024-01-10T06:15:00Z',
            completed: true
          },
          {
            id: 6,
            status: 'Processing',
            description: 'Package is being processed',
            location: 'Shanghai, China',
            timestamp: '2024-01-09T14:30:00Z',
            completed: true
          },
          {
            id: 7,
            status: 'Picked Up',
            description: 'Package picked up from sender',
            location: 'Shanghai, China',
            timestamp: '2024-01-08T09:00:00Z',
            completed: true
          }
        ],
        packageDetails: {
          weight: '2.5 kg',
          dimensions: '30 x 20 x 15 cm',
          type: 'Electronics',
          value: '$1,250.00',
          service: 'Express Air'
        }
      };
      
      setTrackingData(mockData);
      setIsLoading(false);
    };

    if (trackingNumber) {
      fetchTrackingData();
    }
  }, [trackingNumber]);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return 'text-success-600 bg-success-100';
      case 'in transit':
        return 'text-primary-600 bg-primary-100';
      case 'processing':
        return 'text-warning-600 bg-warning-100';
      case 'picked up':
        return 'text-accent-600 bg-accent-100';
      default:
        return 'text-secondary-600 bg-secondary-100';
    }
  };

  const getStatusIcon = (status, completed) => {
    if (completed) {
      return <CheckCircle className="w-5 h-5 text-success-600" />;
    }
    
    switch (status.toLowerCase()) {
      case 'in transit':
        return <Truck className="w-5 h-5 text-primary-600" />;
      case 'processing':
        return <Package className="w-5 h-5 text-warning-600" />;
      default:
        return <AlertCircle className="w-5 h-5 text-secondary-600" />;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-secondary-600">Loading tracking information...</p>
        </div>
      </div>
    );
  }

  if (!trackingData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-error-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-secondary-800 mb-2">Tracking Not Found</h2>
          <p className="text-secondary-600 mb-6">We couldn't find any information for this tracking number.</p>
          <button onClick={onClose} className="btn-primary">Go Back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="container-custom py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-secondary-800 mb-2">
                Track Your Shipment
              </h1>
              <p className="text-secondary-600">
                Tracking Number: <span className="font-mono font-semibold text-primary-600">{trackingNumber}</span>
              </p>
            </div>
            <button onClick={onClose} className="btn-secondary">
              Close
            </button>
          </div>

          {/* Status Card */}
          <div className="card-elevated">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className={`p-3 rounded-xl ${getStatusColor(trackingData.status)}`}>
                  <Truck className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-secondary-800">
                    {trackingData.status}
                  </h2>
                  <p className="text-secondary-600">
                    Estimated Delivery: {formatDate(trackingData.estimatedDelivery)}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-secondary-500">Current Location</div>
                <div className="font-medium text-secondary-800">
                  {trackingData.currentLocation.city}, {trackingData.currentLocation.country}
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-secondary-200 rounded-full h-2 mb-4">
              <div className="bg-primary-600 h-2 rounded-full" style={{ width: '75%' }}></div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-secondary-800 mb-2">Origin</h3>
                <div className="flex items-center space-x-2 text-secondary-600">
                  <MapPin className="w-4 h-4" />
                  <span>{trackingData.origin.facility}, {trackingData.origin.city}</span>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-secondary-800 mb-2">Destination</h3>
                <div className="flex items-center space-x-2 text-secondary-600">
                  <MapPin className="w-4 h-4" />
                  <span>{trackingData.destination.facility}, {trackingData.destination.city}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Timeline */}
          <div className="lg:col-span-2">
            <div className="card-elevated">
              <h3 className="text-xl font-semibold text-secondary-800 mb-6">Tracking Timeline</h3>
              <div className="space-y-4">
                {trackingData.timeline.map((event, index) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-start space-x-4 p-4 rounded-xl ${
                      event.completed ? 'bg-success-50 border border-success-200' : 'bg-secondary-50 border border-secondary-200'
                    }`}
                  >
                    <div className="flex-shrink-0">
                      {getStatusIcon(event.status, event.completed)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold text-secondary-800">{event.status}</h4>
                        <span className="text-sm text-secondary-500">
                          {formatDate(event.timestamp)}
                        </span>
                      </div>
                      <p className="text-secondary-600 mb-2">{event.description}</p>
                      <div className="flex items-center space-x-1 text-sm text-secondary-500">
                        <MapPin className="w-3 h-3" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Package Details */}
          <div>
            <div className="card-elevated">
              <h3 className="text-xl font-semibold text-secondary-800 mb-6">Package Details</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-secondary-600">Weight:</span>
                  <span className="font-medium text-secondary-800">{trackingData.packageDetails.weight}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-600">Dimensions:</span>
                  <span className="font-medium text-secondary-800">{trackingData.packageDetails.dimensions}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-600">Type:</span>
                  <span className="font-medium text-secondary-800">{trackingData.packageDetails.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-600">Value:</span>
                  <span className="font-medium text-secondary-800">{trackingData.packageDetails.value}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-600">Service:</span>
                  <span className="font-medium text-secondary-800">{trackingData.packageDetails.service}</span>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="card-elevated mt-6">
              <h3 className="text-xl font-semibold text-secondary-800 mb-4">Route Map</h3>
              <div className="bg-secondary-100 rounded-xl h-48 flex items-center justify-center">
                <div className="text-center text-secondary-500">
                  <Navigation className="w-12 h-12 mx-auto mb-2" />
                  <p>Interactive map view</p>
                  <p className="text-sm">Coming soon</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShipmentTracker;
