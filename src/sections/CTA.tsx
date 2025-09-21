import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Star, 
  Heart, 
  Coffee, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  Twitter, 
  Youtube,
  Calendar,
  Gift,
  Users,
  Award
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Button from '../components/Button';

const CTA: React.FC = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const ctaOptions = [
    {
      icon: MapPin,
      title: 'Visit Us Today',
      description: 'Experience the authentic taste of Dubai in the heart of Kolkata',
      action: 'Get Directions',
      color: 'emirates-gold-500',
      bgColor: 'emirates-gold-50',
    },
    {
      icon: Phone,
      title: 'Order Now',
      description: 'Call us for quick orders and home delivery within Kolkata',
      action: 'Call +91 98765 43210',
      color: 'emirates-burgundy-500',
      bgColor: 'emirates-burgundy-50',
    },
    {
      icon: Calendar,
      title: 'Book a Table',
      description: 'Reserve your table for the perfect Emirates dining experience',
      action: 'Make Reservation',
      color: 'emirates-gold-500',
      bgColor: 'emirates-gold-50',
    },
    {
      icon: Gift,
      title: 'Special Offers',
      description: 'Discover exclusive deals and loyalty rewards for our valued customers',
      action: 'View Offers',
      color: 'emirates-burgundy-500',
      bgColor: 'emirates-burgundy-50',
    },
  ];

  const socialLinks = [
    { icon: Instagram, name: 'Instagram', url: '#', followers: '12.5K' },
    { icon: Facebook, name: 'Facebook', url: '#', followers: '8.2K' },
    { icon: Twitter, name: 'Twitter', url: '#', followers: '5.8K' },
    { icon: Youtube, name: 'YouTube', url: '#', followers: '3.1K' },
  ];

  const quickStats = [
    { number: '1000+', label: 'Happy Customers', icon: Users },
    { number: '50+', label: 'Authentic Desserts', icon: Star },
    { number: '4.9', label: 'Average Rating', icon: Award },
    { number: '3+', label: 'Years of Excellence', icon: Coffee },
  ];

  return (
    <section id="cta" className="py-20 relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-emirates-burgundy-950">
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
            title="Ready to Experience Dubai's Finest?"
            subtitle="Join thousands of satisfied customers who have discovered the authentic taste of Emirates cuisine"
            showArabic={true}
          />
        </motion.div>

        {/* Main CTA Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {ctaOptions.map((option, index) => (
            <motion.div
              key={option.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onHoverStart={() => setHoveredCard(index)}
              onHoverEnd={() => setHoveredCard(null)}
            >
              <Card className={`h-full transition-all duration-300 bg-gray-900/80 backdrop-blur-sm border border-gray-700 ${
                hoveredCard === index 
                  ? 'transform scale-105 shadow-2xl border-emirates-gold-500/50' 
                  : 'hover:border-gray-600'
              }`}>
                <div className="p-6 text-center">
                  <motion.div 
                    className={`w-16 h-16 bg-emirates-gold-500 rounded-full flex items-center justify-center mx-auto mb-4`}
                    animate={hoveredCard === index ? { rotate: 360 } : { rotate: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <option.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  
                  <h3 className="elegant-text text-xl font-bold text-white mb-3">
                    {option.title}
                  </h3>
                  
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {option.description}
                  </p>
                  
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button className="w-full bg-emirates-gold-500 hover:bg-emirates-gold-600">
                      {option.action}
                    </Button>
                  </motion.div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Social Media Section */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Card className="max-w-4xl mx-auto p-8 bg-gray-900/80 backdrop-blur-sm border border-gray-700">
            <div className="text-center mb-8">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 bg-emirates-gold-500 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <Heart className="w-8 h-8 text-white" />
              </motion.div>
              <h3 className="elegant-text text-3xl font-bold text-white mb-4">
                Follow Our Journey
              </h3>
              <p className="text-gray-300 text-lg">
                Stay connected with us on social media for daily updates, behind-the-scenes content, 
                and exclusive offers.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  className="group"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 bg-gray-800/50 border border-gray-700 group-hover:border-emirates-gold-500/50">
                    <div className="w-12 h-12 bg-emirates-gold-500 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-emirates-gold-600 transition-colors">
                      <social.icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-bold text-white mb-1">
                      {social.name}
                    </h4>
                    <p className="text-sm text-gray-400">
                      {social.followers} followers
                    </p>
                  </Card>
                </motion.a>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {quickStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <Card className="p-6 bg-gray-900/50 backdrop-blur-sm border border-gray-700 hover:border-emirates-gold-500/50 transition-all duration-300">
                  <motion.div
                    className="w-16 h-16 bg-emirates-gold-500 rounded-full flex items-center justify-center mx-auto mb-4"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  >
                    <stat.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <div className="elegant-text text-3xl font-bold text-white mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-300">
                    {stat.label}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute inset-0 bg-emirates-gold-500/10 rounded-2xl blur-xl"></div>
            <Card className="relative p-8 md:p-12 bg-gray-900/80 backdrop-blur-sm border border-gray-700">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-20 h-20 bg-emirates-gold-500 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <Star className="w-10 h-10 text-white" />
              </motion.div>
              
              <h3 className="elegant-text text-3xl font-bold text-white mb-4">
                Experience the Magic of Dubai in Kolkata
              </h3>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                From traditional Knafeh to authentic Arabic coffee, every bite tells a story of 
                cultural heritage and culinary excellence. Join us in celebrating the rich flavors 
                of the Middle East right here in the heart of Kolkata.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="w-full sm:w-auto bg-emirates-gold-500 hover:bg-emirates-gold-600">
                    <MapPin className="w-5 h-5 mr-2" />
                    Visit Us Today
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-emirates-gold-600"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Order Now
                  </Button>
                </motion.div>
              </div>
            </Card>
          </div>
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          className="absolute top-20 left-10 w-16 h-16 bg-white/5 rounded-full backdrop-blur-sm"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-12 h-12 bg-white/5 rounded-full backdrop-blur-sm"
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </section>
  );
};

export default CTA;