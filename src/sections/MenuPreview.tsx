import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Coffee, Utensils, Droplets, Star, Clock, Users, Heart, Leaf, ChefHat, Sparkles, Filter } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Button from '../components/Button';

const MenuPreview: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('desserts');
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [filterPopular, setFilterPopular] = useState(false);
  const [animatedStats, setAnimatedStats] = useState({ items: 0, rating: 0, years: 0 });

  const menuCategories = [
    { 
      id: 'desserts', 
      name: 'Traditional Desserts', 
      icon: Star,
      color: 'from-emirates-gold-400 to-emirates-gold-600',
      count: 4,
      description: 'Authentic Middle Eastern sweets'
    },
    { 
      id: 'beverages', 
      name: 'Beverages', 
      icon: Coffee,
      color: 'from-emirates-burgundy-400 to-emirates-burgundy-600',
      count: 4,
      description: 'Traditional and modern drinks'
    },
    { 
      id: 'fusion', 
      name: 'Modern Fusion', 
      icon: Utensils,
      color: 'from-emirates-cream-400 to-emirates-gold-500',
      count: 4,
      description: 'Dubai meets Kolkata flavors'
    },
    { 
      id: 'savory', 
      name: 'Light Bites', 
      icon: Droplets,
      color: 'from-green-400 to-emerald-600',
      count: 4,
      description: 'Middle Eastern appetizers'
    },
  ];

  const menuItems = {
    desserts: [
      {
        name: 'Knafeh',
        arabicName: 'كنافة',
        description: 'Crispy shredded phyllo with creamy cheese and rose syrup',
        price: '₹450',
        rating: 4.9,
        prepTime: '15 min',
        isVeg: true,
        isPopular: true,
        difficulty: 'Expert',
        allergens: ['Dairy', 'Gluten'],
        ingredients: ['Phyllo pastry', 'Cheese', 'Rose syrup', 'Pistachios'],
        nutritionHighlight: 'Rich in protein'
      },
      {
        name: 'Baklava',
        arabicName: 'بقلاوة',
        description: 'Layered phyllo pastry with mixed nuts and honey syrup',
        price: '₹380',
        rating: 4.9,
        prepTime: '25 min',
        isVeg: true,
        isPopular: true,
        difficulty: 'Expert',
        allergens: ['Nuts', 'Gluten'],
        ingredients: ['Phyllo', 'Walnuts', 'Honey', 'Butter'],
        nutritionHighlight: 'Natural honey sweetened'
      },
      {
        name: 'Luqaimat',
        arabicName: 'لقيمات',
        description: 'Sweet dumplings with date syrup and sesame seeds',
        price: '₹320',
        rating: 4.8,
        prepTime: '20 min',
        isVeg: true,
        isPopular: false,
        difficulty: 'Medium',
        allergens: ['Gluten', 'Sesame'],
        ingredients: ['Flour', 'Date syrup', 'Sesame', 'Cardamom'],
        nutritionHighlight: 'Natural date sweetener'
      },
      {
        name: 'Mahalabia',
        arabicName: 'مهلبية',
        description: 'Creamy milk pudding with rose water and pistachios',
        price: '₹280',
        rating: 4.7,
        prepTime: '10 min',
        isVeg: true,
        isPopular: true,
        difficulty: 'Easy',
        allergens: ['Dairy', 'Nuts'],
        ingredients: ['Milk', 'Rose water', 'Pistachios', 'Sugar'],
        nutritionHighlight: 'Calcium rich'
      },
    ],
    beverages: [
      {
        name: 'Arabic Coffee',
        arabicName: 'قهوة عربية',
        description: 'Traditional cardamom-spiced coffee served with dates',
        price: '₹120',
        rating: 4.8,
        prepTime: '5 min',
        isVeg: true,
        isPopular: true,
        difficulty: 'Easy',
        allergens: [],
        ingredients: ['Coffee', 'Cardamom', 'Dates'],
        nutritionHighlight: 'Antioxidant rich'
      },
      {
        name: 'Karak Tea',
        arabicName: 'شاي كرك',
        description: 'Spiced tea with milk, a Dubai street favorite',
        price: '₹80',
        rating: 4.7,
        prepTime: '5 min',
        isVeg: true,
        isPopular: true,
        difficulty: 'Easy',
        allergens: ['Dairy'],
        ingredients: ['Black tea', 'Milk', 'Cardamom', 'Ginger'],
        nutritionHighlight: 'Digestive spices'
      },
      {
        name: 'Fresh Pomegranate Juice',
        arabicName: 'عصير رمان طازج',
        description: 'Freshly squeezed pomegranate juice with mint',
        price: '₹150',
        rating: 4.6,
        prepTime: '3 min',
        isVeg: true,
        isPopular: false,
        difficulty: 'Easy',
        allergens: [],
        ingredients: ['Pomegranate', 'Mint', 'Ice'],
        nutritionHighlight: 'Vitamin C packed'
      },
      {
        name: 'Rose Milk Shake',
        arabicName: 'ميلك شيك الورد',
        description: 'Creamy milk shake with rose syrup and pistachios',
        price: '₹180',
        rating: 4.5,
        prepTime: '5 min',
        isVeg: true,
        isPopular: false,
        difficulty: 'Easy',
        allergens: ['Dairy', 'Nuts'],
        ingredients: ['Milk', 'Rose syrup', 'Pistachios', 'Ice cream'],
        nutritionHighlight: 'Cooling effect'
      },
    ],
    fusion: [
      {
        name: 'Kolkata Knafeh',
        arabicName: 'كنافة كولكاتا',
        description: 'Traditional knafeh with Bengali mishti doi twist',
        price: '₹480',
        rating: 4.8,
        prepTime: '20 min',
        isVeg: true,
        isPopular: true,
        difficulty: 'Expert',
        allergens: ['Dairy', 'Gluten'],
        ingredients: ['Phyllo', 'Mishti doi', 'Rose syrup', 'Nuts'],
        nutritionHighlight: 'Probiotic benefits'
      },
      {
        name: 'Dubai Rasgulla',
        arabicName: 'راسغولا دبي',
        description: 'Bengali rasgulla with Middle Eastern rose syrup',
        price: '₹350',
        rating: 4.7,
        prepTime: '15 min',
        isVeg: true,
        isPopular: true,
        difficulty: 'Medium',
        allergens: ['Dairy'],
        ingredients: ['Paneer', 'Rose syrup', 'Cardamom', 'Sugar'],
        nutritionHighlight: 'High protein'
      },
      {
        name: 'Emirates Sandesh',
        arabicName: 'ساندش الإمارات',
        description: 'Bengali sandesh with date and cardamom flavors',
        price: '₹320',
        rating: 4.6,
        prepTime: '12 min',
        isVeg: true,
        isPopular: false,
        difficulty: 'Medium',
        allergens: ['Dairy'],
        ingredients: ['Paneer', 'Dates', 'Cardamom', 'Pistachios'],
        nutritionHighlight: 'Natural sweeteners'
      },
      {
        name: 'Kolkata Baklava',
        arabicName: 'بقلاوة كولكاتا',
        description: 'Traditional baklava with jaggery and coconut',
        price: '₹400',
        rating: 4.5,
        prepTime: '30 min',
        isVeg: true,
        isPopular: false,
        difficulty: 'Expert',
        allergens: ['Gluten', 'Nuts'],
        ingredients: ['Phyllo', 'Coconut', 'Jaggery', 'Cashews'],
        nutritionHighlight: 'Iron rich jaggery'
      },
    ],
    savory: [
      {
        name: 'Falafel Platter',
        arabicName: 'طبق فلافل',
        description: 'Crispy falafel with tahini sauce and fresh vegetables',
        price: '₹280',
        rating: 4.6,
        prepTime: '15 min',
        isVeg: true,
        isPopular: true,
        difficulty: 'Medium',
        allergens: ['Sesame'],
        ingredients: ['Chickpeas', 'Herbs', 'Tahini', 'Vegetables'],
        nutritionHighlight: 'Plant protein'
      },
      {
        name: 'Hummus & Pita',
        arabicName: 'حمص وخبز',
        description: 'Creamy hummus with warm pita bread and olive oil',
        price: '₹220',
        rating: 4.7,
        prepTime: '10 min',
        isVeg: true,
        isPopular: true,
        difficulty: 'Easy',
        allergens: ['Gluten', 'Sesame'],
        ingredients: ['Chickpeas', 'Tahini', 'Lemon', 'Pita'],
        nutritionHighlight: 'Fiber rich'
      },
      {
        name: 'Stuffed Grape Leaves',
        arabicName: 'ورق عنب محشي',
        description: 'Rice and herb stuffed grape leaves with yogurt dip',
        price: '₹250',
        rating: 4.5,
        prepTime: '20 min',
        isVeg: true,
        isPopular: false,
        difficulty: 'Medium',
        allergens: ['Dairy'],
        ingredients: ['Grape leaves', 'Rice', 'Herbs', 'Yogurt'],
        nutritionHighlight: 'Mediterranean herbs'
      },
      {
        name: 'Cheese Sambousek',
        arabicName: 'سمبوسك بالجبن',
        description: 'Crispy pastry filled with spiced cheese',
        price: '₹200',
        rating: 4.4,
        prepTime: '12 min',
        isVeg: true,
        isPopular: false,
        difficulty: 'Medium',
        allergens: ['Dairy', 'Gluten'],
        ingredients: ['Pastry', 'Cheese', 'Spices', 'Herbs'],
        nutritionHighlight: 'Calcium source'
      },
    ],
  };

  // Animated counter effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedStats({
        items: 16,
        rating: 4.7,
        years: 3
      });
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // Reset popular filter when category changes
  useEffect(() => {
    setFilterPopular(false);
  }, [activeCategory]);

  const activeItems = menuItems[activeCategory as keyof typeof menuItems] || [];
  const filteredItems = filterPopular ? activeItems.filter(item => item.isPopular) : activeItems;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-500 bg-green-100';
      case 'Medium': return 'text-yellow-600 bg-yellow-100';
      case 'Expert': return 'text-red-500 bg-red-100';
      default: return 'text-gray-500 bg-gray-100';
    }
  };

  return (
    <section id="menu" className="py-20 relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-emirates-burgundy-950">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-1/4 w-64 h-64 bg-emirates-gold-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-emirates-burgundy-500/5 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 arabic-pattern-bg opacity-3"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Our Menu"
          subtitle="Authentic Emirates Flavors with a Kolkata Touch"
          showArabic={true}
        />

        {/* Menu Stats */}
        <motion.div 
          className="flex justify-center items-center space-x-8 mt-8 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {[
            { label: 'Menu Items', value: animatedStats.items, suffix: '+' },
            { label: 'Avg Rating', value: animatedStats.rating, suffix: '/5' },
            { label: 'Years Perfecting', value: animatedStats.years, suffix: '+' }
          ].map((stat, index) => (
            <motion.div 
              key={stat.label}
              className="text-center"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, type: 'spring' }}
            >
              <motion.div 
                className="text-2xl font-bold text-emirates-gold-400"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                {stat.value}{stat.suffix}
              </motion.div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced Category Tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mt-12 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {menuCategories.map((category, index) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`group relative overflow-hidden px-6 py-4 rounded-2xl font-medium transition-all duration-300 border-2 ${
                activeCategory === category.id
                  ? 'border-emirates-gold-500 bg-emirates-gold-500/20 text-white shadow-2xl'
                  : 'border-gray-700 bg-gray-900/50 text-gray-300 hover:border-emirates-gold-500/50 hover:bg-emirates-gold-500/10'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="relative flex items-center space-x-3 z-10">
                <div className={`p-2 rounded-full bg-gradient-to-r ${category.color}`}>
                  <category.icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <div className="font-semibold">{category.name}</div>
                  <div className="text-xs opacity-75">{category.description}</div>
                  <div className="text-xs text-emirates-gold-400">{category.count} items</div>
                </div>
              </div>
              
              {/* Active indicator */}
              {activeCategory === category.id && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-emirates-gold-500/20 to-emirates-burgundy-500/20 rounded-2xl"
                  layoutId="activeCategory"
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Filter Toggle */}
        <motion.div 
          className="flex justify-center mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <button
            onClick={() => setFilterPopular(!filterPopular)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
              filterPopular 
                ? 'bg-emirates-gold-500 text-white' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            <Filter className="w-4 h-4" />
            <span>Popular Only</span>
            {filterPopular && <Heart className="w-4 h-4 text-red-400" />}
          </button>
        </motion.div>

        {/* Enhanced Menu Items Grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredItems && filteredItems.length > 0 ? filteredItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onHoverStart={() => setHoveredItem(index)}
              onHoverEnd={() => setHoveredItem(null)}
              className="group"
            >
                <Card 
                  variant="menu" 
                  className={`h-full transition-all duration-300 bg-gray-900/80 backdrop-blur-sm border border-gray-700 ${
                    hoveredItem === index 
                      ? 'transform scale-105 shadow-2xl border-emirates-gold-500/50 bg-gray-900/90' 
                      : 'hover:border-gray-600'
                  }`}
                >
                  <div className="p-6">
                    {/* Header with Price */}
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="elegant-text text-xl font-bold text-white">
                            {item.name}
                          </h4>
                          {item.isPopular && (
                            <motion.div 
                              className="px-2 py-1 bg-emirates-gold-500 text-white text-xs rounded-full flex items-center space-x-1"
                              animate={{ scale: [1, 1.1, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                            >
                              <Heart className="w-3 h-3" />
                              <span>Popular</span>
                            </motion.div>
                          )}
                        </div>
                        <p className="arabic-text text-emirates-gold-400 text-lg mb-2">
                          {item.arabicName}
                        </p>
                        <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(item.difficulty)}`}>
                          <ChefHat className="w-3 h-3 mr-1" />
                          {item.difficulty}
                        </div>
                      </div>
                      <div className="text-right">
                        <motion.span 
                          className="text-emirates-gold-400 font-bold text-2xl"
                          animate={hoveredItem === index ? { scale: 1.1 } : { scale: 1 }}
                        >
                          {item.price}
                        </motion.span>
                      </div>
                    </div>

                    <p className="text-gray-300 mb-4 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Nutrition Highlight */}
                    <motion.div 
                      className="mb-4 p-2 bg-green-500/20 rounded-lg border border-green-500/30"
                      initial={{ opacity: 0, height: 0 }}
                      animate={hoveredItem === index ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-center space-x-2 text-green-400 text-sm">
                        <Leaf className="w-4 h-4" />
                        <span>{item.nutritionHighlight}</span>
                      </div>
                    </motion.div>

                    {/* Ingredients Preview */}
                    <motion.div 
                      className="mb-4"
                      initial={{ opacity: 0, height: 0 }}
                      animate={hoveredItem === index ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="text-sm text-gray-400 mb-2">Key Ingredients:</div>
                      <div className="flex flex-wrap gap-1">
                        {item.ingredients.slice(0, 4).map((ingredient, idx) => (
                          <span key={idx} className="px-2 py-1 bg-emirates-gold-500/20 text-emirates-gold-400 rounded text-xs">
                            {ingredient}
                          </span>
                        ))}
                      </div>
                    </motion.div>

                    {/* Item Info */}
                    <div className="flex items-center justify-between mb-4 text-sm text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-emirates-gold-500 fill-current" />
                        <span className="font-medium text-white">{item.rating}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{item.prepTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span>1-2</span>
                      </div>
                      <div className="flex items-center space-x-1 text-green-400">
                        <Leaf className="w-4 h-4" />
                        <span>Veg</span>
                      </div>
                    </div>

                    {/* Allergen Info */}
                    <motion.div 
                      className="mb-4"
                      initial={{ opacity: 0 }}
                      animate={hoveredItem === index ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {item.allergens.length > 0 && (
                        <div className="text-xs text-orange-400">
                          ⚠️ Contains: {item.allergens.join(', ')}
                        </div>
                      )}
                    </motion.div>

                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button className="w-full bg-emirates-gold-500 hover:bg-emirates-gold-600 text-white">
                        Learn More
                      </Button>
                    </motion.div>
                  </div>
                </Card>
              </motion.div>
          )) : (
            <div className="col-span-full text-center py-12">
              <div className="text-gray-400 text-lg">
                {filterPopular ? 'No popular items found in this category' : 'No items found in this category'}
              </div>
            </div>
          )}
        </motion.div>

        {/* Enhanced Menu Highlights */}
        <motion.div
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {[
            {
              icon: Star,
              title: 'Authentic Recipes',
              description: 'Traditional Middle Eastern recipes passed down through generations',
              color: 'from-emirates-gold-500 to-emirates-gold-600'
            },
            {
              icon: Utensils,
              title: 'Fresh Daily',
              description: 'All desserts and beverages prepared fresh daily with premium ingredients',
              color: 'from-emirates-burgundy-500 to-emirates-burgundy-600'
            },
            {
              icon: Coffee,
              title: 'Perfect Pairings',
              description: 'Expertly crafted beverage and dessert combinations for the ultimate experience',
              color: 'from-green-500 to-emerald-600'
            }
          ].map((highlight, index) => (
            <motion.div
              key={highlight.title}
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="text-center p-8 h-full bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-sm border border-gray-700 hover:border-emirates-gold-500/50 transition-all duration-300">
                <motion.div 
                  className={`w-16 h-16 bg-gradient-to-r ${highlight.color} rounded-full flex items-center justify-center mx-auto mb-6`}
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <highlight.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h4 className="elegant-text text-xl font-bold text-white mb-4">
                  {highlight.title}
                </h4>
                <p className="text-gray-300 leading-relaxed">
                  {highlight.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced Call to Action */}
        <motion.div
          className="mt-20 text-center"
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
                  className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="w-10 h-10" />
                </motion.div>
                
                <h3 className="elegant-text text-3xl font-bold mb-4">
                  Ready to Experience Authentic Emirates Cuisine?
                </h3>
                <p className="text-white/90 mb-8 text-lg leading-relaxed max-w-2xl mx-auto">
                  Order online for delivery or visit us at our Park Street location for the full experience. 
                  Taste the authentic flavors of Dubai right here in Kolkata.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      variant="outline" 
                      size="lg"
                      className="border-2 border-white text-white hover:bg-white hover:text-emirates-gold-600 font-semibold"
                    >
                      Order Online
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      variant="secondary" 
                      size="lg"
                      className="bg-white text-emirates-burgundy-800 hover:bg-emirates-cream-50 font-semibold"
                    >
                      View Full Menu
                    </Button>
                  </motion.div>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute top-6 left-6 w-8 h-8 border-2 border-white/30 rounded-full"></div>
                <div className="absolute bottom-6 right-6 w-6 h-6 border-2 border-white/30 rounded-full"></div>
                <div className="absolute top-1/2 left-12 w-4 h-4 bg-white/20 rounded-full"></div>
              </div>
            </Card>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MenuPreview;
