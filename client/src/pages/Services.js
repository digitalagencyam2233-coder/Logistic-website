import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { 
  Plane, 
  Truck, 
  Ship, 
  Clock, 
  Shield, 
  MapPin, 
  Package, 
  Users,
  CheckCircle,
  ArrowRight,
  Globe,
  Zap,
  DollarSign,
  TrendingUp
} from 'lucide-react';

const Services = () => {
  const { t } = useTranslation();

  useEffect(() => {
    // Handle anchor links for service sections
    const hash = window.location.hash;
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, []);

  const services = [
    {
      id: 'air',
      icon: Plane,
      title: t('services.air.title'),
      description: t('services.air.description'),
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      features: t('services.air.features', { returnObjects: true }),
      advantages: [
        { icon: Clock, title: 'Speed', description: 'Fastest delivery option' },
        { icon: Globe, title: 'Global Reach', description: 'Worldwide coverage' },
        { icon: Shield, title: 'Security', description: 'High security standards' },
        { icon: Package, title: 'Fragile Cargo', description: 'Perfect for delicate items' }
      ],
      useCases: [
        'Time-sensitive documents and packages',
        'High-value electronics and equipment',
        'Perishable goods and pharmaceuticals',
        'Fashion and luxury items',
        'Emergency shipments',
        'Small to medium cargo volumes'
      ]
    },
    {
      id: 'land',
      icon: Truck,
      title: t('services.land.title'),
      description: t('services.land.description'),
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      features: t('services.land.features', { returnObjects: true }),
      advantages: [
        { icon: DollarSign, title: 'Cost-Effective', description: 'Lower costs for large shipments' },
        { icon: MapPin, title: 'Flexible Routes', description: 'Customizable delivery routes' },
        { icon: Truck, title: 'Large Capacity', description: 'Handle bulky and heavy cargo' },
        { icon: Users, title: 'Personal Service', description: 'Direct customer contact' }
      ],
      useCases: [
        'Bulk cargo and construction materials',
        'Heavy machinery and equipment',
        'Automotive parts and vehicles',
        'Industrial supplies and raw materials',
        'Cross-border trade shipments',
        'Regional distribution networks'
      ]
    },
    {
      id: 'sea',
      icon: Ship,
      title: t('services.sea.title'),
      description: t('services.sea.description'),
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      features: t('services.sea.features', { returnObjects: true }),
      advantages: [
        { icon: DollarSign, title: 'Most Economical', description: 'Lowest cost per unit' },
        { icon: Package, title: 'Large Volumes', description: 'Handle massive cargo loads' },
        { icon: Shield, title: 'Stable Transport', description: 'Gentle handling of goods' },
        { icon: TrendingUp, title: 'Scalable', description: 'Easy to scale operations' }
      ],
      useCases: [
        'Bulk commodities and raw materials',
        'Heavy industrial equipment',
        'Automotive vehicles and parts',
        'Construction materials and machinery',
        'Agricultural products and commodities',
        'Large project cargo and equipment'
      ]
    }
  ];

  const comparisonData = [
    {
      feature: 'Speed',
      air: '1-3 days',
      land: '3-7 days',
      sea: '15-45 days'
    },
    {
      feature: 'Cost',
      air: 'Highest',
      land: 'Medium',
      sea: 'Lowest'
    },
    {
      feature: 'Capacity',
      air: 'Limited',
      land: 'High',
      sea: 'Highest'
    },
    {
      feature: 'Flexibility',
      air: 'High',
      land: 'Very High',
      sea: 'Low'
    },
    {
      feature: 'Security',
      air: 'Very High',
      land: 'High',
      sea: 'High'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              {t('services.title')}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              {t('services.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <a href={`#${service.id}`} className="block group">
                    <div className={`w-20 h-20 rounded-full bg-gradient-to-r ${service.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-secondary-800 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-secondary-600">
                      {service.description}
                    </p>
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      {services.map((service, serviceIndex) => {
        const Icon = service.icon;
        return (
          <section key={service.id} id={service.id} className={`section-padding ${service.bgColor}`}>
            <div className="container-custom">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <div className={`w-24 h-24 rounded-full bg-gradient-to-r ${service.color} flex items-center justify-center mx-auto mb-6`}>
                  <Icon className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-secondary-800 mb-4">
                  {service.title}
                </h2>
                <p className="text-lg text-secondary-600 max-w-3xl mx-auto">
                  {service.description}
                </p>
              </motion.div>

              <div className="grid lg:grid-cols-2 gap-12 items-start">
                {/* Features */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-2xl font-bold text-secondary-800 mb-6">
                    Key Features
                  </h3>
                  <div className="space-y-4">
                    {service.features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-secondary-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Advantages */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-2xl font-bold text-secondary-800 mb-6">
                    Advantages
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {service.advantages.map((advantage, index) => {
                      const AdvantageIcon = advantage.icon;
                      return (
                        <div key={index} className="bg-white rounded-lg p-4 shadow-sm">
                          <div className="flex items-center space-x-3 mb-2">
                            <AdvantageIcon className="w-5 h-5 text-primary-600" />
                            <h4 className="font-semibold text-secondary-800">
                              {advantage.title}
                            </h4>
                          </div>
                          <p className="text-sm text-secondary-600">
                            {advantage.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              </div>

              {/* Use Cases */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="mt-16"
              >
                <h3 className="text-2xl font-bold text-secondary-800 mb-6 text-center">
                  Ideal For
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {service.useCases.map((useCase, index) => (
                    <div key={index} className="bg-white rounded-lg p-4 shadow-sm border border-secondary-200">
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                        <span className="text-secondary-700">{useCase}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="mt-12 text-center"
              >
                <Link to="/quote" className="btn-primary inline-flex items-center">
                  Get Quote for {service.title}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </section>
        );
      })}

      {/* Comparison Table */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-800 mb-4">
              Service Comparison
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Compare our transportation services to find the best option for your cargo
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="overflow-x-auto"
          >
            <table className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
              <thead className="bg-primary-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">Feature</th>
                  <th className="px-6 py-4 text-center font-semibold">
                    <div className="flex items-center justify-center space-x-2">
                      <Plane className="w-5 h-5" />
                      <span>Air Freight</span>
                    </div>
                  </th>
                  <th className="px-6 py-4 text-center font-semibold">
                    <div className="flex items-center justify-center space-x-2">
                      <Truck className="w-5 h-5" />
                      <span>Land Transport</span>
                    </div>
                  </th>
                  <th className="px-6 py-4 text-center font-semibold">
                    <div className="flex items-center justify-center space-x-2">
                      <Ship className="w-5 h-5" />
                      <span>Sea Freight</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-secondary-50' : 'bg-white'}>
                    <td className="px-6 py-4 font-medium text-secondary-800">{row.feature}</td>
                    <td className="px-6 py-4 text-center text-secondary-700">{row.air}</td>
                    <td className="px-6 py-4 text-center text-secondary-700">{row.land}</td>
                    <td className="px-6 py-4 text-center text-secondary-700">{row.sea}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Need Help Choosing the Right Service?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Our logistics experts are here to help you select the best transportation option for your cargo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/quote" className="btn-secondary text-lg px-8 py-4">
                Get Free Quote
              </Link>
              <Link to="/contact" className="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary-600">
                Contact Our Experts
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services; 