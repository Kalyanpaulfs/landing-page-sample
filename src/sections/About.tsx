import React, { useState } from 'react';
import { Heart, Users, Award, Globe, Star, Coffee } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';

// Import the our story image
import ourStoryImage from '../assets/our_story.png';

const About: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: Heart,
      title: 'Authentic Recipes',
      description: 'Traditional Emirates desserts passed down through generations, prepared with love and authenticity.',
      color: 'from-red-500 to-pink-500',
      stats: '50+ Recipes'
    },
    {
      icon: Users,
      title: 'Cultural Bridge',
      description: 'Bringing together Dubai\'s rich culinary heritage with Kolkata\'s warm hospitality.',
      color: 'from-blue-500 to-cyan-500',
      stats: '2 Cultures'
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Only the finest ingredients imported directly from the Middle East for authentic taste.',
      color: 'from-yellow-500 to-orange-500',
      stats: '100% Premium'
    },
    {
      icon: Globe,
      title: 'Global Experience',
      description: 'Experience the flavors of Dubai without leaving the comfort of your city.',
      color: 'from-green-500 to-emerald-500',
      stats: 'Worldwide Taste'
    },
  ];

  const timeline = [
    {
      year: '2021',
      title: 'The Vision',
      description: 'Founded with a dream to bring authentic Emirates desserts to Kolkata'
    },
    {
      year: '2022', 
      title: 'First Location',
      description: 'Opened our flagship store on Park Street, introducing Kolkata to Dubai flavors'
    },
    {
      year: '2023',
      title: 'Recognition',
      description: 'Awarded "Best Middle Eastern Desserts" by Kolkata Food Awards'
    },
    {
      year: '2024',
      title: 'Expansion',
      description: 'Launched online ordering and catering services across Kolkata'
    }
  ];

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
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="about" className="py-20 relative overflow-hidden bg-gradient-to-br from-dubai-navy-900 via-dubai-navy-800 to-spice-brown-900">
      {/* Background Elements */}
      <div className="absolute inset-0 arabic-pattern-bg opacity-5"></div>
      <div className="absolute top-20 right-10 w-32 h-32 bg-dubai-gold-400/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-40 left-10 w-40 h-40 bg-indian-saffron-400/10 rounded-full blur-xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <SectionTitle
            title="Our Story"
            subtitle="Where Dubai's Culinary Heritage Meets Kolkata's Food Culture"
            showArabic={true}
          />
        </motion.div>

        {/* Main Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center mt-16">
          {/* Story Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="space-y-4 sm:space-y-6">
              <h3 className="elegant-text text-2xl sm:text-3xl font-bold text-warm-cream-200 text-shadow-gold">
                A Journey from Dubai to Kolkata
              </h3>
              
              <div className="space-y-4">
                <motion.p 
                  className="text-base sm:text-lg text-warm-cream-300 leading-relaxed"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  Dulce Dubai was born from a simple yet profound desire: to bring the authentic taste 
                  of Emirates desserts to the food-loving people of Kolkata. Our founder, having spent 
                  years in Dubai experiencing the rich culinary traditions of the Middle East, returned 
                  to Kolkata with a mission to share these exquisite flavors with fellow food enthusiasts.
                </motion.p>
                
                <motion.p 
                  className="text-base sm:text-lg text-warm-cream-300 leading-relaxed"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                >
                  We believe that food is more than just sustenance—it's a bridge between cultures, 
                  a way to connect hearts across continents. Every dessert we serve tells a story of 
                  tradition, craftsmanship, and the warm hospitality that defines both Dubai and Kolkata.
                </motion.p>
                
                <motion.p 
                  className="text-base sm:text-lg text-warm-cream-300 leading-relaxed"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                >
                  From the bustling streets of Dubai to the vibrant lanes of Park Street, we've brought 
                  together the best of both worlds, creating a unique dining experience that celebrates 
                  the rich tapestry of Middle Eastern and Bengali culinary traditions.
                </motion.p>
              </div>

              {/* Quick Stats */}
              <motion.div 
                className="grid grid-cols-3 gap-4 mt-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1 }}
              >
                <div className="text-center p-3 bg-dubai-gold-500/20 rounded-lg backdrop-blur-sm">
                  <div className="text-2xl font-bold text-dubai-gold-400">3+</div>
                  <div className="text-xs text-warm-cream-400">Years</div>
                </div>
                <div className="text-center p-3 bg-indian-saffron-500/20 rounded-lg backdrop-blur-sm">
                  <div className="text-2xl font-bold text-indian-saffron-400">1000+</div>
                  <div className="text-xs text-warm-cream-400">Customers</div>
                </div>
                <div className="text-center p-3 bg-fusion-burgundy-500/20 rounded-lg backdrop-blur-sm">
                  <div className="text-2xl font-bold text-fusion-burgundy-400">50+</div>
                  <div className="text-xs text-warm-cream-400">Desserts</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Enhanced Visual Section with Real Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Main Image Container */}
            <div className="relative h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden">
              {/* Animated Background */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-dubai-gold-400 via-indian-saffron-400 to-fusion-burgundy-400"
                animate={{ 
                  background: [
                    "linear-gradient(45deg, #D4AF37 0%, #FF8C00 50%, #8B0000 100%)",
                    "linear-gradient(135deg, #FF8C00 0%, #8B0000 50%, #D4AF37 100%)",
                    "linear-gradient(225deg, #8B0000 0%, #D4AF37 50%, #FF8C00 100%)",
                    "linear-gradient(315deg, #D4AF37 0%, #FF8C00 50%, #8B0000 100%)"
                  ]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
              
              {/* Real Image Display */}
              <img
                src={ourStoryImage}
                alt="Our Story - Traditional Emirates Experience"
                className="absolute inset-0 w-full h-full object-cover"
                onError={(e) => {
                  // Fallback to placeholder if image doesn't load
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.parentElement?.querySelector('.fallback-bg')?.classList.remove('hidden');
                }}
              />
              
              {/* Fallback Background */}
              <div className="fallback-bg hidden absolute inset-0 bg-black/40">
                <div className="text-center text-white">
                  <motion.div 
                    className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <Coffee className="w-12 h-12 text-white" />
                  </motion.div>
                  <motion.p 
                    className="text-lg font-medium mb-2"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 }}
                  >
                    Traditional Emirates Experience
                  </motion.p>
                  <motion.p 
                    className="text-sm opacity-75"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1 }}
                  >
                    Authentic recipes, premium ingredients
                  </motion.p>
                </div>
              </div>

              {/* Pattern Overlay */}
              <div className="absolute inset-0 arabic-pattern-bg opacity-20"></div>
              <div className="absolute inset-0 indian-mandala-bg opacity-15"></div>
            </div>
            
            {/* Floating Elements */}
            <motion.div 
              className="absolute -top-4 -right-4 w-20 h-20 bg-dubai-gold-400/40 rounded-full backdrop-blur-sm"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.div 
              className="absolute -bottom-4 -left-4 w-16 h-16 bg-indian-saffron-400/40 rounded-full backdrop-blur-sm"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div 
              className="absolute top-1/2 -left-2 w-12 h-12 bg-fusion-burgundy-400/40 rounded-full backdrop-blur-sm"
              animate={{ x: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
          </motion.div>
        </div>

        {/* Enhanced Mission Statement */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="max-w-4xl mx-auto relative">
            <div className="absolute inset-0 bg-gradient-to-r from-dubai-gold-500/20 via-indian-saffron-500/20 to-fusion-burgundy-500/20 rounded-2xl blur-xl"></div>
            <Card className="relative p-8 bg-gradient-to-r from-dubai-gold-50 via-indian-saffron-50 to-fusion-burgundy-50 backdrop-blur-sm border border-dubai-gold-200/50">
              <div className="text-center">
                <motion.div
                  className="w-16 h-16 gradient-dubai-gold rounded-full flex items-center justify-center mx-auto mb-6"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Star className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="elegant-text text-2xl font-bold text-spice-brown-800 mb-4 text-shadow-gold">
                  Our Mission
                </h3>
                <p className="text-lg text-spice-brown-600 leading-relaxed">
                  To create a culinary sanctuary where the authentic flavors of Emirates desserts 
                  meet the warm hospitality of Kolkata, fostering cultural exchange through the 
                  universal language of food. We are committed to preserving traditional recipes 
                  while adapting them to local tastes, ensuring every guest experiences the true 
                  essence of Middle Eastern cuisine.
                </p>
              </div>
            </Card>
          </div>
        </motion.div>

        {/* Interactive Features Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-16 sm:mt-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              onHoverStart={() => setActiveFeature(index)}
              className="cursor-pointer"
            >
              <Card 
                variant="feature" 
                className={`text-center p-4 sm:p-6 h-full transition-all duration-300 ${
                  activeFeature === index 
                    ? 'transform scale-105 shadow-2xl' 
                    : 'hover:transform hover:scale-102'
                }`}
              >
                <motion.div 
                  className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r ${feature.color} rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4`}
                  animate={activeFeature === index ? { rotate: 360 } : { rotate: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <feature.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </motion.div>
                <h4 className="elegant-text text-lg sm:text-xl font-bold text-warm-cream-200 mb-2 sm:mb-3 text-shadow-gold">
                  {feature.title}
                </h4>
                <p className="text-sm sm:text-base text-warm-cream-300 mb-3">
                  {feature.description}
                </p>
                <div className="text-xs text-dubai-gold-400 font-semibold">
                  {feature.stats}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Timeline Section */}
        <motion.div 
          className="mt-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-center text-warm-cream-200 mb-12 elegant-text text-shadow-gold">
            Our Journey
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 text-center bg-gradient-to-br from-dubai-gold-50/10 to-indian-saffron-50/10 backdrop-blur-sm border border-dubai-gold-200/20">
                  <div className="text-3xl font-bold text-dubai-gold-500 mb-2">{item.year}</div>
                  <h4 className="text-lg font-semibold text-warm-cream-200 mb-2">{item.title}</h4>
                  <p className="text-sm text-warm-cream-400">{item.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Enhanced Stats Section */}
        <motion.div
          className="mt-16 sm:mt-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {[
              { number: "50+", label: "Authentic Desserts", color: "text-dubai-gold-500", icon: Heart },
              { number: "1000+", label: "Happy Customers", color: "text-indian-saffron-500", icon: Users },
              { number: "3", label: "Years of Excellence", color: "text-fusion-burgundy-500", icon: Award },
              { number: "24/7", label: "Online Ordering", color: "text-dubai-emerald-500", icon: Globe }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center p-4 bg-gradient-to-br from-white/5 to-white/10 rounded-xl backdrop-blur-sm border border-white/10"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <stat.icon className="w-8 h-8 mx-auto mb-2 text-dubai-gold-400" />
                <div className={`elegant-text text-2xl sm:text-3xl lg:text-4xl font-bold ${stat.color} mb-1 sm:mb-2 text-shadow-gold`}>
                  {stat.number}
                </div>
                <div className="text-sm sm:text-base text-warm-cream-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;