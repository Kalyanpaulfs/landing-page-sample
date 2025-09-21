import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Calendar, Users, MessageCircle, Send, CheckCircle, Star, Navigation, Shield, Zap, Heart, Award, ExternalLink, Copy, Share2 } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Button from '../components/Button';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '',
    message: '',
    occasion: '',
    dietary: ''
  });

  const [formStep, setFormStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [selectedContactMethod, setSelectedContactMethod] = useState('form');

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Address',
      details: ['123 Park Street', 'Near Flurys', 'Kolkata - 700016', 'West Bengal, India'],
      color: 'from-blue-500 to-cyan-600',
      actionText: 'Get Directions',
      href: 'https://maps.google.com',
      stats: '5 min from Park Street Metro'
    },
    {
      icon: Phone,
      title: 'Phone',
      details: ['+91 98765 43210', '+91 98765 43211', 'Landline: +91 33 1234 5678'],
      color: 'from-green-500 to-emerald-600',
      actionText: 'Call Now',
      href: 'tel:+919876543210',
      stats: 'Average response: 2 minutes'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@dulciedubai.com', 'reservations@dulciedubai.com', 'catering@dulciedubai.com'],
      color: 'from-purple-500 to-indigo-600',
      actionText: 'Send Email',
      href: 'mailto:info@dulciedubai.com',
      stats: 'Response within 2 hours'
    },
    {
      icon: Clock,
      title: 'Hours',
      details: ['Mon-Thu: 10 AM - 11 PM', 'Fri-Sat: 10 AM - 12 AM', 'Sunday: 10 AM - 11 PM'],
      color: 'from-orange-500 to-red-600',
      actionText: 'View Schedule',
      href: '#schedule',
      stats: 'Extended weekend hours'
    },
  ];

  const occasions = [
    { value: 'casual', label: 'Casual Dining' },
    { value: 'birthday', label: 'Birthday Celebration' },
    { value: 'anniversary', label: 'Anniversary' },
    { value: 'business', label: 'Business Meeting' },
    { value: 'date', label: 'Romantic Date' },
    { value: 'family', label: 'Family Gathering' },
    { value: 'other', label: 'Other Special Occasion' }
  ];

  const timeSlots = [
    '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
    '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
    '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
    '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM',
    '10:00 PM', '10:30 PM', '11:00 PM'
  ];

  const contactMethods = [
    {
      id: 'form',
      title: 'Online Form',
      description: 'Complete reservation form',
      icon: Send,
      color: 'from-blue-500 to-cyan-600',
      time: '5 minutes'
    },
    {
      id: 'whatsapp',
      title: 'WhatsApp',
      description: 'Instant messaging',
      icon: MessageCircle,
      color: 'from-green-500 to-emerald-600',
      time: '1 minute'
    },
    {
      id: 'phone',
      title: 'Phone Call',
      description: 'Speak directly with us',
      icon: Phone,
      color: 'from-purple-500 to-indigo-600',
      time: '2 minutes'
    }
  ];

  const serviceFeatures = [
    {
      icon: Shield,
      title: 'Confirmed Reservations',
      description: 'Instant confirmation via SMS & email'
    },
    {
      icon: Zap,
      title: 'Quick Response',
      description: 'Average response time under 5 minutes'
    },
    {
      icon: Heart,
      title: 'Personal Service',
      description: 'Dedicated staff for special occasions'
    },
    {
      icon: Award,
      title: 'Satisfaction Guaranteed',
      description: '99.5% customer satisfaction rate'
    }
  ];

  // Simulate available slots based on selected date
  useEffect(() => {
    if (formData.date) {
      // Simulate some slots being unavailable
      const unavailable = ['12:00 PM', '1:00 PM', '7:00 PM', '8:00 PM'];
      const available = timeSlots.filter(slot => !unavailable.includes(slot));
      setAvailableSlots(available);
    }
  }, [formData.date]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateStep = (step: number) => {
    const errors: Record<string, string> = {};
    
    if (step === 1) {
      if (!formData.name.trim()) errors.name = 'Name is required';
      if (!formData.email.trim()) errors.email = 'Email is required';
      if (!formData.phone.trim()) errors.phone = 'Phone is required';
      if (!/^\S+@\S+\.\S+$/.test(formData.email)) errors.email = 'Invalid email format';
    }
    
    if (step === 2) {
      if (!formData.date) errors.date = 'Date is required';
      if (!formData.time) errors.time = 'Time is required';
      if (!formData.guests) errors.guests = 'Number of guests is required';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep(1) || !validateStep(2)) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 2000);
  };

  const nextStep = () => {
    if (validateStep(formStep)) {
      setFormStep(prev => Math.min(prev + 1, 3));
    }
  };

  const prevStep = () => {
    setFormStep(prev => Math.max(prev - 1, 1));
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-emirates-burgundy-950">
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
            title="Contact & Reservations"
            subtitle="Get in Touch with Us for the Best Emirates Experience"
            showArabic={true}
          />
        </motion.div>

        {/* Contact Method Selection */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mt-12 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {contactMethods.map((method, index) => (
            <motion.button
              key={method.id}
              onClick={() => setSelectedContactMethod(method.id)}
              className={`relative overflow-hidden px-6 py-4 rounded-2xl font-medium transition-all duration-300 border-2 ${
                selectedContactMethod === method.id
                  ? 'bg-emirates-gold-500 text-white shadow-2xl border-emirates-gold-500 scale-110'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-emirates-gold-500/20 hover:text-emirates-gold-400 border-gray-700 hover:border-emirates-gold-500/50'
              }`}
              whileHover={{ scale: selectedContactMethod === method.id ? 1.1 : 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 bg-gradient-to-r ${method.color} rounded-full flex items-center justify-center`}>
                  <method.icon className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="font-semibold">{method.title}</div>
                  <div className="text-xs opacity-75">{method.time} • {method.description}</div>
                </div>
              </div>
              
              {selectedContactMethod === method.id && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-emirates-gold-500/20 to-emirates-burgundy-500/20 rounded-2xl"
                  layoutId="activeContactMethod"
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Enhanced Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl font-bold text-white mb-8">
              Visit Us Today
            </h3>
            
            <div className="space-y-6 mb-8">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <Card className="p-6 bg-gray-900/80 backdrop-blur-sm border border-gray-700 hover:border-emirates-gold-500/50 transition-all duration-300">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className={`w-12 h-12 bg-gradient-to-r ${info.color} rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg`}>
                          <info.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="text-xl font-bold text-white mb-2">
                            {info.title}
                          </h4>
                          <div className="space-y-1 mb-3">
                            {info.details.map((detail, detailIndex) => (
                              <p key={detailIndex} className="text-gray-300 flex items-center">
                                {detailIndex === 0 && info.title === 'Phone' && (
                                  <button 
                                    onClick={() => copyToClipboard(detail)}
                                    className="mr-2 p-1 hover:bg-gray-700 rounded"
                                  >
                                    <Copy className="w-3 h-3" />
                                  </button>
                                )}
                                {detail}
                              </p>
                            ))}
                          </div>
                          <p className="text-sm text-emirates-gold-400">{info.stats}</p>
                        </div>
                      </div>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button 
                          size="sm"
                          className="bg-emirates-gold-500 hover:bg-emirates-gold-600"
                          onClick={() => window.open(info.href, '_blank')}
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          {info.actionText}
                        </Button>
                      </motion.div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Service Features */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {serviceFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="text-center p-4 bg-gray-900/50 rounded-lg border border-gray-700"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <feature.icon className="w-8 h-8 mx-auto mb-2 text-emirates-gold-500" />
                  <h4 className="font-semibold text-white text-sm mb-1">{feature.title}</h4>
                  <p className="text-xs text-gray-400">{feature.description}</p>
                </motion.div>
              ))}
            </div>

            {/* Enhanced Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-0 overflow-hidden bg-gray-900/80 backdrop-blur-sm border border-gray-700">
                <div className="h-64 bg-gradient-to-br from-emirates-gold-500/20 to-emirates-burgundy-500/20 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <MapPin className="w-12 h-12 mx-auto mb-3 text-emirates-gold-400" />
                      <p className="font-semibold text-lg mb-2">Interactive Map</p>
                      <p className="text-sm opacity-75 mb-4">123 Park Street, Kolkata</p>
                      <div className="flex justify-center space-x-4">
                        <Button size="sm" className="bg-emirates-gold-500 hover:bg-emirates-gold-600">
                          <Navigation className="w-4 h-4 mr-2" />
                          Get Directions
                        </Button>
                        <Button size="sm" variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900">
                          <Share2 className="w-4 h-4 mr-2" />
                          Share Location
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </motion.div>

          {/* Enhanced Multi-Step Reservation Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="p-8 bg-gray-900/80 backdrop-blur-sm border border-gray-700">
              <AnimatePresence mode="wait">
                {!submitSuccess ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-3xl font-bold text-white">
                        Make a Reservation
                      </h3>
                      <div className="flex space-x-2">
                        {[1, 2, 3].map((step) => (
                          <div
                            key={step}
                            className={`w-3 h-3 rounded-full transition-colors ${
                              step <= formStep ? 'bg-emirates-gold-500' : 'bg-gray-600'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <form onSubmit={handleSubmit}>
                      <AnimatePresence mode="wait">
                        {formStep === 1 && (
                          <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            className="space-y-6"
                          >
                            <div className="text-center mb-6">
                              <h4 className="text-xl font-semibold text-white mb-2">Personal Information</h4>
                              <p className="text-gray-400">Let us know who's joining us</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                  Full Name *
                                </label>
                                <input
                                  type="text"
                                  name="name"
                                  value={formData.name}
                                  onChange={handleInputChange}
                                  className={`w-full px-4 py-3 bg-gray-800 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emirates-gold-500 transition-colors ${
                                    formErrors.name ? 'border-red-500' : 'border-gray-600'
                                  }`}
                                  placeholder="Enter your full name"
                                />
                                {formErrors.name && (
                                  <p className="text-red-400 text-sm mt-1">{formErrors.name}</p>
                                )}
                              </div>
                              
                              <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                  Email Address *
                                </label>
                                <input
                                  type="email"
                                  name="email"
                                  value={formData.email}
                                  onChange={handleInputChange}
                                  className={`w-full px-4 py-3 bg-gray-800 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emirates-gold-500 transition-colors ${
                                    formErrors.email ? 'border-red-500' : 'border-gray-600'
                                  }`}
                                  placeholder="Enter your email"
                                />
                                {formErrors.email && (
                                  <p className="text-red-400 text-sm mt-1">{formErrors.email}</p>
                                )}
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-300 mb-2">
                                Phone Number *
                              </label>
                              <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                className={`w-full px-4 py-3 bg-gray-800 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emirates-gold-500 transition-colors ${
                                  formErrors.phone ? 'border-red-500' : 'border-gray-600'
                                }`}
                                placeholder="Enter your phone number"
                              />
                              {formErrors.phone && (
                                <p className="text-red-400 text-sm mt-1">{formErrors.phone}</p>
                              )}
                            </div>

                            <div className="flex justify-end">
                              <Button onClick={nextStep} className="bg-emirates-gold-500 hover:bg-emirates-gold-600">
                                Next Step
                              </Button>
                            </div>
                          </motion.div>
                        )}

                        {formStep === 2 && (
                          <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            className="space-y-6"
                          >
                            <div className="text-center mb-6">
                              <h4 className="text-xl font-semibold text-white mb-2">Reservation Details</h4>
                              <p className="text-gray-400">When would you like to visit us?</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                  Preferred Date *
                                </label>
                                <input
                                  type="date"
                                  name="date"
                                  value={formData.date}
                                  onChange={handleInputChange}
                                  min={new Date().toISOString().split('T')[0]}
                                  className={`w-full px-4 py-3 bg-gray-800 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emirates-gold-500 transition-colors ${
                                    formErrors.date ? 'border-red-500' : 'border-gray-600'
                                  }`}
                                />
                                {formErrors.date && (
                                  <p className="text-red-400 text-sm mt-1">{formErrors.date}</p>
                                )}
                              </div>
                              
                              <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                  Number of Guests *
                                </label>
                                <select
                                  name="guests"
                                  value={formData.guests}
                                  onChange={handleInputChange}
                                  className={`w-full px-4 py-3 bg-gray-800 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emirates-gold-500 transition-colors ${
                                    formErrors.guests ? 'border-red-500' : 'border-gray-600'
                                  }`}
                                >
                                  <option value="">Select guests</option>
                                  {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                                    <option key={num} value={num}>
                                      {num} {num === 1 ? 'Person' : 'People'}
                                    </option>
                                  ))}
                                  <option value="9+">9+ People (Group)</option>
                                </select>
                                {formErrors.guests && (
                                  <p className="text-red-400 text-sm mt-1">{formErrors.guests}</p>
                                )}
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-300 mb-2">
                                Preferred Time *
                              </label>
                              <div className="grid grid-cols-3 md:grid-cols-4 gap-2 max-h-32 overflow-y-auto">
                                {timeSlots.map((time) => (
                                  <button
                                    key={time}
                                    type="button"
                                    onClick={() => setFormData(prev => ({ ...prev, time }))}
                                    className={`p-2 text-sm rounded-lg border transition-all ${
                                      formData.time === time
                                        ? 'bg-emirates-gold-500 text-white border-emirates-gold-500'
                                        : availableSlots.includes(time)
                                        ? 'bg-gray-800 text-gray-300 border-gray-600 hover:border-emirates-gold-500'
                                        : 'bg-gray-700 text-gray-500 border-gray-600 cursor-not-allowed'
                                    }`}
                                    disabled={!availableSlots.includes(time)}
                                  >
                                    {time}
                                    {!availableSlots.includes(time) && (
                                      <span className="block text-xs">Booked</span>
                                    )}
                                  </button>
                                ))}
                              </div>
                              {formErrors.time && (
                                <p className="text-red-400 text-sm mt-1">{formErrors.time}</p>
                              )}
                            </div>

                            <div className="flex justify-between">
                              <Button variant="outline" onClick={prevStep} className="border-gray-600 text-gray-300">
                                Previous
                              </Button>
                              <Button onClick={nextStep} className="bg-emirates-gold-500 hover:bg-emirates-gold-600">
                                Next Step
                              </Button>
                            </div>
                          </motion.div>
                        )}

                        {formStep === 3 && (
                          <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            className="space-y-6"
                          >
                            <div className="text-center mb-6">
                              <h4 className="text-xl font-semibold text-white mb-2">Special Preferences</h4>
                              <p className="text-gray-400">Help us make your experience perfect</p>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-300 mb-2">
                                Occasion
                              </label>
                              <select
                                name="occasion"
                                value={formData.occasion}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emirates-gold-500"
                              >
                                <option value="">Select occasion (optional)</option>
                                {occasions.map(occasion => (
                                  <option key={occasion.value} value={occasion.value}>
                                    {occasion.label}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-300 mb-2">
                                Dietary Requirements
                              </label>
                              <input
                                type="text"
                                name="dietary"
                                value={formData.dietary}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emirates-gold-500"
                                placeholder="Any allergies or dietary preferences?"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-300 mb-2">
                                Special Requests or Message
                              </label>
                              <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleInputChange}
                                rows={4}
                                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emirates-gold-500"
                                placeholder="Any special requests, occasion details, or messages for our team..."
                              />
                            </div>

                            <div className="flex justify-between">
                              <Button variant="outline" onClick={prevStep} className="border-gray-600 text-gray-300">
                                Previous
                              </Button>
                              <Button 
                                type="submit" 
                                disabled={isSubmitting}
                                className="bg-emirates-gold-500 hover:bg-emirates-gold-600 disabled:opacity-50"
                              >
                                {isSubmitting ? (
                                  <div className="flex items-center">
                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                                    Processing...
                                  </div>
                                ) : (
                                  <>
                                    <Send className="w-5 h-5 mr-2" />
                                    Complete Reservation
                                  </>
                                )}
                              </Button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">Reservation Confirmed!</h3>
                    <p className="text-gray-300 mb-6">
                      Thank you for choosing dulcie Dubai! We've sent a confirmation to your email and SMS.
                    </p>
                    <div className="bg-gray-800/50 rounded-lg p-4 mb-6">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-400">Name:</span>
                          <span className="text-white ml-2">{formData.name}</span>
                        </div>
                        <div>
                          <span className="text-gray-400">Date:</span>
                          <span className="text-white ml-2">{formData.date}</span>
                        </div>
                        <div>
                          <span className="text-gray-400">Time:</span>
                          <span className="text-white ml-2">{formData.time}</span>
                        </div>
                        <div>
                          <span className="text-gray-400">Guests:</span>
                          <span className="text-white ml-2">{formData.guests}</span>
                        </div>
                      </div>
                    </div>
                    <Button 
                      onClick={() => {
                        setSubmitSuccess(false);
                        setFormStep(1);
                        setFormData({
                          name: '', email: '', phone: '', date: '', time: '', 
                          guests: '', message: '', occasion: '', dietary: ''
                        });
                      }}
                      className="bg-emirates-gold-500 hover:bg-emirates-gold-600"
                    >
                      Make Another Reservation
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>
        </div>

        {/* Enhanced Additional Contact Options */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">More Ways to Connect</h3>
            <p className="text-gray-300 text-lg">Choose the method that works best for you</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <Card className="text-center p-8 bg-gray-900/80 backdrop-blur-sm border border-gray-700 hover:border-green-500/50 transition-all duration-300 h-full">
                <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <MessageCircle className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-2xl font-bold text-white mb-3">
                  WhatsApp Ordering
                </h4>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Order directly through WhatsApp for quick and easy service. Get instant confirmation and track your order.
                </p>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-center text-sm text-gray-400">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
                    <span>Instant responses</span>
                  </div>
                  <div className="flex items-center justify-center text-sm text-gray-400">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
                    <span>Order tracking</span>
                  </div>
                  <div className="flex items-center justify-center text-sm text-gray-400">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
                    <span>24/7 availability</span>
                  </div>
                </div>
                <Button className="w-full bg-green-500 hover:bg-green-600">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Chat on WhatsApp
                </Button>
              </Card>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Card className="text-center p-8 bg-gray-900/80 backdrop-blur-sm border border-gray-700 hover:border-purple-500/50 transition-all duration-300 h-full">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Calendar className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-2xl font-bold text-white mb-3">
                  Event Catering
                </h4>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Book us for weddings, corporate events, and special occasions. Custom menus and professional service.
                </p>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-center text-sm text-gray-400">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>Custom menus</span>
                  </div>
                  <div className="flex items-center justify-center text-sm text-gray-400">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>Professional service</span>
                  </div>
                  <div className="flex items-center justify-center text-sm text-gray-400">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    <span>Event planning support</span>
                  </div>
                </div>
                <Button className="w-full bg-purple-500 hover:bg-purple-600">
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Catering
                </Button>
              </Card>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Card className="text-center p-8 bg-gray-900/80 backdrop-blur-sm border border-gray-700 hover:border-emirates-gold-500/50 transition-all duration-300 h-full">
                <div className="w-20 h-20 bg-gradient-to-r from-emirates-gold-500 to-emirates-burgundy-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-2xl font-bold text-white mb-3">
                  Group Bookings
                </h4>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Special arrangements for large groups and family gatherings. Dedicated seating and personalized service.
                </p>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-center text-sm text-gray-400">
                    <Heart className="w-4 h-4 mr-2 text-red-400" />
                    <span>Private seating areas</span>
                  </div>
                  <div className="flex items-center justify-center text-sm text-gray-400">
                    <Heart className="w-4 h-4 mr-2 text-red-400" />
                    <span>Group discounts</span>
                  </div>
                  <div className="flex items-center justify-center text-sm text-gray-400">
                    <Heart className="w-4 h-4 mr-2 text-red-400" />
                    <span>Special occasion setup</span>
                  </div>
                </div>
                <Button className="w-full bg-emirates-gold-500 hover:bg-emirates-gold-600">
                  <Users className="w-5 h-5 mr-2" />
                  Inquire Now
                </Button>
              </Card>
            </motion.div>
          </div>
        </motion.div>

        {/* Contact Stats & Social Proof */}
        <motion.div
          className="mt-16 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Reservations Made', value: '2,500+', icon: Calendar },
              { label: 'Response Time', value: '< 5 min', icon: Clock },
              { label: 'Satisfaction Rate', value: '99.5%', icon: Star },
              { label: 'Events Catered', value: '150+', icon: Award }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center p-4 bg-gray-900/50 rounded-lg border border-gray-700"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <stat.icon className="w-8 h-8 mx-auto mb-2 text-emirates-gold-500" />
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;