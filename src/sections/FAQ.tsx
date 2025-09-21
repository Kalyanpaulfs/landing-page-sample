import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, Clock,  Phone, Mail, Shield, Search, MessageCircle, BookOpen, Utensils, Truck, CreditCard, ThumbsUp, ExternalLink, PlayCircle, Users, AlertCircle } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Button from '../components/Button';

const FAQ: React.FC = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState('general');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredFAQs, setFilteredFAQs] = useState<any[]>([]);

  const faqCategories = [
    {
      id: 'general',
      title: 'General Questions',
      icon: HelpCircle,
      color: 'from-blue-500 to-cyan-600',
      count: 0,
    },
    {
      id: 'menu',
      title: 'Menu & Food',
      icon: Utensils,
      color: 'from-green-500 to-emerald-600',
      count: 0,
    },
    {
      id: 'service',
      title: 'Service & Delivery',
      icon: Truck,
      color: 'from-purple-500 to-indigo-600',
      count: 0,
    },
    {
      id: 'dietary',
      title: 'Dietary & Halal',
      icon: Shield,
      color: 'from-orange-500 to-red-600',
      count: 0,
    },
    {
      id: 'ordering',
      title: 'Ordering & Payment',
      icon: CreditCard,
      color: 'from-pink-500 to-rose-600',
      count: 0,
    },
  ];

  const faqs = {
    general: [
      {
        question: 'What is dulcie Dubai?',
        answer: 'dulcie Dubai is an authentic Emirates dessert cafe in Kolkata that specializes in traditional Middle Eastern desserts, beverages, and cuisine. We bring the authentic taste of Dubai to the heart of Kolkata with premium ingredients and traditional recipes.',
        helpful: 156,
        popular: true,
        tags: ['about', 'authentic', 'middle eastern', 'kolkata'],
        lastUpdated: 'Dec 2024',
        videoAnswer: true
      },
      {
        question: 'Where is dulcie Dubai located?',
        answer: 'We are located at Park Street, Kolkata. Our exact address is 123 Park Street, Near Flurys, Kolkata - 700016. We are easily accessible by metro (Park Street Station) and have parking facilities nearby.',
        helpful: 134,
        popular: true,
        tags: ['location', 'address', 'parking', 'metro'],
        lastUpdated: 'Dec 2024',
        videoAnswer: false
      },
      {
        question: 'What are your operating hours?',
        answer: 'We are open daily from 10:00 AM to 11:00 PM. We also offer special late-night hours on weekends (Friday and Saturday) until 12:00 AM for our dessert lovers.',
        helpful: 89,
        popular: true,
        tags: ['hours', 'timing', 'weekends', 'late night'],
        lastUpdated: 'Nov 2024',
        videoAnswer: false
      },
      {
        question: 'Do you take reservations?',
        answer: 'Yes, we highly recommend making reservations, especially for weekends and special occasions. You can book a table through our website, call us directly, or visit us in person. We also offer private dining options for special events.',
        helpful: 67,
        popular: false,
        tags: ['reservations', 'booking', 'private dining', 'events'],
        lastUpdated: 'Dec 2024',
        videoAnswer: false
      },
      {
        question: 'Do you host special events or celebrations?',
        answer: 'Yes! We regularly host cultural events, dessert tasting sessions, cooking workshops, and celebration packages for birthdays and anniversaries. Check our events calendar or follow our social media for upcoming events.',
        helpful: 45,
        popular: false,
        tags: ['events', 'celebrations', 'workshops', 'cultural'],
        lastUpdated: 'Dec 2024',
        videoAnswer: true
      }
    ],
    menu: [
      {
        question: 'What types of desserts do you serve?',
        answer: 'We serve authentic Emirates desserts including Knafeh, Baklava, Luqaimat, Mahalabia, Umm Ali, and Qatayef. We also offer modern fusion desserts that blend traditional Middle Eastern flavors with local Bengali influences.',
        helpful: 198,
        popular: true,
        tags: ['desserts', 'knafeh', 'baklava', 'authentic', 'fusion'],
        lastUpdated: 'Dec 2024',
        videoAnswer: true
      },
      {
        question: 'Do you have vegetarian options?',
        answer: 'Yes, most of our desserts are vegetarian-friendly. We use traditional ingredients like phyllo pastry, nuts, honey, and dairy products. All our desserts are clearly marked with dietary information on our menu.',
        helpful: 112,
        popular: true,
        tags: ['vegetarian', 'dietary', 'ingredients', 'menu'],
        lastUpdated: 'Nov 2024',
        videoAnswer: false
      },
      {
        question: 'What beverages do you offer?',
        answer: 'We serve traditional Arabic coffee, Karak tea, fresh fruit juices, and specialty drinks like rose milk shake and pomegranate juice. We also offer traditional Middle Eastern tea blends and coffee preparations.',
        helpful: 87,
        popular: false,
        tags: ['beverages', 'arabic coffee', 'karak tea', 'juices'],
        lastUpdated: 'Dec 2024',
        videoAnswer: false
      },
      {
        question: 'Can I customize my order?',
        answer: 'Absolutely! We understand that everyone has different preferences. You can request modifications to most of our desserts, such as adjusting sweetness levels, adding or removing nuts, or changing syrup flavors. Please inform us of any allergies or dietary restrictions.',
        helpful: 95,
        popular: false,
        tags: ['customization', 'allergies', 'preferences', 'modifications'],
        lastUpdated: 'Nov 2024',
        videoAnswer: false
      },
      {
        question: 'Do you offer seasonal or limited-time desserts?',
        answer: 'Yes! We introduce seasonal specialties during festivals like Ramadan, Eid, and Diwali. We also create limited-time fusion desserts that celebrate both Middle Eastern and Bengali culinary traditions. Follow us on social media for announcements!',
        helpful: 72,
        popular: false,
        tags: ['seasonal', 'limited time', 'festivals', 'fusion'],
        lastUpdated: 'Dec 2024',
        videoAnswer: true
      }
    ],
    service: [
      {
        question: 'Do you offer home delivery?',
        answer: 'Yes, we offer home delivery within a 10km radius of our location. Delivery charges apply based on distance. We also partner with major food delivery platforms like Swiggy, Zomato, and Uber Eats for your convenience.',
        helpful: 145,
        popular: true,
        tags: ['delivery', 'home delivery', 'swiggy', 'zomato', 'uber eats'],
        lastUpdated: 'Dec 2024',
        videoAnswer: false
      },
      {
        question: 'How long does delivery take?',
        answer: 'Our standard delivery time is 30-45 minutes for orders within 5km and 45-60 minutes for orders within 10km. Delivery times may vary during peak hours and special occasions.',
        helpful: 89,
        popular: true,
        tags: ['delivery time', 'timing', 'peak hours'],
        lastUpdated: 'Nov 2024',
        videoAnswer: false
      },
      {
        question: 'Do you offer catering services?',
        answer: 'Yes, we provide catering services for weddings, corporate events, birthday parties, and other special occasions. We offer both traditional Middle Eastern dessert platters and customized menus. Please contact us at least 48 hours in advance for catering orders.',
        helpful: 123,
        popular: true,
        tags: ['catering', 'weddings', 'corporate', 'events', 'advance booking'],
        lastUpdated: 'Dec 2024',
        videoAnswer: true
      },
      {
        question: 'Can I track my delivery order?',
        answer: 'Yes! When you order through our website or app, you receive real-time tracking updates. For orders placed through delivery platforms, you can track through their respective apps. Our staff will also call you with updates for large orders.',
        helpful: 76,
        popular: false,
        tags: ['tracking', 'real-time', 'updates', 'app'],
        lastUpdated: 'Nov 2024',
        videoAnswer: false
      }
    ],
    dietary: [
      {
        question: 'Are your desserts halal certified?',
        answer: 'Yes, all our desserts are prepared using halal-certified ingredients and follow traditional halal preparation methods. We maintain strict standards to ensure our offerings are suitable for all dietary preferences.',
        helpful: 167,
        popular: true,
        tags: ['halal', 'certified', 'dietary', 'religious'],
        lastUpdated: 'Dec 2024',
        videoAnswer: true
      },
      {
        question: 'Do you have gluten-free options?',
        answer: 'While most of our traditional desserts contain gluten (phyllo pastry, flour), we do offer some gluten-free options like Mahalabia and certain nut-based desserts. Please inform us of any gluten allergies, and we\'ll guide you to suitable options.',
        helpful: 98,
        popular: false,
        tags: ['gluten-free', 'allergies', 'mahalabia', 'nuts'],
        lastUpdated: 'Nov 2024',
        videoAnswer: false
      },
      {
        question: 'Can you accommodate food allergies?',
        answer: 'Yes, we take food allergies very seriously. Please inform us of any allergies when placing your order. We can modify our recipes to accommodate most common allergies, including nuts, dairy, and specific ingredients.',
        helpful: 134,
        popular: true,
        tags: ['allergies', 'modifications', 'nuts', 'dairy', 'safety'],
        lastUpdated: 'Dec 2024',
        videoAnswer: false
      },
      {
        question: 'Do you use artificial preservatives?',
        answer: 'No, we pride ourselves on using natural ingredients and traditional preparation methods. Our desserts are made fresh daily without artificial preservatives, colors, or flavors. We use natural sweeteners like honey, dates, and jaggery where possible.',
        helpful: 89,
        popular: false,
        tags: ['natural', 'preservatives', 'fresh', 'honey', 'dates'],
        lastUpdated: 'Nov 2024',
        videoAnswer: true
      }
    ],
    ordering: [
      {
        question: 'What payment methods do you accept?',
        answer: 'We accept cash, credit/debit cards, UPI payments (PhonePe, Google Pay, Paytm), net banking, and digital wallets. We also accept major international cards for our international customers.',
        helpful: 145,
        popular: true,
        tags: ['payment', 'upi', 'cards', 'digital wallet', 'international'],
        lastUpdated: 'Dec 2024',
        videoAnswer: false
      },
      {
        question: 'Can I place advance orders?',
        answer: 'Yes! We encourage advance orders, especially for large quantities, special occasions, or catering. You can place advance orders up to 7 days ahead through our website, phone, or by visiting us in person.',
        helpful: 76,
        popular: false,
        tags: ['advance orders', 'large quantities', 'special occasions'],
        lastUpdated: 'Nov 2024',
        videoAnswer: false
      },
      {
        question: 'Do you have a loyalty program?',
        answer: 'Yes! Our "dulcie Dubai Rewards" program offers points for every purchase, birthday treats, exclusive offers, and early access to new menu items. Sign up in-store or through our app to start earning rewards immediately.',
        helpful: 112,
        popular: true,
        tags: ['loyalty', 'rewards', 'points', 'birthday', 'exclusive'],
        lastUpdated: 'Dec 2024',
        videoAnswer: true
      },
      {
        question: 'Can I cancel or modify my order?',
        answer: 'Orders can be cancelled or modified within 10 minutes of placing them. For advance orders, modifications are possible up to 2 hours before the scheduled time. Please call us immediately if you need to make changes.',
        helpful: 67,
        popular: false,
        tags: ['cancel', 'modify', 'time limit', 'advance orders'],
        lastUpdated: 'Nov 2024',
        videoAnswer: false
      }
    ]
  };

  // Update category counts on mount
  useEffect(() => {
    // Category counts are calculated dynamically in the render
  }, []);

  // Filter FAQs based on search
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredFAQs(faqs[activeCategory as keyof typeof faqs] || []);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = faqs[activeCategory as keyof typeof faqs]?.filter(faq =>
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query) ||
        faq.tags.some(tag => tag.toLowerCase().includes(query))
      ) || [];
      setFilteredFAQs(filtered);
    }
  }, [searchQuery, activeCategory]);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const handleHelpful = (index: number) => {
    // In a real app, this would update the helpful count in the backend
    console.log(`Marked FAQ ${index} as helpful`);
  };

  const quickActions = [
    {
      title: 'Book a Table',
      description: 'Reserve your spot for an authentic experience',
      icon: Phone,
      action: 'reservation',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      title: 'Order Online',
      description: 'Get your favorites delivered',
      icon: Truck,
      action: 'order',
      color: 'from-green-500 to-emerald-600'
    },
    {
      title: 'Live Chat',
      description: 'Instant support from our team',
      icon: MessageCircle,
      action: 'chat',
      color: 'from-purple-500 to-indigo-600'
    },
    {
      title: 'Watch Videos',
      description: 'See our desserts being made',
      icon: PlayCircle,
      action: 'videos',
      color: 'from-pink-500 to-rose-600'
    }
  ];

  return (
    <section id="faq" className="py-20 relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-emirates-burgundy-950">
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
            title="Frequently Asked Questions"
            subtitle="Everything You Need to Know About dulcie Dubai"
            showArabic={true}
          />
        </motion.div>

        {/* Search Bar */}
        <motion.div
          className="max-w-2xl mx-auto mt-12 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for questions, menu items, services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-gray-900/80 backdrop-blur-sm border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emirates-gold-500/50 focus:border-emirates-gold-500 transition-all"
            />
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {quickActions.map((action, index) => (
            <motion.div
              key={action.title}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-4 text-center bg-gray-900/80 backdrop-blur-sm border border-gray-700 hover:border-emirates-gold-500/50 transition-all duration-300 cursor-pointer">
                <div className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                  <action.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-white text-sm mb-1">{action.title}</h4>
                <p className="text-xs text-gray-400">{action.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced Category Tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {faqCategories.map((category, index) => (
            <motion.button
              key={category.id}
              onClick={() => {
                setActiveCategory(category.id);
                setSearchQuery('');
              }}
              className={`relative overflow-hidden px-6 py-4 rounded-2xl font-medium transition-all duration-300 border-2 ${
                activeCategory === category.id
                  ? 'bg-emirates-gold-500 text-white shadow-2xl border-emirates-gold-500 scale-110'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-emirates-gold-500/20 hover:text-emirates-gold-400 border-gray-700 hover:border-emirates-gold-500/50'
              }`}
              whileHover={{ scale: activeCategory === category.id ? 1.1 : 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 bg-gradient-to-r ${category.color} rounded-full flex items-center justify-center`}>
                  <category.icon className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="font-semibold">{category.title}</div>
                  <div className="text-xs opacity-75">{faqs[category.id as keyof typeof faqs]?.length || 0} questions</div>
                </div>
              </div>
              
              {activeCategory === category.id && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-emirates-gold-500/20 to-emirates-burgundy-500/20 rounded-2xl"
                  layoutId="activeFAQTab"
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* FAQ Items */}
        <motion.div
          key={`${activeCategory}-${searchQuery}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto mb-16"
        >
          {searchQuery && (
            <div className="mb-6 text-center">
              <p className="text-gray-300">
                Found <span className="text-emirates-gold-400 font-semibold">{filteredFAQs.length}</span> results for 
                "<span className="text-white">{searchQuery}</span>"
              </p>
            </div>
          )}

          {filteredFAQs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="mb-4"
            >
              <Card className="overflow-hidden bg-gray-900/80 backdrop-blur-sm border border-gray-700 hover:border-emirates-gold-500/30 transition-all duration-300">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-6 text-left flex items-start justify-between hover:bg-gray-800/50 transition-colors duration-200"
                >
                  <div className="flex-1 pr-4">
                    <div className="flex items-center mb-2">
                      <h3 className="text-lg font-bold text-white">
                        {faq.question}
                      </h3>
                      {faq.popular && (
                        <span className="ml-2 px-2 py-1 bg-emirates-gold-500/20 text-emirates-gold-400 rounded-full text-xs">
                          Popular
                        </span>
                      )}
                      {faq.videoAnswer && (
                        <PlayCircle className="ml-2 w-4 h-4 text-red-400" />
                      )}
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-400">
                      <div className="flex items-center space-x-1">
                        <ThumbsUp className="w-3 h-3" />
                        <span>{faq.helpful} helpful</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>Updated {faq.lastUpdated}</span>
                      </div>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: openFAQ === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown className="w-6 h-6 text-emirates-gold-500" />
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {openFAQ === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6">
                        <div className="border-t border-gray-700 pt-4">
                          <p className="text-gray-300 leading-relaxed mb-4">
                            {faq.answer}
                          </p>
                          
                          {/* Tags */}
                          <div className="flex flex-wrap gap-2 mb-4">
                            {faq.tags.map((tag: string, tagIndex: number) => (
                              <span
                                key={tagIndex}
                                className="px-2 py-1 bg-gray-800 text-gray-400 rounded text-xs hover:bg-emirates-gold-500/20 hover:text-emirates-gold-400 transition-colors"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>

                          {/* Action Buttons */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <button
                                onClick={() => handleHelpful(index)}
                                className="flex items-center space-x-1 text-sm text-gray-400 hover:text-emirates-gold-400 transition-colors"
                              >
                                <ThumbsUp className="w-4 h-4" />
                                <span>Helpful ({faq.helpful})</span>
                              </button>
                              {faq.videoAnswer && (
                                <button className="flex items-center space-x-1 text-sm text-red-400 hover:text-red-300 transition-colors">
                                  <PlayCircle className="w-4 h-4" />
                                  <span>Watch Video</span>
                                </button>
                              )}
                            </div>
                            <button className="text-sm text-emirates-gold-400 hover:text-emirates-gold-300 transition-colors">
                              <ExternalLink className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>
          ))}

          {filteredFAQs.length === 0 && searchQuery && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <AlertCircle className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No results found</h3>
              <p className="text-gray-400 mb-4">
                Try searching with different keywords or browse our categories above.
              </p>
              <Button
                onClick={() => setSearchQuery('')}
                className="bg-emirates-gold-500 hover:bg-emirates-gold-600"
              >
                Clear Search
              </Button>
            </motion.div>
          )}
        </motion.div>

        {/* Enhanced Contact Information */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-emirates-gold-500/20 to-emirates-burgundy-800/20 rounded-2xl blur-xl"></div>
            <Card className="relative overflow-hidden bg-gradient-to-r from-emirates-gold-600 to-emirates-burgundy-800 text-white border-2 border-emirates-gold-500/50">
              <div className="p-8 md:p-12">
                <h3 className="text-3xl font-bold text-center mb-4">
                  Still Have Questions?
                </h3>
                <p className="text-center text-white/90 mb-8 text-lg">
                  Our friendly team is here to help you with anything you need to know about dulcie Dubai.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                  <div className="text-center">
                    <motion.div
                      className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <Phone className="w-8 h-8 text-white" />
                    </motion.div>
                    <h4 className="text-lg font-bold mb-2">Call Us</h4>
                    <p className="text-white/90 mb-2 font-semibold">+91 98765 43210</p>
                    <p className="text-sm text-white/70">Mon-Sun: 10 AM - 11 PM</p>
                    <p className="text-xs text-white/60 mt-1">Average response: 2 minutes</p>
                  </div>
                  
                  <div className="text-center">
                    <motion.div
                      className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4"
                      whileHover={{ scale: 1.1, rotate: -5 }}
                    >
                      <Mail className="w-8 h-8 text-white" />
                    </motion.div>
                    <h4 className="text-lg font-bold mb-2">Email Us</h4>
                    <p className="text-white/90 mb-2 font-semibold">info@dulciedubai.com</p>
                    <p className="text-sm text-white/70">We respond within 2 hours</p>
                    <p className="text-xs text-white/60 mt-1">24/7 email support</p>
                  </div>
                  
                  <div className="text-center">
                    <motion.div
                      className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <MessageCircle className="w-8 h-8 text-white" />
                    </motion.div>
                    <h4 className="text-lg font-bold mb-2">Live Chat</h4>
                    <p className="text-white/90 mb-2 font-semibold">Instant Support</p>
                    <p className="text-sm text-white/70">Available 10 AM - 10 PM</p>
                    <p className="text-xs text-white/60 mt-1">Real-time assistance</p>
                  </div>
                </div>

                <div className="text-center">
                  <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button className="bg-white text-emirates-gold-600 hover:bg-white/90 hover:text-emirates-gold-700 font-semibold px-8 py-3">
                        <Phone className="w-5 h-5 mr-2" />
                        Call Now
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button variant="outline" className="border-white text-white hover:bg-white hover:text-emirates-gold-600 px-8 py-3">
                        <MessageCircle className="w-5 h-5 mr-2" />
                        Start Live Chat
                      </Button>
                    </motion.div>
                  </div>

                  <div className="flex justify-center space-x-8 text-sm text-white/80">
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4" />
                      <span>500+ questions answered daily</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span>Average response: 3 minutes</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-4 left-4 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
              <div className="absolute bottom-4 right-4 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>
            </Card>
          </div>
        </motion.div>

        {/* FAQ Analytics & Feedback */}
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">Help Us Improve</h3>
            <p className="text-gray-300">Your feedback helps us serve you better</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 text-center bg-gray-900/80 backdrop-blur-sm border border-gray-700">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <ThumbsUp className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold text-white mb-2">Found it Helpful?</h4>
              <p className="text-sm text-gray-400 mb-4">Rate the usefulness of our FAQ</p>
              <Button size="sm" className="bg-green-500 hover:bg-green-600">
                Rate FAQ
              </Button>
            </Card>

            <Card className="p-6 text-center bg-gray-900/80 backdrop-blur-sm border border-gray-700">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <HelpCircle className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold text-white mb-2">Missing Something?</h4>
              <p className="text-sm text-gray-400 mb-4">Suggest new questions to add</p>
              <Button size="sm" className="bg-blue-500 hover:bg-blue-600">
                Suggest Question
              </Button>
            </Card>

            <Card className="p-6 text-center bg-gray-900/80 backdrop-blur-sm border border-gray-700">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold text-white mb-2">Need More Info?</h4>
              <p className="text-sm text-gray-400 mb-4">Browse our detailed guides</p>
              <Button size="sm" className="bg-purple-500 hover:bg-purple-600">
                View Guides
              </Button>
            </Card>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;