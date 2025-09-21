import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Award, Globe, Heart, Clock, Shield, Star, Users, Coffee, CheckCircle, Sparkles, TrendingUp, Target } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';

const WhyChooseUs: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);
  const [visibleTestimonial, setVisibleTestimonial] = useState(0);
  const [animatedStats, setAnimatedStats] = useState({ 
    desserts: 0, 
    customers: 0, 
    experience: 0, 
    orders: 0 
  });
  const [isLoaded, setIsLoaded] = useState(false);
  const [detailsKey, setDetailsKey] = useState(0);
  const [testimonialKey, setTestimonialKey] = useState(0);

  const statsRef = useRef(null);
  const isStatsInView = useInView(statsRef, { once: true, margin: "-100px" });

  const features = [
    {
      icon: Award,
      title: 'Authentic Recipes',
      description: 'Traditional Emirates desserts prepared using time-honored recipes passed down through generations, ensuring every bite carries the authentic taste of Dubai.',
      highlight: '100% Authentic',
      color: 'from-emirates-gold-400 to-emirates-gold-600',
      details: ['Time-honored recipes', 'Traditional methods', 'Generational expertise', 'Dubai-authentic taste'],
      percentage: 100
    },
    {
      icon: Globe,
      title: 'Premium Ingredients',
      description: 'We import the finest spices, nuts, and ingredients directly from the Middle East, guaranteeing the highest quality and most authentic flavors.',
      highlight: 'Imported Quality',
      color: 'from-green-400 to-emerald-600',
      details: ['Direct Middle East imports', 'Premium spices & nuts', 'Quality guaranteed', 'Authentic flavors'],
      percentage: 95
    },
    {
      icon: Heart,
      title: 'Expert Chefs',
      description: 'Our master chefs are trained in traditional Middle Eastern cuisine, bringing years of experience and passion to every dish they create.',
      highlight: 'Master Crafted',
      color: 'from-red-400 to-pink-600',
      details: ['Master chef expertise', 'Traditional training', 'Years of experience', 'Passionate craftsmanship'],
      percentage: 98
    },
    {
      icon: Clock,
      title: 'Fresh Daily',
      description: 'All our desserts and beverages are prepared fresh daily using traditional methods, ensuring optimal taste and quality for every customer.',
      highlight: 'Made Fresh',
      color: 'from-blue-400 to-cyan-600',
      details: ['Daily preparation', 'Traditional methods', 'Optimal freshness', 'Quality assurance'],
      percentage: 100
    },
    {
      icon: Shield,
      title: 'Halal Certified',
      description: 'We maintain strict halal certification and follow traditional preparation methods, making our offerings suitable for all dietary preferences.',
      highlight: 'Halal Certified',
      color: 'from-purple-400 to-violet-600',
      details: ['Strict certification', 'Traditional prep methods', 'All dietary preferences', 'Religious compliance'],
      percentage: 100
    },
    {
      icon: Star,
      title: 'Unique Experience',
      description: 'Experience the ambiance of Dubai right in Kolkata with our carefully designed interior and authentic Middle Eastern hospitality.',
      highlight: 'Dubai Vibes',
      color: 'from-yellow-400 to-orange-600',
      details: ['Dubai ambiance', 'Authentic hospitality', 'Cultural immersion', 'Memorable experience'],
      percentage: 92
    },
  ];

  const stats = [
    { number: 50, label: 'Authentic Desserts', icon: Star, suffix: '+', color: 'text-emirates-gold-500' },
    { number: 1000, label: 'Happy Customers', icon: Users, suffix: '+', color: 'text-green-500' },
    { number: 15, label: 'Years Experience', icon: Award, suffix: '+', color: 'text-blue-500' },
    { number: 24, label: 'Online Ordering', icon: Clock, suffix: '/7', color: 'text-purple-500' },
  ];

  const testimonials = [
    {
      quote: "The most authentic Middle Eastern desserts I've had outside of Dubai. The knafeh is absolutely perfect!",
      author: "Priya Sharma",
      location: "Kolkata",
      rating: 5,
      image: "PS",
      category: "Food Lover"
    },
    {
      quote: "Dulce Dubai brings back memories of my time in the Emirates. The quality and taste are unmatched.",
      author: "Ahmed Hassan",
      location: "Dubai Expat",
      rating: 5,
      image: "AH",
      category: "Emirates Expat"
    },
    {
      quote: "A perfect blend of traditional flavors and modern presentation. Highly recommended!",
      author: "Rajesh Kumar",
      location: "Food Blogger",
      rating: 5,
      image: "RK",
      category: "Food Critic"
    },
  ];

  const achievements = [
    { title: "Best Middle Eastern Cuisine", year: "2023", organization: "Kolkata Food Awards" },
    { title: "Customer Choice Award", year: "2022", organization: "Bengal Culinary Society" },
    { title: "Excellence in Authenticity", year: "2024", organization: "Emirates Cultural Center" }
  ];

  // Initialize component
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
      // Also trigger stats animation immediately
      setAnimatedStats({
        desserts: 50,
        customers: 1000,
        experience: 15,
        orders: 24
      });
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Animate stats when in view
  useEffect(() => {
    if (isStatsInView && isLoaded) {
      console.log('Stats animation triggered');
      const timer = setTimeout(() => {
        setAnimatedStats({
          desserts: 50,
          customers: 1000,
          experience: 15,
          orders: 24
        });
        console.log('Stats updated:', {
          desserts: 50,
          customers: 1000,
          experience: 15,
          orders: 24
        });
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [isStatsInView, isLoaded]);

  // Fallback: animate stats after component loads
  useEffect(() => {
    if (isLoaded && !isStatsInView) {
      const timer = setTimeout(() => {
        console.log('Fallback stats animation triggered');
        setAnimatedStats({
          desserts: 50,
          customers: 1000,
          experience: 15,
          orders: 24
        });
      }, 2000); // Fallback after 2 seconds
      return () => clearTimeout(timer);
    }
  }, [isLoaded, isStatsInView]);

  // Auto-rotate testimonials with error handling
  useEffect(() => {
    if (testimonials.length === 0 || !isLoaded) return;
    
    const interval = setInterval(() => {
      setVisibleTestimonial((prev) => {
        try {
          const nextIndex = (prev + 1) % testimonials.length;
          console.log('Rotating to testimonial:', nextIndex, testimonials[nextIndex]?.author);
          setTestimonialKey(prev => prev + 1);
          return nextIndex;
        } catch (error) {
          console.warn('Error rotating testimonials:', error);
          return 0;
        }
      });
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length, isLoaded]);

  // Auto-rotate features with error handling and better timing
  useEffect(() => {
    if (features.length === 0 || !isLoaded) return;
    
    const interval = setInterval(() => {
      setActiveFeature((prev) => {
        try {
          const nextIndex = (prev + 1) % features.length;
          console.log('Rotating to feature:', nextIndex, features[nextIndex]?.title);
          // Force re-render of details panel
          setDetailsKey(prev => prev + 1);
          return nextIndex;
        } catch (error) {
          console.warn('Error rotating features:', error);
          return 0;
        }
      });
    }, 5000); // Increased to 5 seconds for better visibility
    return () => clearInterval(interval);
  }, [features.length, isLoaded]);

  // Show loading state if not loaded
  if (!isLoaded) {
    return (
      <section id="why-choose-us" className="py-20 relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-emirates-burgundy-950">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-700 rounded w-1/3 mx-auto mb-4"></div>
              <div className="h-4 bg-gray-600 rounded w-1/2 mx-auto"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="why-choose-us" className="py-20 relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-emirates-burgundy-950">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-40 left-1/3 w-96 h-96 bg-emirates-gold-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-1/3 w-80 h-80 bg-emirates-burgundy-500/5 rounded-full blur-3xl"></div>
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
            title="Why Choose Dulce Dubai?"
            subtitle="Experience the Difference of Authentic Emirates Cuisine"
            showArabic={true}
          />
        </motion.div>

        {/* Interactive Feature Showcase */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Feature Navigation */}
          <div className="space-y-4">
            {features.map((feature, index) => (
              <motion.button
                key={`${feature.title}-${index}`}
                onClick={() => {
                  try {
                    setActiveFeature(index);
                    setDetailsKey(prev => prev + 1);
                  } catch (error) {
                    console.warn('Error setting active feature:', error);
                    setActiveFeature(0);
                  }
                }}
                className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${
                  activeFeature === index 
                    ? 'bg-emirates-gold-500/20 border border-emirates-gold-500/50' 
                    : 'bg-gray-800/50 border border-gray-700 hover:bg-gray-800/70'
                }`}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-full flex items-center justify-center`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-white text-lg">{feature.title}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-emirates-gold-500"
                          initial={{ width: 0 }}
                          animate={activeFeature === index ? { width: `${feature.percentage}%` } : { width: 0 }}
                          transition={{ duration: 1 }}
                        />
                      </div>
                      <span className="text-xs text-emirates-gold-400">{feature.percentage}%</span>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-emirates-gold-500/20 text-emirates-gold-400 rounded-full text-sm font-medium">
                    {feature.highlight}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Feature Details */}
          <div className="relative min-h-[400px]">
            
            <AnimatePresence mode="popLayout">
              {features[activeFeature] && (
                <motion.div
                  key={`feature-${activeFeature}-${detailsKey}`}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  layout
                >
                  <Card className="p-8 h-full bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-sm border border-gray-700">
                    <div className="flex items-center space-x-4 mb-6">
                      <motion.div 
                        className={`w-20 h-20 bg-gradient-to-r ${features[activeFeature].color} rounded-full flex items-center justify-center`}
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      >
                        {React.createElement(features[activeFeature].icon, { className: "w-10 h-10 text-white" })}
                      </motion.div>
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2">
                          {features[activeFeature].title}
                        </h3>
                        <span className="px-3 py-1 bg-emirates-gold-500 text-white rounded-full text-sm font-medium">
                          {features[activeFeature].highlight}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-gray-300 leading-relaxed mb-6">
                      {features[activeFeature].description}
                    </p>

                    <div className="space-y-3">
                      {features[activeFeature]?.details?.map((detail, idx) => (
                        <motion.div
                          key={`${detail}-${idx}`}
                          className="flex items-center space-x-3"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                        >
                          <CheckCircle className="w-5 h-5 text-emirates-gold-500" />
                          <span className="text-gray-300">{detail}</span>
                        </motion.div>
                      )) || (
                        <div className="text-gray-400 italic">
                          Loading feature details...
                        </div>
                      )}
                    </div>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Fallback content if AnimatePresence fails */}
            {!features[activeFeature] && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Card className="p-8 bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-sm border border-gray-700">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Clock className="w-10 h-10 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Loading Feature Details</h3>
                    <p className="text-gray-400">Please wait while we load the feature information...</p>
                  </div>
                </Card>
              </div>
            )}
          </div>
        </div>

        {/* Enhanced Stats Section */}
        <motion.div
          ref={statsRef}
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-emirates-gold-500/10 to-emirates-burgundy-800/10 rounded-2xl blur-xl"></div>
            <Card className="relative p-8 md:p-12 bg-gradient-to-r from-emirates-gold-600 to-emirates-burgundy-800 text-white border-2 border-emirates-gold-500/50">
              <motion.div
                className="text-center mb-12"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <h3 className="elegant-text text-4xl font-bold mb-4">
                  Our Achievements
                </h3>
                <Sparkles className="w-8 h-8 mx-auto text-yellow-300" />
              </motion.div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="text-center cursor-pointer"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    onHoverStart={() => setHoveredStat(index)}
                    onHoverEnd={() => setHoveredStat(null)}
                    whileHover={{ scale: 1.1 }}
                  >
                    <motion.div 
                      className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm"
                      animate={hoveredStat === index ? { rotate: 360 } : { rotate: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <stat.icon className="w-10 h-10 text-white" />
                    </motion.div>
                    <motion.div 
                      className="elegant-text text-5xl font-bold mb-2"
                      animate={{ 
                        color: hoveredStat === index ? '#FFD700' : '#FFFFFF'
                      }}
                    >
                      {index === 0 && (
                        <motion.span
                          key={animatedStats.desserts}
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.5 }}
                        >
                          {animatedStats.desserts}
                        </motion.span>
                      )}
                      {index === 1 && (
                        <motion.span
                          key={animatedStats.customers}
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.5 }}
                        >
                          {animatedStats.customers}
                        </motion.span>
                      )}
                      {index === 2 && (
                        <motion.span
                          key={animatedStats.experience}
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.5 }}
                        >
                          {animatedStats.experience}
                        </motion.span>
                      )}
                      {index === 3 && (
                        <motion.span
                          key={animatedStats.orders}
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.5 }}
                        >
                          {animatedStats.orders}
                        </motion.span>
                      )}
                      {stat.suffix}
                    </motion.div>
                    <div className="text-white/90 font-medium">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </div>
        </motion.div>

        {/* Enhanced Testimonials with Carousel */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-12">
            <h3 className="elegant-text text-3xl font-bold text-white mb-4">
              What Our Customers Say
            </h3>
            <TrendingUp className="w-8 h-8 mx-auto text-emirates-gold-500" />
          </div>
          
          <div className="relative max-w-4xl mx-auto">
            <AnimatePresence mode="popLayout">
              {testimonials[visibleTestimonial] && (
                <motion.div
                  key={`testimonial-${visibleTestimonial}-${testimonialKey}`}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  layout
                >
                  <Card className="p-8 bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-sm border border-gray-700">
                    <div className="flex items-start space-x-6">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 bg-emirates-gold-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                          {testimonials[visibleTestimonial].image}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center mb-4">
                          {[...Array(testimonials[visibleTestimonial].rating)].map((_, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, scale: 0 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: i * 0.1 }}
                            >
                              <Star className="w-5 h-5 text-emirates-gold-500 fill-current" />
                            </motion.div>
                          ))}
                          <span className="ml-2 px-2 py-1 bg-emirates-gold-500/20 text-emirates-gold-400 rounded text-sm">
                            {testimonials[visibleTestimonial].category}
                          </span>
                        </div>
                        
                        <blockquote className="text-gray-300 italic text-lg mb-4 leading-relaxed">
                          "{testimonials[visibleTestimonial].quote}"
                        </blockquote>
                        
                        <div className="border-t border-gray-700 pt-4">
                          <div className="font-bold text-white text-lg">
                            {testimonials[visibleTestimonial].author}
                          </div>
                          <div className="text-emirates-gold-400">
                            {testimonials[visibleTestimonial].location}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Fallback content if testimonials don't rotate */}
            {!testimonials[visibleTestimonial] && (
              <div className="text-center py-8">
                <Card className="p-8 bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-sm border border-gray-700">
                  <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Loading Customer Reviews</h3>
                  <p className="text-gray-400">Please wait while we load the testimonials...</p>
                </Card>
              </div>
            )}
            
            {/* Testimonial Navigation Dots */}
            <div className="flex justify-center space-x-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    try {
                      setVisibleTestimonial(index);
                      setTestimonialKey(prev => prev + 1);
                    } catch (error) {
                      console.warn('Error setting testimonial:', error);
                      setVisibleTestimonial(0);
                    }
                  }}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    visibleTestimonial === index 
                      ? 'bg-emirates-gold-500 scale-125' 
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Awards & Recognition */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-12">
            <h3 className="elegant-text text-3xl font-bold text-white mb-4">
              Awards & Recognition
            </h3>
            <Target className="w-8 h-8 mx-auto text-emirates-gold-500" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="p-6 text-center bg-gradient-to-br from-emirates-gold-500/10 to-emirates-burgundy-500/10 backdrop-blur-sm border border-emirates-gold-500/30">
                  <Award className="w-12 h-12 mx-auto mb-4 text-emirates-gold-500" />
                  <h4 className="font-bold text-white text-lg mb-2">{achievement.title}</h4>
                  <p className="text-emirates-gold-400 text-sm mb-1">{achievement.year}</p>
                  <p className="text-gray-400 text-sm">{achievement.organization}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Enhanced Special Highlights */}
        <motion.div
          className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div whileHover={{ scale: 1.02 }}>
            <Card className="p-8 h-full bg-gradient-to-br from-emirates-gold-500/10 to-emirates-cream-500/10 backdrop-blur-sm border border-emirates-gold-500/30">
              <div className="flex items-center mb-6">
                <motion.div 
                  className="w-16 h-16 bg-emirates-gold-500 rounded-full flex items-center justify-center mr-4"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                >
                  <Coffee className="w-8 h-8 text-white" />
                </motion.div>
                <h4 className="elegant-text text-2xl font-bold text-white">
                  Cultural Bridge
                </h4>
              </div>
              <p className="text-gray-300 leading-relaxed">
                We're more than just a cafe - we're a cultural bridge between Dubai and Kolkata. 
                Our mission is to bring people together through the universal language of food, 
                creating memorable experiences that celebrate both Middle Eastern and Bengali traditions.
              </p>
            </Card>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }}>
            <Card className="p-8 h-full bg-gradient-to-br from-emirates-burgundy-500/10 to-emirates-gold-500/10 backdrop-blur-sm border border-emirates-burgundy-500/30">
              <div className="flex items-center mb-6">
                <motion.div 
                  className="w-16 h-16 bg-emirates-burgundy-500 rounded-full flex items-center justify-center mr-4"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Heart className="w-8 h-8 text-white" />
                </motion.div>
                <h4 className="elegant-text text-2xl font-bold text-white">
                  Community Focus
                </h4>
              </div>
              <p className="text-gray-300 leading-relaxed">
                We actively support local communities and cultural exchange programs. 
                From hosting Middle Eastern cultural events to collaborating with local 
                food bloggers, we're committed to enriching Kolkata's culinary landscape.
              </p>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;