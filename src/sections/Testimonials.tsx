import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, MapPin, Calendar, Award, TrendingUp, Heart, Users, Shield, ThumbsUp, Filter, Play, Pause } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Button from '../components/Button';

const Testimonials: React.FC = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const testimonials = [
    {
      id: 1,
      name: 'Priya Sharma',
      location: 'Kolkata',
      role: 'Food Blogger',
      rating: 5,
      date: 'Dec 10, 2024',
      quote: "The most authentic Middle Eastern desserts I've had outside of Dubai. The knafeh is absolutely perfect - crispy on the outside, creamy on the inside, and the rose syrup is divine. dulcie Dubai has truly brought a piece of the Emirates to Kolkata.",
      image: 'priya',
      verified: true,
      category: 'food-blogger',
      helpful: 87,
      avatar: '👩‍🦰',
      visitCount: 15,
      favoriteItem: 'Knafeh'
    },
    {
      id: 2,
      name: 'Ahmed Hassan',
      location: 'Dubai Expat',
      role: 'Business Executive',
      rating: 5,
      date: 'Dec 8, 2024',
      quote: "As someone who lived in Dubai for 10 years, I can vouch for the authenticity of dulcie Dubai. The flavors, the presentation, even the ambiance - everything reminds me of home. The Arabic coffee here is exactly like what I used to have in the UAE.",
      image: 'ahmed',
      verified: true,
      category: 'expat',
      helpful: 124,
      avatar: '👨‍💼',
      visitCount: 8,
      favoriteItem: 'Arabic Coffee'
    },
    {
      id: 3,
      name: 'Rajesh Kumar',
      location: 'Kolkata',
      role: 'Regular Customer',
      rating: 5,
      date: 'Dec 5, 2024',
      quote: "A perfect blend of traditional flavors and modern presentation. The staff is incredibly knowledgeable about Middle Eastern cuisine and always recommends the best combinations. My family and I have become regulars here.",
      image: 'rajesh',
      verified: true,
      category: 'regular',
      helpful: 92,
      avatar: '👨‍👩‍👧‍👦',
      visitCount: 23,
      favoriteItem: 'Baklava'
    },
    {
      id: 4,
      name: 'Fatima Al-Zahra',
      location: 'Kolkata',
      role: 'Cultural Enthusiast',
      rating: 5,
      date: 'Dec 3, 2024',
      quote: "dulcie Dubai is more than just a cafe - it's a cultural experience. The attention to detail in every dessert, the traditional preparation methods, and the warm hospitality make it feel like you're dining in the heart of Dubai.",
      image: 'fatima',
      verified: true,
      category: 'cultural',
      helpful: 156,
      avatar: '🧕',
      visitCount: 12,
      favoriteItem: 'Ma\'amoul'
    },
    {
      id: 5,
      name: 'Sourav Das',
      location: 'Kolkata',
      role: 'Chef',
      rating: 5,
      date: 'Nov 28, 2024',
      quote: "As a professional chef, I appreciate the technical skill and authenticity in their preparations. The baklava layers are perfectly thin, the phyllo is crispy, and the nut filling is perfectly balanced. This is how traditional desserts should be made.",
      image: 'sourav',
      verified: true,
      category: 'professional',
      helpful: 203,
      avatar: '👨‍🍳',
      visitCount: 6,
      favoriteItem: 'Traditional Baklava'
    },
    {
      id: 6,
      name: 'Meera Patel',
      location: 'Kolkata',
      role: 'Event Planner',
      rating: 5,
      date: 'Nov 25, 2024',
      quote: "We hosted a corporate event at dulcie Dubai and the catering was exceptional. The presentation was elegant, the flavors were authentic, and our clients were thoroughly impressed. Highly recommended for special occasions.",
      image: 'meera',
      verified: true,
      category: 'business',
      helpful: 78,
      avatar: '💼',
      visitCount: 4,
      favoriteItem: 'Catering Menu'
    },
    {
      id: 7,
      name: 'Arjun Singh',
      location: 'Kolkata',
      role: 'College Student',
      rating: 4,
      date: 'Nov 20, 2024',
      quote: "Great place to hang out with friends! The desserts are amazing and the atmosphere is really cozy. Perfect for Instagram photos too. The prices are reasonable for the quality you get.",
      image: 'arjun',
      verified: true,
      category: 'student',
      helpful: 45,
      avatar: '🎓',
      visitCount: 9,
      favoriteItem: 'Chocolate Baklava'
    },
    {
      id: 8,
      name: 'Sarah Mitchell',
      location: 'Expat Community',
      role: 'Travel Writer',
      rating: 5,
      date: 'Nov 18, 2024',
      quote: "Having traveled extensively in the Middle East, I can confidently say dulcie Dubai captures the essence of authentic Emirati hospitality and cuisine. A must-visit for anyone seeking genuine cultural flavors.",
      image: 'sarah',
      verified: true,
      category: 'travel',
      helpful: 167,
      avatar: '✈️',
      visitCount: 3,
      favoriteItem: 'Luqaimat'
    }
  ];

  const stats = [
    { number: '4.9', label: 'Average Rating', icon: Star, color: 'from-yellow-400 to-orange-500', change: '+0.2' },
    { number: '2,847', label: 'Happy Customers', icon: Users, color: 'from-blue-400 to-purple-500', change: '+150' },
    { number: '98%', label: 'Would Recommend', icon: ThumbsUp, color: 'from-green-400 to-emerald-500', change: '+2%' },
    { number: '1,456', label: 'Total Reviews', icon: Quote, color: 'from-pink-400 to-rose-500', change: '+89' },
  ];

  const categories = [
    { id: 'all', name: 'All Reviews', count: testimonials.length },
    { id: 'expat', name: 'Expats', count: testimonials.filter(t => t.category === 'expat').length },
    { id: 'food-blogger', name: 'Food Bloggers', count: testimonials.filter(t => t.category === 'food-blogger').length },
    { id: 'regular', name: 'Regular Customers', count: testimonials.filter(t => t.category === 'regular').length },
    { id: 'business', name: 'Business', count: testimonials.filter(t => t.category === 'business').length },
    { id: 'professional', name: 'Professionals', count: testimonials.filter(t => t.category === 'professional').length },
  ];

  const filteredTestimonials = selectedCategory === 'all' 
    ? testimonials 
    : testimonials.filter(t => t.category === selectedCategory);

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % filteredTestimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, filteredTestimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial(prev => (prev + 1) % filteredTestimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(prev => (prev - 1 + filteredTestimonials.length) % filteredTestimonials.length);
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  const getStarRating = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${
          index < rating
            ? 'text-yellow-400 fill-yellow-400'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section id="testimonials" className="py-20 relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-emirates-burgundy-950">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-emirates-gold-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-1/4 w-80 h-80 bg-emirates-burgundy-500/5 rounded-full blur-3xl"></div>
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
            title="What Our Customers Say"
            subtitle="Real Stories from Real People Who Love Our Emirates Experience"
            showArabic={true}
          />
        </motion.div>

        {/* Enhanced Stats with Animation */}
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
              className="group"
            >
              <Card className="text-center p-6 bg-gray-900/80 backdrop-blur-sm border border-gray-700 hover:border-emirates-gold-500/50 transition-all duration-300">
                <motion.div 
                  className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}
                  animate={{ rotate: [0, 10, 0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <stat.icon className="w-8 h-8 text-white" />
                </motion.div>
                <div className="text-3xl font-bold text-white mb-2 group-hover:text-emirates-gold-400 transition-colors">
                  {stat.number}
                </div>
                <div className="text-gray-300 text-sm mb-2">
                  {stat.label}
                </div>
                <div className="text-xs text-green-400 flex items-center justify-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {stat.change} this month
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              onClick={() => {
                setSelectedCategory(category.id);
                setCurrentTestimonial(0);
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                selectedCategory === category.id
                  ? 'bg-emirates-gold-500 text-white border-emirates-gold-500'
                  : 'bg-gray-800/50 text-gray-300 border-gray-600 hover:border-emirates-gold-500/50 hover:text-emirates-gold-400'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4" />
                <span>{category.name}</span>
                <span className="bg-white/20 px-2 py-1 rounded-full text-xs">
                  {category.count}
                </span>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Enhanced Featured Testimonial Carousel */}
        <motion.div
          className="relative max-w-6xl mx-auto mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative">
            <Card className="overflow-hidden bg-gray-900/80 backdrop-blur-sm border border-gray-700">
              <div className="p-8 md:p-12">
                {/* Auto-play controls */}
                <div className="absolute top-4 right-4 flex items-center space-x-2">
                  <button
                    onClick={toggleAutoPlay}
                    className="p-2 bg-gray-800/50 rounded-full hover:bg-gray-700/50 transition-colors"
                  >
                    {isAutoPlaying ? (
                      <Pause className="w-4 h-4 text-gray-300" />
                    ) : (
                      <Play className="w-4 h-4 text-gray-300" />
                    )}
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${currentTestimonial}-${selectedCategory}`}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.5 }}
                    className="text-center"
                  >
                    {/* Customer Avatar and Verification */}
                    <div className="flex items-center justify-center mb-6">
                      <div className="relative">
                        <div className="w-20 h-20 bg-gradient-to-r from-emirates-gold-500 to-emirates-burgundy-600 rounded-full flex items-center justify-center text-3xl">
                          {filteredTestimonials[currentTestimonial]?.avatar}
                        </div>
                        {filteredTestimonials[currentTestimonial]?.verified && (
                          <div className="absolute -top-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                            <Shield className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Enhanced Rating */}
                    <div className="flex justify-center items-center mb-6 space-x-2">
                      <div className="flex">
                        {getStarRating(filteredTestimonials[currentTestimonial]?.rating || 5)}
                      </div>
                      <span className="text-yellow-400 font-semibold">
                        {filteredTestimonials[currentTestimonial]?.rating}.0
                      </span>
                    </div>

                    {/* Quote with better typography */}
                    <div className="relative mb-8">
                      <Quote className="absolute -top-4 -left-4 w-8 h-8 text-emirates-gold-500/30" />
                      <blockquote className="text-xl md:text-2xl text-white leading-relaxed italic font-light">
                        "{filteredTestimonials[currentTestimonial]?.quote}"
                      </blockquote>
                      <Quote className="absolute -bottom-4 -right-4 w-8 h-8 text-emirates-gold-500/30 rotate-180" />
                    </div>

                    {/* Enhanced Customer Info */}
                    <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
                      <div className="text-center md:text-left">
                        <h4 className="text-2xl font-bold text-white mb-1">
                          {filteredTestimonials[currentTestimonial]?.name}
                        </h4>
                        <p className="text-emirates-gold-400 font-medium">
                          {filteredTestimonials[currentTestimonial]?.role}
                        </p>
                        <div className="flex items-center justify-center md:justify-start space-x-4 mt-3">
                          <div className="flex items-center space-x-1 text-sm text-gray-300">
                            <MapPin className="w-4 h-4 text-emirates-gold-500" />
                            <span>{filteredTestimonials[currentTestimonial]?.location}</span>
                          </div>
                          <div className="flex items-center space-x-1 text-sm text-gray-300">
                            <Calendar className="w-4 h-4 text-emirates-gold-500" />
                            <span>{filteredTestimonials[currentTestimonial]?.date}</span>
                          </div>
                        </div>
                      </div>

                      {/* Additional Details */}
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div className="bg-gray-800/50 rounded-lg p-3">
                          <div className="text-lg font-bold text-white">
                            {filteredTestimonials[currentTestimonial]?.visitCount}
                          </div>
                          <div className="text-xs text-gray-400">Visits</div>
                        </div>
                        <div className="bg-gray-800/50 rounded-lg p-3">
                          <div className="text-lg font-bold text-white">
                            {filteredTestimonials[currentTestimonial]?.helpful}
                          </div>
                          <div className="text-xs text-gray-400">Helpful</div>
                        </div>
                      </div>
                    </div>

                    {/* Favorite Item */}
                    <div className="mt-6">
                      <span className="inline-block bg-emirates-gold-500/20 text-emirates-gold-400 px-4 py-2 rounded-full text-sm">
                        <Heart className="w-4 h-4 inline mr-2" />
                        Favorite: {filteredTestimonials[currentTestimonial]?.favoriteItem}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Enhanced Navigation */}
              <div className="absolute inset-y-0 left-4 flex items-center">
                <motion.button
                  onClick={prevTestimonial}
                  className="w-12 h-12 bg-gray-800/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-emirates-gold-500 transition-all duration-300 shadow-lg border border-gray-600 hover:border-emirates-gold-500"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ChevronLeft className="w-6 h-6 text-gray-300 hover:text-white" />
                </motion.button>
              </div>

              <div className="absolute inset-y-0 right-4 flex items-center">
                <motion.button
                  onClick={nextTestimonial}
                  className="w-12 h-12 bg-gray-800/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-emirates-gold-500 transition-all duration-300 shadow-lg border border-gray-600 hover:border-emirates-gold-500"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ChevronRight className="w-6 h-6 text-gray-300 hover:text-white" />
                </motion.button>
              </div>

              {/* Enhanced Progress Indicator */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                <div className="flex items-center space-x-3">
                  <div className="flex space-x-2">
                    {filteredTestimonials.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentTestimonial(index)}
                        className={`h-2 transition-all duration-300 rounded-full ${
                          index === currentTestimonial
                            ? 'bg-emirates-gold-500 w-8'
                            : 'bg-gray-600 w-2 hover:bg-gray-500'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-400 ml-3">
                    {currentTestimonial + 1} / {filteredTestimonials.length}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>

        {/* Enhanced Testimonials Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {filteredTestimonials.slice(0, 6).map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onHoverStart={() => setHoveredCard(testimonial.id)}
              onHoverEnd={() => setHoveredCard(null)}
              whileHover={{ y: -5 }}
            >
              <Card className={`h-full p-6 bg-gray-900/80 backdrop-blur-sm border transition-all duration-300 ${
                hoveredCard === testimonial.id 
                  ? 'border-emirates-gold-500/50 shadow-2xl' 
                  : 'border-gray-700 hover:border-gray-600'
              }`}>
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="font-bold text-white text-sm">
                        {testimonial.name}
                      </div>
                      <div className="text-xs text-gray-400">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                  {testimonial.verified && (
                    <div className="flex items-center space-x-1 bg-blue-500/20 text-blue-400 px-2 py-1 rounded-full text-xs">
                      <Shield className="w-3 h-3" />
                      <span>Verified</span>
                    </div>
                  )}
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex">
                    {getStarRating(testimonial.rating)}
                  </div>
                  <span className="text-sm text-gray-400">
                    {testimonial.rating}.0
                  </span>
                </div>

                {/* Quote */}
                <blockquote className="text-gray-300 italic mb-4 leading-relaxed text-sm">
                  "{testimonial.quote.length > 120 
                    ? testimonial.quote.substring(0, 120) + '...' 
                    : testimonial.quote}"
                </blockquote>

                {/* Footer */}
                <div className="border-t border-gray-700 pt-4 space-y-2">
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{testimonial.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <ThumbsUp className="w-3 h-3" />
                      <span>{testimonial.helpful} helpful</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-emirates-gold-500/20 text-emirates-gold-400 px-2 py-1 rounded-full">
                      {testimonial.favoriteItem}
                    </span>
                    <span className="text-xs text-gray-400">
                      {testimonial.visitCount} visits
                    </span>
                  </div>
                </div>

                {/* Hover Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-emirates-gold-500/5 to-emirates-burgundy-500/5 rounded-lg opacity-0"
                  animate={hoveredCard === testimonial.id ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced Call to Action */}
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
                  animate={{ rotate: [0, 5, 0, -5, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <Award className="w-8 h-8" />
                </motion.div>

                <h3 className="text-3xl font-bold mb-4">
                  Join Our Happy Customers
                </h3>
                <p className="text-white/90 mb-8 text-lg leading-relaxed max-w-2xl mx-auto">
                  Experience the authentic taste of Emirates desserts and become part of our growing community of satisfied customers. Share your story and inspire others!
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button className="bg-white text-emirates-gold-600 hover:bg-white/90 hover:text-emirates-gold-700 font-semibold px-8 py-3">
                      Write a Review
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button variant="outline" className="border-white text-white hover:bg-white hover:text-emirates-gold-600 px-8 py-3">
                      Visit Us Today
                    </Button>
                  </motion.div>
                </div>

                <div className="flex justify-center space-x-8 text-sm text-white/80">
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4" />
                    <span>Rate your experience</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Heart className="w-4 h-4" />
                    <span>Share your story</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Award className="w-4 h-4" />
                    <span>Win monthly prizes</span>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-4 left-4 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
              <div className="absolute bottom-4 right-4 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>
            </Card>
          </div>
        </motion.div>

        {/* Recent Reviews Section */}
        <motion.div
          className="mt-16 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">Latest Reviews</h3>
            <p className="text-gray-300">See what people are saying right now</p>
          </div>

          <div className="space-y-4">
            {filteredTestimonials.slice(0, 3).map((review, index) => (
              <motion.div
                key={review.id}
                className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-4 border border-gray-700"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-start space-x-4">
                  <div className="text-xl">{review.avatar}</div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="font-semibold text-white text-sm">{review.name}</span>
                      <div className="flex">
                        {getStarRating(review.rating)}
                      </div>
                      <span className="text-xs text-gray-400">{review.date}</span>
                    </div>
                    <p className="text-gray-300 text-sm">
                      {review.quote.substring(0, 100)}...
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs bg-emirates-gold-500/20 text-emirates-gold-400 px-2 py-1 rounded">
                        {review.favoriteItem}
                      </span>
                      <button className="text-xs text-emirates-gold-400 hover:text-emirates-gold-300">
                        Read more
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-6">
            <Button variant="outline" className="border-gray-600 text-gray-300 hover:border-emirates-gold-500 hover:text-emirates-gold-400">
              View All Reviews
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;