import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Gift, Crown, Users, Star, Calendar,  Sparkles, TrendingUp, Zap, Heart } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Button from '../components/Button';

const SpecialOffers: React.FC = () => {
  const [activeTab, setActiveTab] = useState('offers');
  const [hoveredOffer, setHoveredOffer] = useState<number | null>(null);
  const [selectedLoyaltyLevel, setSelectedLoyaltyLevel] = useState('Silver');

  const currentOffers = [
    {
      id: 1,
      title: 'Weekend Special',
      description: 'Enjoy 20% off on all traditional desserts every Saturday & Sunday',
      discount: '20% OFF',
      validUntil: 'Every Weekend',
      code: null,
      isActive: true,
      icon: Gift,
      color: 'from-purple-500 to-pink-600',
      urgency: 'Weekend Only',
      popularity: 'Most Popular',
      savedAmount: 'Save up to ₹180',
      usageCount: null
    },
    {
      id: 2,
      title: 'New Customer Welcome',
      description: 'First-time customers receive 15% off on their first order',
      discount: '15% OFF',
      validUntil: 'Always Available',
      code: null,
      isActive: true,
      icon: Star,
      color: 'from-emerald-500 to-teal-600',
      urgency: 'New Customers',
      popularity: 'Trending',
      savedAmount: 'Save up to ₹135',
      usageCount: null
    },
    {
      id: 3,
      title: 'Happy Hour',
      description: '50% off on all beverages from 3 PM to 5 PM daily',
      discount: '50% OFF',
      validUntil: 'Daily',
      code: null,
      isActive: true,
      icon: Clock,
      color: 'from-orange-500 to-red-600',
      urgency: 'Daily 3-5 PM',
      popularity: 'Hot Deal',
      savedAmount: 'Save up to ₹200',
      usageCount: null
    },
    {
      id: 4,
      title: 'Family Pack',
      description: 'Buy 3 desserts, get 1 free on orders above ₹1000',
      discount: '1 FREE',
      validUntil: 'Always Available',
      code: null,
      isActive: true,
      icon: Users,
      color: 'from-blue-500 to-indigo-600',
      urgency: 'Family Deal',
      popularity: 'Family Favorite',
      savedAmount: 'Save up to ₹350',
      usageCount: null
    },
  ];

  const loyaltyProgram = {
    title: 'Dulce Dubai Rewards',
    description: 'Earn points with every purchase and unlock exclusive benefits',
    benefits: [
      {
        level: 'Bronze',
        points: '0-499',
        benefits: ['Welcome gift', 'Birthday surprise', 'Newsletter access'],
        color: 'emirates-brown-600',
        bgColor: 'from-amber-100 to-yellow-200',
        perks: 'Basic rewards',
        pointsEarned: '1 point per ₹10',
        icon: '🥉'
      },
      {
        level: 'Silver',
        points: '500-999',
        benefits: ['Priority booking', 'Free dessert on birthday', '10% off orders'],
        color: 'emirates-gold-500',
        bgColor: 'from-gray-200 to-gray-300',
        perks: 'Enhanced benefits',
        pointsEarned: '1.5 points per ₹10',
        icon: '🥈'
      },
      {
        level: 'Gold',
        points: '1000+',
        benefits: ['VIP seating', 'Chef\'s special menu', '20% off all orders', 'Exclusive events'],
        color: 'emirates-gold-400',
        bgColor: 'from-yellow-200 to-yellow-400',
        perks: 'Premium experience',
        pointsEarned: '2 points per ₹10',
        icon: '🥇'
      },
    ],
  };

  const events = [
    {
      title: 'Arabic Coffee Tasting',
      date: 'Dec 15, 2024',
      time: '6:00 PM - 8:00 PM',
      description: 'Learn about traditional Arabic coffee preparation and tasting techniques',
      price: '₹500 per person',
      spots: 'Limited to 20 people',
      spotsLeft: 8,
      category: 'Workshop',
      difficulty: 'Beginner',
      includes: ['Coffee tasting', 'Traditional brewing', 'Take-home samples']
    },
    {
      title: 'Dessert Making Workshop',
      date: 'Dec 22, 2024',
      time: '2:00 PM - 5:00 PM',
      description: 'Hands-on workshop to learn making traditional Emirates desserts',
      price: '₹800 per person',
      spots: 'Limited to 15 people',
      spotsLeft: 5,
      category: 'Cooking',
      difficulty: 'Intermediate',
      includes: ['Recipe booklet', 'Ingredients provided', 'Take-home desserts']
    },
    {
      title: 'Cultural Evening',
      date: 'Dec 28, 2024',
      time: '7:00 PM - 10:00 PM',
      description: 'An evening of Middle Eastern music, food, and cultural exchange',
      price: '₹1200 per person',
      spots: 'Limited to 50 people',
      spotsLeft: 23,
      category: 'Cultural',
      difficulty: 'All levels',
      includes: ['Live music', '5-course meal', 'Cultural presentations']
    },
  ];

  const tabs = [
    { id: 'offers', name: 'Current Offers', icon: Gift, count: currentOffers.length },
    { id: 'loyalty', name: 'Loyalty Program', icon: Crown, count: 3 },
    { id: 'events', name: 'Special Events', icon: Calendar, count: events.length },
  ];


  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'Weekend Only': return 'text-purple-500 bg-purple-100';
      case 'Daily 3-5 PM': return 'text-orange-500 bg-orange-100';
      case 'Family Deal': return 'text-blue-500 bg-blue-100';
      case 'New Customers': return 'text-emerald-500 bg-emerald-100';
      default: return 'text-green-500 bg-green-100';
    }
  };

  return (
    <section id="special-offers" className="py-20 relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-emirates-burgundy-950">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-1/3 w-96 h-96 bg-emirates-gold-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 left-1/3 w-80 h-80 bg-emirates-burgundy-500/5 rounded-full blur-3xl"></div>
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
            title="Special Offers & Events"
            subtitle="Exclusive Deals and Cultural Experiences Await You"
            showArabic={true}
          />
        </motion.div>

        {/* Featured Promotions Banner */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="max-w-4xl mx-auto p-6 bg-gradient-to-r from-emirates-gold-600 to-emirates-burgundy-800 text-white text-center border-2 border-emirates-gold-500/50">
            <div className="flex items-center justify-center mb-4">
              <Sparkles className="w-8 h-8 mr-3 text-yellow-300" />
              <h3 className="text-2xl font-bold">Discover Our Exclusive Offers & Events</h3>
              <Sparkles className="w-8 h-8 ml-3 text-yellow-300" />
            </div>
            <p className="text-lg text-white/90 mb-4">
              From traditional dessert specials to cultural experiences, we have something special for everyone
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-white/80">
              <div className="flex items-center">
                <Gift className="w-5 h-5 mr-2" />
                <span>Weekly Specials</span>
              </div>
              <div className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                <span>Cultural Events</span>
              </div>
              <div className="flex items-center">
                <Crown className="w-5 h-5 mr-2" />
                <span>Loyalty Rewards</span>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Enhanced Tab Navigation */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mt-12 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {tabs.map((tab, index) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative overflow-hidden px-6 py-4 rounded-2xl font-medium transition-all duration-300 border-2 ${
                activeTab === tab.id
                  ? 'bg-emirates-gold-500 text-white shadow-2xl border-emirates-gold-500 scale-110'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-emirates-gold-500/20 hover:text-emirates-gold-400 border-gray-700 hover:border-emirates-gold-500/50'
              }`}
              whileHover={{ scale: activeTab === tab.id ? 1.1 : 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="relative z-10 flex items-center space-x-3">
                <tab.icon className={`w-6 h-6 ${activeTab === tab.id ? 'text-white' : 'text-current'}`} />
                <div>
                  <div className={`font-semibold ${activeTab === tab.id ? 'text-white' : 'text-current'}`}>
                    {tab.name}
                  </div>
                  <div className={`text-xs ${activeTab === tab.id ? 'text-white/75' : 'text-current opacity-75'}`}>
                    {tab.count} items
                  </div>
                </div>
              </div>
              
              {activeTab === tab.id && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-emirates-gold-500 to-emirates-gold-600 rounded-2xl"
                  layoutId="activeTab"
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Enhanced Current Offers */}
        {activeTab === 'offers' && (
          <motion.div
            key="offers"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {currentOffers.map((offer, index) => (
                <motion.div
                  key={offer.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  onHoverStart={() => setHoveredOffer(offer.id)}
                  onHoverEnd={() => setHoveredOffer(null)}
                  className="group"
                >
                  <Card className={`h-full relative overflow-hidden transition-all duration-300 bg-gray-900/80 backdrop-blur-sm border border-gray-700 ${
                    hoveredOffer === offer.id 
                      ? 'transform scale-105 shadow-2xl border-emirates-gold-500/50' 
                      : 'hover:border-gray-600'
                  }`}>
                    {/* Background Gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${offer.color} opacity-10`}></div>
                    
                    {/* Content */}
                    <div className="relative p-6">
                      {/* Header with badges */}
                      <div className="flex justify-between items-start mb-4">
                        <div className={`px-2 py-1 rounded-full text-xs font-medium ${getUrgencyColor(offer.urgency)}`}>
                          {offer.urgency}
                        </div>
                        <div className="bg-emirates-gold-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                          {offer.discount}
                        </div>
                      </div>

                      {/* Icon and Title */}
                      <div className="flex items-center mb-4">
                        <motion.div 
                          className={`w-12 h-12 bg-gradient-to-r ${offer.color} rounded-full flex items-center justify-center mr-4`}
                          animate={hoveredOffer === offer.id ? { rotate: 360 } : { rotate: 0 }}
                          transition={{ duration: 0.5 }}
                        >
                          <offer.icon className="w-6 h-6 text-white" />
                        </motion.div>
                        <div>
                          <h3 className="font-bold text-white text-lg">
                            {offer.title}
                          </h3>
                          <div className="text-emirates-gold-400 text-sm">
                            {offer.popularity}
                          </div>
                        </div>
                      </div>

                      <p className="text-gray-300 mb-4 leading-relaxed text-sm">
                        {offer.description}
                      </p>

                      {/* Stats */}
                      <motion.div 
                        className="mb-4 space-y-2"
                        initial={{ opacity: 0 }}
                        animate={hoveredOffer === offer.id ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="text-xs text-gray-400">
                          <span className="text-emirates-gold-400 font-medium">{offer.savedAmount}</span>
                        </div>
                      </motion.div>

                      {/* Details */}
                      <div className="space-y-2 mb-6 text-sm text-gray-400">
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-2" />
                          <span>Available: {offer.validUntil}</span>
                        </div>
                        <div className="flex items-center">
                          <Gift className="w-4 h-4 mr-2" />
                          <span>Type: <span className="text-emirates-gold-400">{offer.urgency}</span></span>
                        </div>
                      </div>

                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Button className="w-full bg-emirates-gold-500 hover:bg-emirates-gold-600">
                          Learn More
                        </Button>
                      </motion.div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Offer Statistics */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {[
                { label: 'Total Savings', value: '₹50,000+', icon: TrendingUp },
                { label: 'Active Offers', value: currentOffers.length, icon: Gift },
                { label: 'Happy Customers', value: '946', icon: Heart },
                { label: 'Weekly Visitors', value: '2,340', icon: Zap }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center p-4 bg-gray-900/50 rounded-lg border border-gray-700"
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <stat.icon className="w-6 h-6 mx-auto mb-2 text-emirates-gold-500" />
                  <div className="text-xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}

        {/* Enhanced Loyalty Program */}
        {activeTab === 'loyalty' && (
          <motion.div
            key="loyalty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="max-w-6xl mx-auto p-8 bg-gradient-to-r from-emirates-gold-50/10 to-emirates-cream-50/10 backdrop-blur-sm border border-emirates-gold-500/30 mb-12">
              <div className="text-center mb-8">
                <motion.div 
                  className="w-24 h-24 bg-emirates-gold-500 rounded-full flex items-center justify-center mx-auto mb-4"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                >
                  <Crown className="w-12 h-12 text-white" />
                </motion.div>
                <h3 className="elegant-text text-4xl font-bold text-white mb-4">
                  {loyaltyProgram.title}
                </h3>
                <p className="text-xl text-gray-300">
                  {loyaltyProgram.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {loyaltyProgram.benefits.map((level, index) => (
                  <motion.div
                    key={level.level}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    onClick={() => setSelectedLoyaltyLevel(level.level)}
                    className="cursor-pointer"
                  >
                    <Card className={`h-full p-6 transition-all duration-300 ${
                      selectedLoyaltyLevel === level.level 
                        ? 'border-2 border-emirates-gold-500 bg-emirates-gold-500/10 scale-105' 
                        : 'border border-gray-700 bg-gray-900/50 hover:border-emirates-gold-500/50'
                    }`}>
                      <div className="text-center mb-6">
                        <div className="text-4xl mb-3">{level.icon}</div>
                        <h4 className="text-2xl font-bold text-white mb-2">
                          {level.level}
                        </h4>
                        <p className="text-emirates-gold-400 font-semibold">
                          {level.points} points
                        </p>
                        <p className="text-sm text-gray-400 mt-1">
                          {level.pointsEarned}
                        </p>
                      </div>

                      <div className="mb-6">
                        <div className="text-sm text-emirates-gold-400 font-medium mb-3">
                          {level.perks}
                        </div>
                        <ul className="space-y-2">
                          {level.benefits.map((benefit, benefitIndex) => (
                            <li key={benefitIndex} className="flex items-center text-gray-300 text-sm">
                              <Star className="w-4 h-4 text-emirates-gold-500 mr-2 flex-shrink-0" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="mt-4"
                      >
                        <Button 
                          size="sm" 
                          className={`w-full ${
                            selectedLoyaltyLevel === level.level 
                              ? 'bg-emirates-gold-500 hover:bg-emirates-gold-600' 
                              : 'bg-gray-700 hover:bg-gray-600'
                          }`}
                        >
                          {selectedLoyaltyLevel === level.level ? 'Current Level' : 'Learn More'}
                        </Button>
                      </motion.div>
                    </Card>
                  </motion.div>
                ))}
              </div>

              <div className="text-center mt-8">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="bg-emirates-gold-500 hover:bg-emirates-gold-600">
                    Join Loyalty Program
                  </Button>
                </motion.div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Enhanced Special Events */}
        {activeTab === 'events' && (
          <motion.div
            key="events"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {events.map((event, index) => (
                <motion.div
                  key={event.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="h-full p-6 bg-gray-900/80 backdrop-blur-sm border border-gray-700 hover:border-emirates-gold-500/50 transition-all duration-300">
                    {/* Event Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-emirates-burgundy-500 rounded-full flex items-center justify-center mr-4">
                          <Calendar className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold text-white text-lg">
                            {event.title}
                          </h3>
                          <span className="px-2 py-1 bg-emirates-gold-500/20 text-emirates-gold-400 rounded text-xs">
                            {event.category}
                          </span>
                        </div>
                      </div>
                      <div className={`px-2 py-1 rounded text-xs font-medium ${
                        event.spotsLeft <= 5 
                          ? 'bg-red-100 text-red-600' 
                          : 'bg-green-100 text-green-600'
                      }`}>
                        {event.spotsLeft} left
                      </div>
                    </div>

                    <p className="text-gray-300 mb-4 leading-relaxed">
                      {event.description}
                    </p>

                    {/* Event Details */}
                    <div className="space-y-2 mb-4 text-sm text-gray-400">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-2" />
                        <span>{event.spots}</span>
                      </div>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 mr-2" />
                        <span>{event.difficulty} level</span>
                      </div>
                    </div>

                    {/* What's Included */}
                    <div className="mb-6">
                      <div className="text-sm font-medium text-white mb-2">What's included:</div>
                      <div className="flex flex-wrap gap-1">
                        {event.includes.map((item, idx) => (
                          <span key={idx} className="px-2 py-1 bg-emirates-gold-500/20 text-emirates-gold-400 rounded text-xs">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Price and Book Button */}
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-emirates-gold-400 text-lg">
                        {event.price}
                      </div>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button 
                          size="sm" 
                          className={`${
                            event.spotsLeft <= 5 
                              ? 'bg-red-500 hover:bg-red-600' 
                              : 'bg-emirates-gold-500 hover:bg-emirates-gold-600'
                          }`}
                        >
                          {event.spotsLeft <= 5 ? 'Book Now!' : 'Book Event'}
                        </Button>
                      </motion.div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Enhanced Newsletter Signup */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-emirates-gold-500/20 to-emirates-burgundy-800/20 rounded-2xl blur-xl"></div>
            <Card className="relative overflow-hidden bg-gradient-to-r from-emirates-gold-600 to-emirates-burgundy-800 text-white text-center border-2 border-emirates-gold-500/50">
              <div className="p-8 md:p-12">
                <motion.div
                  animate={{ rotate: [0, 10, 0, -10, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <Sparkles className="w-8 h-8" />
                </motion.div>
                
                <h3 className="elegant-text text-3xl font-bold mb-4">
                  Stay Updated with Exclusive Deals
                </h3>
                <p className="text-white/90 mb-8 text-lg leading-relaxed max-w-2xl mx-auto">
                  Subscribe to our newsletter for exclusive offers, new menu items, special events, and be the first to know about our cultural experiences.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto mb-6">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="flex-1 px-6 py-4 rounded-xl text-emirates-brown-800 placeholder-emirates-brown-400 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/95 backdrop-blur-sm text-lg"
                  />
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      size="lg" 
                      className="bg-white text-emirates-gold-600 hover:bg-white/90 hover:text-emirates-gold-700 font-semibold px-8 py-4 rounded-xl shadow-lg"
                    >
                      Subscribe Now
                    </Button>
                  </motion.div>
                </div>

                <div className="flex flex-wrap justify-center gap-6 text-sm text-white/80">
                  <div className="flex items-center">
                    <Gift className="w-4 h-4 mr-2" />
                    <span>Exclusive Offers</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>Event Updates</span>
                  </div>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 mr-2" />
                    <span>New Menu Items</span>
                  </div>
                </div>

                <p className="text-xs text-white/60 mt-6">
                  Join 2,000+ subscribers • No spam, unsubscribe anytime
                </p>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-4 left-4 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
              <div className="absolute bottom-4 right-4 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>
            </Card>
          </div>
        </motion.div>

        {/* Call to Action Section */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Experience dulcie Dubai?
            </h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Visit us today and discover the authentic taste of Middle Eastern cuisine in the heart of Dubai. 
              Book your table now and start earning loyalty points with every visit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="bg-emirates-gold-500 hover:bg-emirates-gold-600">
                  Book a Table
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" variant="outline" className="border-emirates-gold-500 text-emirates-gold-500 hover:bg-emirates-gold-500 hover:text-white">
                  View Menu
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SpecialOffers;