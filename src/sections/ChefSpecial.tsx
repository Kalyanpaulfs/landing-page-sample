import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Clock, Users, Award, ChefHat, Sparkles, Heart, Flame, Zap } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Button from '../components/Button';

// Import all dessert images
import baklavImage from '../assets/baklava.png';
import knafehImage from '../assets/knafeh.png';
import luqaimatImage from '../assets/luqaimat.png';
import mahalabiImage from '../assets/mahalabia.png';
import qatayefImage from '../assets/qatayef.png';
import ummAliImage from '../assets/umm-ali.png';

const ChefSpecial: React.FC = () => {
  const [selectedDessert, setSelectedDessert] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const specialDesserts = [
    {
      name: 'Knafeh',
      arabicName: 'كنافة',
      description: 'Traditional Palestinian dessert with crispy shredded phyllo, creamy cheese, and rose syrup',
      price: '₹450',
      image: knafehImage,
      rating: 4.9,
      prepTime: '15 min',
      serves: '2-3 people',
      isPopular: true,
      difficulty: 'Expert',
      ingredients: ['Phyllo pastry', 'Ricotta cheese', 'Rose syrup', 'Pistachios'],
      spiceLevel: 'Mild',
      category: 'Traditional'
    },
    {
      name: 'Luqaimat',
      arabicName: 'لقيمات',
      description: 'Sweet dumplings drizzled with date syrup and sprinkled with sesame seeds',
      price: '₹320',
      image: luqaimatImage,
      rating: 4.8,
      prepTime: '20 min',
      serves: '2-3 people',
      isPopular: false,
      difficulty: 'Medium',
      ingredients: ['Flour', 'Date syrup', 'Sesame seeds', 'Cardamom'],
      spiceLevel: 'Sweet',
      category: 'Traditional'
    },
    {
      name: 'Mahalabia',
      arabicName: 'مهلبية',
      description: 'Creamy Middle Eastern milk pudding with rose water and pistachios',
      price: '₹280',
      image: mahalabiImage,
      rating: 4.7,
      prepTime: '10 min',
      serves: '1-2 people',
      isPopular: true,
      difficulty: 'Easy',
      ingredients: ['Milk', 'Rose water', 'Pistachios', 'Sugar'],
      spiceLevel: 'Mild',
      category: 'Creamy'
    },
    {
      name: 'Baklava',
      arabicName: 'بقلاوة',
      description: 'Layered phyllo pastry with nuts and honey syrup, a Middle Eastern classic',
      price: '₹380',
      image: baklavImage,
      rating: 4.9,
      prepTime: '25 min',
      serves: '2-4 people',
      isPopular: true,
      difficulty: 'Expert',
      ingredients: ['Phyllo pastry', 'Walnuts', 'Honey', 'Cinnamon'],
      spiceLevel: 'Sweet',
      category: 'Layered'
    },
    {
      name: 'Umm Ali',
      arabicName: 'أم علي',
      description: 'Egyptian bread pudding with milk, nuts, and raisins, served warm',
      price: '₹350',
      image: ummAliImage,
      rating: 4.6,
      prepTime: '30 min',
      serves: '2-3 people',
      isPopular: false,
      difficulty: 'Medium',
      ingredients: ['Bread', 'Milk', 'Mixed nuts', 'Raisins'],
      spiceLevel: 'Mild',
      category: 'Warm'
    },
    {
      name: 'Qatayef',
      arabicName: 'قطايف',
      description: 'Stuffed pancakes with nuts and cream, perfect for special occasions',
      price: '₹420',
      image: qatayefImage,
      rating: 4.8,
      prepTime: '35 min',
      serves: '3-4 people',
      isPopular: false,
      difficulty: 'Expert',
      ingredients: ['Pancake batter', 'Cream', 'Nuts', 'Orange syrup'],
      spiceLevel: 'Sweet',
      category: 'Festive'
    },
  ];

  const chefInfo = {
    name: 'Chef Ahmed Al-Rashid',
    title: 'Master Pastry Chef',
    experience: '15+ years',
    specialties: ['Traditional Emirates Desserts', 'Modern Fusion Creations', 'Arabic Coffee Pairings'],
    story: 'Trained in the finest pastry kitchens of Dubai, Chef Ahmed brings authentic Middle Eastern techniques to Kolkata, ensuring every dessert tells a story of tradition and excellence.',
    achievements: ['Dubai Pastry Championship Winner', 'Featured in Middle East Culinary Magazine', 'Certified Traditional Recipe Keeper']
  };

  // Auto-rotate featured dessert
  useEffect(() => {
    const interval = setInterval(() => {
      setSelectedDessert((prev) => (prev + 1) % specialDesserts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-500';
      case 'Medium': return 'text-yellow-500';
      case 'Expert': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return <Sparkles className="w-4 h-4" />;
      case 'Medium': return <Flame className="w-4 h-4" />;
      case 'Expert': return <Zap className="w-4 h-4" />;
      default: return <Star className="w-4 h-4" />;
    }
  };

  return (
    <section id="chef-special" className="py-20 relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-emirates-burgundy-950">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emirates-gold-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-emirates-burgundy-500/5 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 arabic-pattern-bg opacity-3"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Chef's Special Desserts"
          subtitle="Authentic Emirates Desserts Crafted with Love and Tradition"
          showArabic={true}
        />

        {/* Enhanced Chef Introduction */}
        <motion.div
          className="mt-16 mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-6xl mx-auto">
            <Card className="overflow-hidden bg-gradient-to-r from-emirates-gold-50 to-emirates-cream-50 border-2 border-emirates-gold-200/50">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Chef Avatar & Quick Stats */}
                <div className="text-center lg:text-left p-8">
                  <motion.div 
                    className="relative w-40 h-40 mx-auto lg:mx-0 mb-6"
                    animate={{ rotate: [0, 5, 0, -5, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="w-full h-full bg-gradient-to-br from-emirates-gold-400 to-emirates-burgundy-600 rounded-full flex items-center justify-center shadow-2xl">
                      <ChefHat className="w-20 h-20 text-white" />
                    </div>
                    <motion.div 
                      className="absolute -top-2 -right-2 w-12 h-12 bg-emirates-gold-500 rounded-full flex items-center justify-center"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Award className="w-6 h-6 text-white" />
                    </motion.div>
                  </motion.div>
                  
                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-emirates-gold-100 rounded-lg">
                      <div className="text-2xl font-bold text-emirates-gold-600">15+</div>
                      <div className="text-xs text-emirates-gold-700">Years</div>
                    </div>
                    <div className="text-center p-3 bg-emirates-burgundy-100 rounded-lg">
                      <div className="text-2xl font-bold text-emirates-burgundy-600">50+</div>
                      <div className="text-xs text-emirates-burgundy-700">Recipes</div>
                    </div>
                  </div>
                </div>

                {/* Chef Info */}
                <div className="lg:col-span-2 p-8">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                  >
                    <h3 className="elegant-text text-3xl font-bold text-emirates-brown-800 mb-2">
                      {chefInfo.name}
                    </h3>
                    <p className="text-emirates-gold-600 text-lg font-medium mb-4">
                      {chefInfo.title} • {chefInfo.experience} Experience
                    </p>
                    <p className="text-emirates-brown-600 leading-relaxed mb-6">
                      {chefInfo.story}
                    </p>
                  </motion.div>

                  {/* Specialties */}
                  <motion.div 
                    className="mb-6"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                  >
                    <h4 className="text-lg font-semibold text-emirates-brown-800 mb-3">Specialties:</h4>
                    <div className="flex flex-wrap gap-2">
                      {chefInfo.specialties.map((specialty, index) => (
                        <motion.span
                          key={index}
                          className="px-4 py-2 bg-gradient-to-r from-emirates-gold-100 to-emirates-gold-200 text-emirates-gold-800 rounded-full text-sm font-medium border border-emirates-gold-300"
                          whileHover={{ scale: 1.05 }}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.1 * index }}
                        >
                          {specialty}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>

                  {/* Achievements */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                  >
                    <h4 className="text-lg font-semibold text-emirates-brown-800 mb-3">Achievements:</h4>
                    <div className="space-y-2">
                      {chefInfo.achievements.map((achievement, index) => (
                        <motion.div
                          key={index}
                          className="flex items-center space-x-2"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.1 * index }}
                        >
                          <Star className="w-4 h-4 text-emirates-gold-500" />
                          <span className="text-emirates-brown-600 text-sm">{achievement}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>

        {/* Featured Dessert Spotlight */}
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl font-bold text-center text-white mb-8 elegant-text">
            Today's Featured Creation
          </h3>
          <Card className="max-w-4xl mx-auto overflow-hidden bg-gradient-to-r from-emirates-gold-900/20 to-emirates-burgundy-900/20 backdrop-blur-sm border border-emirates-gold-500/30">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative h-64 md:h-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedDessert}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.2 }}
                    transition={{ duration: 0.5 }}
                  >
                    <img
                      src={specialDesserts[selectedDessert].image}
                      alt={`${specialDesserts[selectedDessert].name} - ${specialDesserts[selectedDessert].arabicName}`}
                      className="w-full h-full object-cover"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <div className="text-center text-white">
                        {/* <motion.div
                          className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        >
                          <Star className="w-10 h-10" />
                        </motion.div> */}
                        {/* <h4 className="text-xl font-bold">{specialDesserts[selectedDessert].name}</h4>
                        <p className="arabic-text text-lg">{specialDesserts[selectedDessert].arabicName}</p> */}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedDessert}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h4 className="text-2xl font-bold text-white mb-2">
                      {specialDesserts[selectedDessert].name}
                    </h4>
                    <p className="text-emirates-gold-400 text-lg mb-4">
                      {specialDesserts[selectedDessert].price}
                    </p>
                    <p className="text-gray-300 mb-6">
                      {specialDesserts[selectedDessert].description}
                    </p>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{specialDesserts[selectedDessert].prepTime}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="w-4 h-4" />
                          <span>{specialDesserts[selectedDessert].serves}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-emirates-gold-500 fill-current" />
                        <span className="text-emirates-gold-500 font-medium">
                          {specialDesserts[selectedDessert].rating}
                        </span>
                      </div>
                    </div>
                    <Button className="w-full">
                      Order Now
                    </Button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Enhanced Desserts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {specialDesserts.map((dessert, index) => (
            <motion.div
              key={dessert.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onHoverStart={() => setHoveredCard(index)}
              onHoverEnd={() => setHoveredCard(null)}
            >
              <Card 
                variant="menu" 
                className={`overflow-hidden h-full transition-all duration-300 bg-gray-900/50 backdrop-blur-sm border border-gray-700 ${
                  hoveredCard === index ? 'transform scale-105 shadow-2xl border-emirates-gold-500/50' : 'hover:border-gray-600'
                }`}
              >
                {/* Enhanced Image */}
                <div className="relative h-48 overflow-hidden">
                  {/* Real Image */}
                  <motion.img
                    src={dessert.image}
                    alt={`${dessert.name} - ${dessert.arabicName}`}
                    className="w-full h-full object-cover"
                    animate={hoveredCard === index ? { scale: 1.1 } : { scale: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  {/* Hover Overlay */}
                  <motion.div 
                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0"
                    animate={hoveredCard === index ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="text-center text-white">
                      {/* <Star className="w-8 h-8 mx-auto mb-2" />
                      <p className="font-medium">View Details</p> */}
                    </div>
                  </motion.div>
                  
                  {/* Multiple Badges */}
                  <div className="absolute top-4 right-4 space-y-2">
                    {dessert.isPopular && (
                      <motion.div 
                        className="bg-emirates-gold-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Heart className="w-3 h-3" />
                        <span>Popular</span>
                      </motion.div>
                    )}
                    <div className={`bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getDifficultyColor(dessert.difficulty)}`}>
                      {getDifficultyIcon(dessert.difficulty)}
                      <span>{dessert.difficulty}</span>
                    </div>
                  </div>

                  {/* Pattern Overlays */}
                  <div className="absolute inset-0 arabic-pattern-bg opacity-10"></div>
                </div>

                {/* Enhanced Content */}
                <div className="p-6 text-white">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="elegant-text text-xl font-bold">
                      {dessert.name}
                    </h4>
                    <motion.span 
                      className="text-emirates-gold-400 font-bold text-lg"
                      animate={hoveredCard === index ? { scale: 1.1 } : { scale: 1 }}
                    >
                      {dessert.price}
                    </motion.span>
                  </div>
                  
                  <p className="arabic-text text-emirates-gold-400 text-lg mb-3">
                    {dessert.arabicName}
                  </p>
                  
                  <p className="text-gray-300 mb-4 leading-relaxed text-sm">
                    {dessert.description}
                  </p>

                  {/* Ingredients Preview */}
                  <motion.div 
                    className="mb-4"
                    initial={{ height: 0, opacity: 0 }}
                    animate={hoveredCard === index ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="text-xs text-gray-400 mb-2">Main Ingredients:</div>
                    <div className="flex flex-wrap gap-1">
                      {dessert.ingredients.slice(0, 3).map((ingredient, idx) => (
                        <span key={idx} className="px-2 py-1 bg-emirates-gold-500/20 text-emirates-gold-400 rounded text-xs">
                          {ingredient}
                        </span>
                      ))}
                      {dessert.ingredients.length > 3 && (
                        <span className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-xs">
                          +{dessert.ingredients.length - 3} more
                        </span>
                      )}
                    </div>
                  </motion.div>

                  {/* Rating and Info */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-emirates-gold-500 fill-current" />
                      <span className="text-sm font-medium text-white">
                        {dessert.rating}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{dessert.prepTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span>{dessert.serves}</span>
                      </div>
                    </div>
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button className="w-full bg-emirates-gold-500 hover:bg-emirates-gold-600">
                      View Details
                    </Button>
                  </motion.div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Enhanced Call to Action */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emirates-gold-500/20 to-emirates-burgundy-800/20 rounded-2xl blur-xl"></div>
              <Card className="relative overflow-hidden bg-gradient-to-r from-emirates-gold-600 to-emirates-burgundy-800 text-white border-2 border-emirates-gold-500/50">
                <div className="p-8 md:p-12">
                  <motion.div
                    animate={{ rotate: [0, 10, 0, -10, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <Sparkles className="w-10 h-10" />
                  </motion.div>
                  
                  <h3 className="elegant-text text-3xl font-bold mb-4">
                    Experience the Complete Journey
                  </h3>
                  <p className="text-white/90 mb-8 text-lg leading-relaxed">
                    Discover our complete collection of authentic Emirates desserts, 
                    traditional beverages, and modern fusion creations. Each dish tells 
                    a story of heritage, craftsmanship, and culinary artistry.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button 
                        variant="outline" 
                        size="lg"
                        className="border-2 border-white text-white hover:bg-white hover:text-emirates-gold-600 font-semibold"
                      >
                        View Full Menu
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button 
                        variant="secondary" 
                        size="lg"
                        className="bg-white text-emirates-burgundy-800 hover:bg-emirates-cream-50 font-semibold"
                      >
                        Book a Table
                      </Button>
                    </motion.div>
                  </div>
                  
                  {/* Decorative Elements */}
                  <div className="absolute top-4 left-4 w-8 h-8 border-2 border-white/30 rounded-full"></div>
                  <div className="absolute bottom-4 right-4 w-6 h-6 border-2 border-white/30 rounded-full"></div>
                  <div className="absolute top-1/2 left-8 w-4 h-4 bg-white/20 rounded-full"></div>
                </div>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ChefSpecial;