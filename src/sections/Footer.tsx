import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Star, 
  Instagram, 
  Facebook, 
  Twitter, 
  Youtube,
  Heart,
  ArrowUp,
  Send,
  CheckCircle,
  Users,
  Award,
  Coffee
} from 'lucide-react';
import Button from '../components/Button';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail('');
    }
  };

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  const menuCategories = [
    { name: 'Traditional Desserts', href: '#menu' },
    { name: 'Beverages', href: '#menu' },
    { name: 'Modern Fusion', href: '#menu' },
    { name: 'Light Bites', href: '#menu' },
  ];

  const services = [
    { name: 'Dine In', href: '#contact' },
    { name: 'Home Delivery', href: '#contact' },
    { name: 'Catering', href: '#contact' },
    { name: 'Private Events', href: '#contact' },
  ];

  const socialLinks = [
    { icon: Instagram, name: 'Instagram', url: '#', followers: '12.5K' },
    { icon: Facebook, name: 'Facebook', url: '#', followers: '8.2K' },
    { icon: Twitter, name: 'Twitter', url: '#', followers: '5.8K' },
    { icon: Youtube, name: 'YouTube', url: '#', followers: '3.1K' },
  ];

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Address',
      details: ['123 Park Street', 'Near Flurys', 'Kolkata - 700016', 'West Bengal, India'],
    },
    {
      icon: Phone,
      title: 'Phone',
      details: ['+91 98765 43210', '+91 98765 43211', 'Landline: +91 33 1234 5678'],
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@dulcedubai.com', 'reservations@dulcedubai.com', 'catering@dulcedubai.com'],
    },
    {
      icon: Clock,
      title: 'Hours',
      details: ['Mon-Thu: 10 AM - 11 PM', 'Fri-Sat: 10 AM - 12 AM', 'Sunday: 10 AM - 11 PM'],
    },
  ];

  const quickStats = [
    { number: '1000+', label: 'Happy Customers', icon: Users },
    { number: '50+', label: 'Authentic Recipes', icon: Star },
    { number: '3+', label: 'Years of Excellence', icon: Award },
    { number: '24/7', label: 'Online Ordering', icon: Coffee },
  ];

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-emirates-brown-900 via-emirates-brown-800 to-black text-white">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-1/4 w-64 h-64 bg-emirates-gold-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-1/4 w-80 h-80 bg-emirates-burgundy-500/5 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 arabic-pattern-bg opacity-3"></div>
      </div>

      {/* Quick Stats Banner */}
      <div className="relative border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {quickStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  className="w-16 h-16 bg-emirates-gold-500 rounded-full flex items-center justify-center mx-auto mb-4"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <stat.icon className="w-8 h-8 text-white" />
                </motion.div>
                <div className="text-3xl font-bold text-emirates-gold-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-white/80 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center space-x-2 mb-6">
              <motion.div 
                className="w-10 h-10 bg-emirates-gold-500 rounded-full flex items-center justify-center"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <Star className="w-6 h-6 text-white" />
              </motion.div>
              <div>
                <span className="arabic-text text-xl font-bold">دبي الحلوة</span>
                <h3 className="elegant-text text-2xl font-bold">Dulce Dubai</h3>
              </div>
            </div>
            
            <p className="text-white/80 mb-6 leading-relaxed">
              Experience the authentic taste of Emirates desserts in the heart of Kolkata. 
              We bring you traditional Middle Eastern flavors with a touch of Bengali hospitality.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  className="w-10 h-10 bg-emirates-gold-500 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-emirates-gold-600"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-5 h-5 text-white" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="elegant-text text-xl font-bold mb-6 text-emirates-gold-400">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-emirates-gold-400 transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Menu Categories */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="elegant-text text-xl font-bold mb-6 text-emirates-gold-400">Our Menu</h4>
            <ul className="space-y-3 mb-8">
              {menuCategories.map((category) => (
                <li key={category.name}>
                  <a
                    href={category.href}
                    className="text-white/80 hover:text-emirates-gold-400 transition-colors duration-200"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
            
            <h4 className="elegant-text text-xl font-bold mb-6 text-emirates-gold-400">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    className="text-white/80 hover:text-emirates-gold-400 transition-colors duration-200"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="elegant-text text-xl font-bold mb-6 text-emirates-gold-400">Contact Info</h4>
            <div className="space-y-4">
              {contactInfo.map((info) => (
                <div key={info.title} className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-emirates-gold-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <info.icon className="w-3 h-3 text-white" />
                  </div>
                  <div>
                    <h5 className="font-medium text-emirates-gold-400 mb-1">
                      {info.title}
                    </h5>
                    <div className="space-y-1">
                      {info.details.map((detail) => (
                        <p key={detail} className="text-white/80 text-sm">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Newsletter Signup */}
        <motion.div
          className="mt-16 pt-8 border-t border-white/20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-2xl mx-auto text-center">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 bg-emirates-gold-500 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <Send className="w-8 h-8 text-white" />
            </motion.div>
            
            <h4 className="elegant-text text-2xl font-bold mb-4">
              Stay Updated with Our Latest Offers
            </h4>
            <p className="text-white/80 mb-6">
              Subscribe to our newsletter for exclusive deals, new menu items, and special events.
            </p>
            
            <AnimatePresence mode="wait">
              {!subscribed ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 px-4 py-3 rounded-lg text-emirates-brown-800 placeholder-emirates-brown-400 focus:outline-none focus:ring-2 focus:ring-emirates-gold-500"
                    required
                  />
                  <Button 
                    type="submit"
                    className="bg-emirates-gold-500 hover:bg-emirates-gold-600"
                  >
                    Subscribe
                  </Button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  className="flex items-center justify-center space-x-2 text-emirates-gold-400"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <CheckCircle className="w-6 h-6" />
                  <span className="text-lg font-semibold">Thank you for subscribing!</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="relative bg-black/50 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-white/80">
              <span>© 2024 Dulce Dubai. All rights reserved.</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>Made with love in Kolkata</span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-white/80">
              <a href="#" className="hover:text-emirates-gold-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-emirates-gold-400 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-emirates-gold-400 transition-colors">
                Refund Policy
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 w-12 h-12 bg-emirates-gold-500 rounded-full flex items-center justify-center shadow-lg hover:bg-emirates-gold-600 transition-all duration-300 z-50"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
          >
            <ArrowUp className="w-6 h-6 text-white" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;