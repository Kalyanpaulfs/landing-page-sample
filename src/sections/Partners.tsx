import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Handshake, Award, Truck, Users, Star, Building, Heart, MapPin, Calendar, TrendingUp, Shield, ExternalLink, CheckCircle, Crown, Target, Zap, Trophy } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Button from '../components/Button';

const Partners: React.FC = () => {
  const [activePartnerType, setActivePartnerType] = useState('suppliers');
  const [hoveredPartner, setHoveredPartner] = useState<string | null>(null);
  const [animationStep, setAnimationStep] = useState(0);

  const supplierPartners = [
    {
      id: 'al-rashid',
      name: 'Al-Rashid Spices',
      location: 'Dubai, UAE',
      type: 'Premium Spices & Ingredients',
      description: 'Direct supplier of authentic Middle Eastern spices, saffron, and premium ingredients sourced from traditional markets',
      logo: 'al-rashid',
      established: '1985',
      rating: 4.9,
      specialties: ['Saffron', 'Cardamom', 'Rose Petals', 'Traditional Spices'],
      certifications: ['Organic', 'Fair Trade', 'ISO 9001'],
      orders: '200+ monthly',
      reliability: 99.8,
      color: 'from-amber-500 to-orange-600'
    },
    {
      id: 'emirates-dates',
      name: 'Emirates Dates Co.',
      location: 'Abu Dhabi, UAE',
      type: 'Premium Dates & Nuts',
      description: 'Supplier of the finest Medjool dates and premium nuts for our traditional desserts, directly from UAE farms',
      logo: 'emirates-dates',
      established: '1992',
      rating: 4.8,
      specialties: ['Medjool Dates', 'Almonds', 'Pistachios', 'Walnuts'],
      certifications: ['Organic', 'Fresh Guarantee'],
      orders: '150+ monthly',
      reliability: 99.5,
      color: 'from-green-500 to-emerald-600'
    },
    {
      id: 'golden-phyllo',
      name: 'Golden Phyllo',
      location: 'Sharjah, UAE',
      type: 'Traditional Pastry Sheets',
      description: 'Specialized in authentic phyllo pastry sheets used in baklava and other traditional desserts, made using century-old techniques',
      logo: 'golden-phyllo',
      established: '1998',
      rating: 4.9,
      specialties: ['Phyllo Sheets', 'Pastry Dough', 'Traditional Methods'],
      certifications: ['Halal', 'Traditional Recipe'],
      orders: '100+ monthly',
      reliability: 99.9,
      color: 'from-yellow-500 to-amber-600'
    },
    {
      id: 'rose-water',
      name: 'Rose Water Distillery',
      location: 'Damascus, Syria',
      type: 'Traditional Rose Water',
      description: 'Authentic rose water and orange blossom water for traditional Middle Eastern recipes, distilled using traditional methods',
      logo: 'rose-water',
      established: '1975',
      rating: 4.9,
      specialties: ['Rose Water', 'Orange Blossom Water', 'Natural Essences'],
      certifications: ['Pure Natural', 'Traditional Distilled'],
      orders: '80+ monthly',
      reliability: 99.7,
      color: 'from-pink-500 to-rose-600'
    },
  ];

  const culturalPartners = [
    {
      id: 'cultural-center',
      name: 'Emirates Cultural Center',
      location: 'Kolkata',
      type: 'Cultural Exchange',
      description: 'Collaborating on cultural events and Middle Eastern heritage promotion, fostering cross-cultural understanding',
      logo: 'cultural-center',
      partnership: '2022',
      rating: 4.8,
      projects: ['Cultural Festivals', 'Educational Programs', 'Art Exhibitions'],
      impact: '5000+ people reached',
      color: 'from-purple-500 to-indigo-600'
    },
    {
      id: 'food-bloggers',
      name: 'Kolkata Food Bloggers Association',
      location: 'Kolkata',
      type: 'Food Community',
      description: 'Partnering with local food bloggers to promote authentic Middle Eastern cuisine and share culinary stories',
      logo: 'food-bloggers',
      partnership: '2023',
      rating: 4.7,
      projects: ['Food Reviews', 'Recipe Sharing', 'Social Media Campaigns'],
      impact: '50+ active bloggers',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      id: 'me-society',
      name: 'Middle Eastern Society',
      location: 'Kolkata',
      type: 'Community Organization',
      description: 'Working together to celebrate Middle Eastern culture and traditions in Kolkata through various community initiatives',
      logo: 'me-society',
      partnership: '2022',
      rating: 4.8,
      projects: ['Community Events', 'Cultural Workshops', 'Heritage Programs'],
      impact: '3000+ community members',
      color: 'from-emerald-500 to-teal-600'
    },
    {
      id: 'arab-chamber',
      name: 'Arab Chamber of Commerce',
      location: 'Kolkata',
      type: 'Business Network',
      description: 'Strengthening business ties between Arab and Indian communities through cultural and commercial exchange',
      logo: 'arab-chamber',
      partnership: '2023',
      rating: 4.9,
      projects: ['Business Networking', 'Trade Promotion', 'Cultural Exchange'],
      impact: '200+ business connections',
      color: 'from-red-500 to-pink-600'
    },
  ];

  const corporatePartners = [
    {
      id: 'taj-hotels',
      name: 'Taj Hotels',
      location: 'Kolkata',
      type: 'Hospitality Partner',
      description: 'Exclusive dessert supplier for special events and corporate functions, bringing authentic Middle Eastern flavors to luxury venues',
      logo: 'taj-hotels',
      partnership: '2023',
      rating: 4.9,
      services: ['Event Catering', 'Corporate Functions', 'Wedding Desserts'],
      volume: '50+ events monthly',
      color: 'from-gold-500 to-yellow-600'
    },
    {
      id: 'itc-hotels',
      name: 'ITC Hotels',
      location: 'Kolkata',
      type: 'Catering Partner',
      description: 'Providing authentic Middle Eastern desserts for luxury events and weddings, maintaining the highest standards of quality',
      logo: 'itc-hotels',
      partnership: '2023',
      rating: 4.8,
      services: ['Luxury Catering', 'Wedding Packages', 'Corporate Events'],
      volume: '30+ events monthly',
      color: 'from-blue-500 to-indigo-600'
    },
    {
      id: 'chamber-commerce',
      name: 'Kolkata Chamber of Commerce',
      location: 'Kolkata',
      type: 'Business Network',
      description: 'Active member promoting cultural business exchange and local entrepreneurship in the food and hospitality sector',
      logo: 'chamber-commerce',
      partnership: '2022',
      rating: 4.7,
      services: ['Business Development', 'Networking', 'Trade Promotion'],
      volume: 'Year-round collaboration',
      color: 'from-green-500 to-emerald-600'
    },
  ];

  const achievements = [
    {
      icon: Award,
      title: 'Best Middle Eastern Restaurant',
      year: '2024',
      organization: 'Kolkata Food Awards',
      description: 'Recognized for authentic flavors and cultural representation',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: Star,
      title: 'Excellence in Cultural Cuisine',
      year: '2023',
      organization: 'West Bengal Tourism',
      description: 'Awarded for promoting cultural tourism through cuisine',
      color: 'from-blue-400 to-purple-500'
    },
    {
      icon: Heart,
      title: 'Community Impact Award',
      year: '2023',
      organization: 'Kolkata Cultural Society',
      description: 'Honoring our contribution to cultural integration',
      color: 'from-pink-400 to-rose-500'
    },
    {
      icon: Globe,
      title: 'International Cuisine Recognition',
      year: '2024',
      organization: 'Food & Hospitality India',
      description: 'National recognition for authentic international cuisine',
      color: 'from-green-400 to-emerald-500'
    },
    {
      icon: Trophy,
      title: 'Rising Business Excellence',
      year: '2024',
      organization: 'Kolkata Business Awards',
      description: 'Recognized as a rapidly growing cultural business',
      color: 'from-purple-400 to-indigo-500'
    },
    {
      icon: Crown,
      title: 'Premium Quality Certification',
      year: '2023',
      organization: 'Indian Food Safety Authority',
      description: 'Highest standards in food safety and quality',
      color: 'from-red-400 to-pink-500'
    }
  ];

  const partnerTypes = [
    { id: 'suppliers', name: 'Premium Suppliers', icon: Truck, count: supplierPartners.length },
    { id: 'cultural', name: 'Cultural Partners', icon: Handshake, count: culturalPartners.length },
    { id: 'corporate', name: 'Corporate Partners', icon: Building, count: corporatePartners.length }
  ];

  const stats = [
    { label: 'Total Partners', value: '15+', icon: Handshake, change: '+3 this year' },
    { label: 'Countries', value: '4', icon: Globe, change: 'UAE, Syria, India, Lebanon' },
    { label: 'Awards Won', value: '6', icon: Award, change: '+2 this year' },
    { label: 'Years of Partnership', value: '25+', icon: Calendar, change: 'Average 5 years each' }
  ];

  // Animation effect
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationStep(prev => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const getCurrentPartners = () => {
    switch (activePartnerType) {
      case 'suppliers': return supplierPartners;
      case 'cultural': return culturalPartners;
      case 'corporate': return corporatePartners;
      default: return supplierPartners;
    }
  };

  const renderPartnerCard = (partner: any, index: number) => (
    <motion.div
      key={partner.id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onHoverStart={() => setHoveredPartner(partner.id)}
      onHoverEnd={() => setHoveredPartner(null)}
      whileHover={{ y: -5 }}
    >
      <Card className={`h-full relative overflow-hidden transition-all duration-300 bg-gray-900/80 backdrop-blur-sm border ${
        hoveredPartner === partner.id 
          ? 'border-emirates-gold-500/50 shadow-2xl scale-105' 
          : 'border-gray-700 hover:border-gray-600'
      }`}>
        {/* Background Gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${partner.color} opacity-5`}></div>
        
        <div className="relative p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className={`w-16 h-16 bg-gradient-to-r ${partner.color} rounded-xl flex items-center justify-center shadow-lg`}>
              <Building className="w-8 h-8 text-white" />
            </div>
            <div className="flex items-center space-x-1 bg-green-500/20 text-green-400 px-2 py-1 rounded-full text-xs">
              <CheckCircle className="w-3 h-3" />
              <span>Active</span>
            </div>
          </div>

          {/* Partner Info */}
          <h4 className="text-xl font-bold text-white mb-2">
            {partner.name}
          </h4>
          
          <p className="text-emirates-gold-400 font-medium mb-1">
            {partner.type}
          </p>

          <div className="flex items-center text-sm text-gray-400 mb-4">
            <MapPin className="w-4 h-4 mr-1" />
            <span>{partner.location}</span>
          </div>
          
          <p className="text-gray-300 text-sm mb-4 leading-relaxed">
            {partner.description}
          </p>

          {/* Specialties/Services */}
          {partner.specialties && (
            <div className="mb-4">
              <div className="text-sm font-medium text-white mb-2">Specialties:</div>
              <div className="flex flex-wrap gap-1">
                {partner.specialties.slice(0, 3).map((specialty: string, idx: number) => (
                  <span key={idx} className="px-2 py-1 bg-emirates-gold-500/20 text-emirates-gold-400 rounded text-xs">
                    {specialty}
                  </span>
                ))}
              </div>
            </div>
          )}

          {partner.projects && (
            <div className="mb-4">
              <div className="text-sm font-medium text-white mb-2">Projects:</div>
              <div className="flex flex-wrap gap-1">
                {partner.projects.slice(0, 2).map((project: string, idx: number) => (
                  <span key={idx} className="px-2 py-1 bg-emirates-burgundy-500/20 text-emirates-burgundy-400 rounded text-xs">
                    {project}
                  </span>
                ))}
              </div>
            </div>
          )}

          {partner.services && (
            <div className="mb-4">
              <div className="text-sm font-medium text-white mb-2">Services:</div>
              <div className="flex flex-wrap gap-1">
                {partner.services.slice(0, 2).map((service: string, idx: number) => (
                  <span key={idx} className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded text-xs">
                    {service}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-gray-800/50 rounded-lg p-3 text-center">
              <div className="flex items-center justify-center space-x-1 mb-1">
                <Star className="w-4 h-4 text-yellow-400" />
                <span className="font-bold text-white">{partner.rating}</span>
              </div>
              <div className="text-xs text-gray-400">Rating</div>
            </div>
            
            {partner.established && (
              <div className="bg-gray-800/50 rounded-lg p-3 text-center">
                <div className="font-bold text-white mb-1">
                  {new Date().getFullYear() - parseInt(partner.established)} years
                </div>
                <div className="text-xs text-gray-400">Experience</div>
              </div>
            )}

            {partner.partnership && (
              <div className="bg-gray-800/50 rounded-lg p-3 text-center">
                <div className="font-bold text-white mb-1">
                  {new Date().getFullYear() - parseInt(partner.partnership)} years
                </div>
                <div className="text-xs text-gray-400">Partnership</div>
              </div>
            )}
          </div>

          {/* Additional Info */}
          {partner.reliability && (
            <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
              <span>Reliability:</span>
              <span className="text-green-400 font-medium">{partner.reliability}%</span>
            </div>
          )}

          {partner.orders && (
            <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
              <span>Volume:</span>
              <span className="text-blue-400 font-medium">{partner.orders}</span>
            </div>
          )}

          {partner.impact && (
            <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
              <span>Impact:</span>
              <span className="text-purple-400 font-medium">{partner.impact}</span>
            </div>
          )}

          {/* Action Button */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button 
              size="sm" 
              className="w-full bg-emirates-gold-500 hover:bg-emirates-gold-600 text-white"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              View Details
            </Button>
          </motion.div>
        </div>
      </Card>
    </motion.div>
  );

  return (
    <section id="partners" className="py-20 relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-emirates-burgundy-950">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-emirates-gold-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 left-1/4 w-80 h-80 bg-emirates-burgundy-500/5 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 arabic-pattern-bg opacity-3"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <SectionTitle
            title="Our Partners & Recognition"
            subtitle="Building Bridges Through Authentic Partnerships and Cultural Exchange"
            showArabic={true}
          />
        </motion.div>

        {/* Enhanced Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <Card className="text-center p-6 bg-gray-900/80 backdrop-blur-sm border border-gray-700 hover:border-emirates-gold-500/50 transition-all duration-300">
                <motion.div 
                  className="w-16 h-16 bg-emirates-gold-500 rounded-full flex items-center justify-center mx-auto mb-4"
                  animate={{ rotate: animationStep === index ? 360 : 0 }}
                  transition={{ duration: 1 }}
                >
                  <stat.icon className="w-8 h-8 text-white" />
                </motion.div>
                <div className="text-3xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-300 text-sm mb-2">
                  {stat.label}
                </div>
                <div className="text-xs text-emirates-gold-400">
                  {stat.change}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Partner Type Navigation */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {partnerTypes.map((type, index) => (
            <motion.button
              key={type.id}
              onClick={() => setActivePartnerType(type.id)}
              className={`relative overflow-hidden px-6 py-4 rounded-2xl font-medium transition-all duration-300 border-2 ${
                activePartnerType === type.id
                  ? 'bg-emirates-gold-500 text-white shadow-2xl border-emirates-gold-500 scale-110'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-emirates-gold-500/20 hover:text-emirates-gold-400 border-gray-700 hover:border-emirates-gold-500/50'
              }`}
              whileHover={{ scale: activePartnerType === type.id ? 1.1 : 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-center space-x-3">
                <type.icon className="w-6 h-6" />
                <div>
                  <div className="font-semibold">{type.name}</div>
                  <div className="text-xs opacity-75">{type.count} partners</div>
                </div>
              </div>
              
              {activePartnerType === type.id && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-emirates-gold-500/20 to-emirates-burgundy-500/20 rounded-2xl"
                  layoutId="activePartnerTab"
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Partners Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePartnerType}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <div className={`grid grid-cols-1 md:grid-cols-2 ${
              activePartnerType === 'suppliers' ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
            } gap-6 mb-20`}>
              {getCurrentPartners().map((partner, index) => renderPartnerCard(partner, index))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Enhanced Awards & Recognition */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-white mb-4">Awards & Recognition</h3>
            <p className="text-gray-300 text-lg">Celebrating excellence in authentic Middle Eastern cuisine</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <Card className="p-6 text-center bg-gray-900/80 backdrop-blur-sm border border-gray-700 hover:border-emirates-gold-500/50 transition-all duration-300">
                  <motion.div 
                    className={`w-20 h-20 bg-gradient-to-r ${achievement.color} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}
                    animate={{ rotate: [0, 10, 0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: index * 0.5 }}
                  >
                    <achievement.icon className="w-10 h-10 text-white" />
                  </motion.div>
                  <h4 className="text-lg font-bold mb-3 text-white">
                    {achievement.title}
                  </h4>
                  <p className="text-emirates-gold-400 font-semibold mb-2">
                    {achievement.year}
                  </p>
                  <p className="text-gray-400 text-sm mb-3">
                    {achievement.organization}
                  </p>
                  <p className="text-gray-300 text-xs leading-relaxed">
                    {achievement.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Enhanced Partnership CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-emirates-gold-500/20 to-emirates-burgundy-800/20 rounded-2xl blur-xl"></div>
            <Card className="relative overflow-hidden bg-gradient-to-r from-emirates-gold-600 to-emirates-burgundy-800 text-white border-2 border-emirates-gold-500/50">
              <div className="p-8 md:p-12">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <Target className="w-8 h-8" />
                </motion.div>

                <h3 className="text-3xl font-bold mb-4">
                  Interested in Partnering with Us?
                </h3>
                <p className="text-white/90 mb-8 text-lg leading-relaxed max-w-2xl mx-auto">
                  We're always looking for new partnerships that align with our mission of promoting 
                  authentic Middle Eastern cuisine and cultural exchange in Kolkata.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Truck className="w-6 h-6" />
                    </div>
                    <h4 className="font-semibold mb-2">Suppliers</h4>
                    <p className="text-sm text-white/80">Premium ingredients from authentic sources</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Users className="w-6 h-6" />
                    </div>
                    <h4 className="font-semibold mb-2">Cultural Partners</h4>
                    <p className="text-sm text-white/80">Organizations promoting cultural exchange</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Building className="w-6 h-6" />
                    </div>
                    <h4 className="font-semibold mb-2">Corporate</h4>
                    <p className="text-sm text-white/80">Businesses seeking authentic catering</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button className="bg-white text-emirates-gold-600 hover:bg-white/90 hover:text-emirates-gold-700 font-semibold px-8 py-3">
                      <Zap className="w-5 h-5 mr-2" />
                      Become a Supplier
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button variant="outline" className="border-white text-white hover:bg-white hover:text-emirates-gold-600 px-8 py-3">
                      <Handshake className="w-5 h-5 mr-2" />
                      Cultural Partnership
                    </Button>
                  </motion.div>
                </div>

                <div className="mt-8 text-sm text-white/80">
                  Join 15+ trusted partners • Flexible terms • Mutual growth opportunities
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-4 left-4 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
              <div className="absolute bottom-4 right-4 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>
            </Card>
          </div>
        </motion.div>

        {/* Partnership Benefits */}
        <motion.div
          className="mt-16 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">Why Partner With Us?</h3>
            <p className="text-gray-300">Benefits of joining the dulcie Dubai family</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: TrendingUp,
                title: 'Growth Opportunities',
                description: 'Access to expanding markets and customer base',
                color: 'from-green-500 to-emerald-600'
              },
              {
                icon: Shield,
                title: 'Trusted Reputation',
                description: 'Associate with an award-winning brand',
                color: 'from-blue-500 to-indigo-600'
              },
              {
                icon: Globe,
                title: 'Cultural Impact',
                description: 'Be part of meaningful cultural exchange',
                color: 'from-purple-500 to-pink-600'
              },
              {
                icon: Award,
                title: 'Recognition',
                description: 'Share in our success and achievements',
                color: 'from-yellow-500 to-orange-600'
              }
            ].map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="text-center p-4 bg-gray-900/50 rounded-lg border border-gray-700 hover:border-emirates-gold-500/50 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${benefit.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-white mb-2">{benefit.title}</h4>
                <p className="text-sm text-gray-300">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Partners;