import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Instagram, Heart, Star, Camera, Share2, Eye, Grid, List, Filter } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Button from '../components/Button';

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'masonry'>('grid');
  const [hoveredImage, setHoveredImage] = useState<number | null>(null);
  const [likedImages, setLikedImages] = useState<Set<number>>(new Set([2, 4, 7, 9]));
  const [showFilters, setShowFilters] = useState(false);

  const galleryImages = [
    {
      id: 1,
      category: 'interior',
      title: 'Elegant Dining Area',
      description: 'Our beautifully designed interior with Middle Eastern elements',
      likes: 124,
      views: 890,
      tags: ['interior', 'design', 'ambiance'],
      featured: false,
      height: 'h-64'
    },
    {
      id: 2,
      category: 'food',
      title: 'Traditional Knafeh',
      description: 'Freshly prepared knafeh with rose syrup',
      likes: 189,
      views: 1245,
      tags: ['dessert', 'traditional', 'knafeh'],
      featured: true,
      height: 'h-80'
    },
    {
      id: 3,
      category: 'interior',
      title: 'Arabic Coffee Corner',
      description: 'Traditional coffee preparation area',
      likes: 156,
      views: 678,
      tags: ['coffee', 'traditional', 'setup'],
      featured: false,
      height: 'h-64'
    },
    {
      id: 4,
      category: 'food',
      title: 'Baklava Collection',
      description: 'Assorted baklava with nuts and honey',
      likes: 203,
      views: 1567,
      tags: ['baklava', 'collection', 'nuts'],
      featured: true,
      height: 'h-72'
    },
    {
      id: 5,
      category: 'experience',
      title: 'Customer Experience',
      description: 'Happy customers enjoying their desserts',
      likes: 178,
      views: 934,
      tags: ['customers', 'happy', 'dining'],
      featured: false,
      height: 'h-64'
    },
    {
      id: 6,
      category: 'food',
      title: 'Luqaimat Delight',
      description: 'Sweet dumplings with date syrup',
      likes: 142,
      views: 756,
      tags: ['luqaimat', 'sweet', 'traditional'],
      featured: false,
      height: 'h-64'
    },
    {
      id: 7,
      category: 'interior',
      title: 'Traditional Seating',
      description: 'Comfortable seating with Arabic patterns',
      likes: 98,
      views: 567,
      tags: ['seating', 'patterns', 'comfort'],
      featured: false,
      height: 'h-72'
    },
    {
      id: 8,
      category: 'food',
      title: 'Mahalabia Perfection',
      description: 'Creamy milk pudding with pistachios',
      likes: 167,
      views: 823,
      tags: ['mahalabia', 'creamy', 'pistachios'],
      featured: true,
      height: 'h-64'
    },
    {
      id: 9,
      category: 'experience',
      title: 'Chef in Action',
      description: 'Our chef preparing authentic desserts',
      likes: 234,
      views: 1890,
      tags: ['chef', 'preparation', 'authentic'],
      featured: true,
      height: 'h-80'
    },
  ];

  const categories = [
    { id: 'all', name: 'All Photos', count: galleryImages.length },
    { id: 'interior', name: 'Interior', count: galleryImages.filter(img => img.category === 'interior').length },
    { id: 'food', name: 'Food', count: galleryImages.filter(img => img.category === 'food').length },
    { id: 'experience', name: 'Experience', count: galleryImages.filter(img => img.category === 'experience').length },
  ];

  const [activeCategory, setActiveCategory] = useState('all');

  const filteredImages = activeCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const featuredImages = galleryImages.filter(img => img.featured);

  const toggleLike = (imageId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const newLikedImages = new Set(likedImages);
    if (likedImages.has(imageId)) {
      newLikedImages.delete(imageId);
    } else {
      newLikedImages.add(imageId);
    }
    setLikedImages(newLikedImages);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      const currentIndex = filteredImages.findIndex(img => img.id === selectedImage);
      const nextIndex = (currentIndex + 1) % filteredImages.length;
      setSelectedImage(filteredImages[nextIndex].id);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      const currentIndex = filteredImages.findIndex(img => img.id === selectedImage);
      const prevIndex = currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1;
      setSelectedImage(filteredImages[prevIndex].id);
    }
  };

  const handleKeyPress = (e: KeyboardEvent) => {
    if (selectedImage) {
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'Escape') setSelectedImage(null);
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [selectedImage]);

  return (
    <section id="gallery" className="py-20 relative overflow-hidden bg-gradient-to-br from-dubai-navy-900 via-spice-brown-900 to-dubai-navy-800">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-1/4 w-64 h-64 bg-emirates-gold-500/5 rounded-full blur-3xl"></div>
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
            title="Gallery"
            subtitle="A Visual Journey Through Our Emirates Experience"
            showArabic={true}
          />
        </motion.div>

        {/* Featured Images Carousel */}
        <motion.div 
          className="mt-12 mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold text-center text-warm-cream-200 mb-8 elegant-text">
            Featured Moments
          </h3>
          <div className="flex overflow-x-auto space-x-4 pb-4 scrollbar-hide">
            {featuredImages.map((image, index) => (
              <motion.div
                key={image.id}
                className="flex-shrink-0 w-64 cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedImage(image.id)}
              >
                <Card className="overflow-hidden bg-gradient-to-br from-emirates-gold-100/10 to-emirates-burgundy-100/10 border border-emirates-gold-500/30">
                  <div className="relative h-40 bg-gradient-to-br from-emirates-gold-400 to-emirates-burgundy-600">
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="text-center text-white">
                        <Star className="w-8 h-8 mx-auto mb-2" />
                        <p className="font-medium text-sm">{image.title}</p>
                      </div>
                    </div>
                    <div className="absolute top-2 right-2 bg-emirates-gold-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                      Featured
                    </div>
                  </div>
                  <div className="p-3">
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <div className="flex items-center space-x-2">
                        <Heart className="w-3 h-3" />
                        <span>{image.likes}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Eye className="w-3 h-3" />
                        <span>{image.views}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Enhanced Controls */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
          {/* Category Filter */}
          <motion.div
            className="flex flex-wrap gap-2 sm:gap-4"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {categories.map((category, index) => (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium transition-all duration-300 text-sm sm:text-base border ${
                  activeCategory === category.id
                    ? 'bg-emirates-gold-500 text-white shadow-lg border-emirates-gold-500'
                    : 'bg-gray-800/50 text-gray-300 hover:bg-emirates-gold-500/20 hover:text-emirates-gold-400 border-gray-600 hover:border-emirates-gold-500/50'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <span>{category.name}</span>
                <span className="ml-2 text-xs opacity-75">({category.count})</span>
              </motion.button>
            ))}
          </motion.div>

          {/* View Controls */}
          <motion.div 
            className="flex items-center space-x-4"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-3 py-2 bg-gray-800/50 text-gray-300 rounded-lg hover:bg-emirates-gold-500/20 hover:text-emirates-gold-400 transition-all duration-300"
            >
              <Filter className="w-4 h-4" />
              <span className="text-sm">Filters</span>
            </button>
            
            <div className="flex items-center space-x-2 bg-gray-800/50 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded transition-all duration-300 ${
                  viewMode === 'grid' ? 'bg-emirates-gold-500 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('masonry')}
                className={`p-2 rounded transition-all duration-300 ${
                  viewMode === 'masonry' ? 'bg-emirates-gold-500 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Enhanced Gallery Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${viewMode}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className={`grid gap-4 sm:gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onHoverStart={() => setHoveredImage(image.id)}
                onHoverEnd={() => setHoveredImage(null)}
                className={`group cursor-pointer ${viewMode === 'masonry' ? image.height : 'h-64'}`}
                onClick={() => setSelectedImage(image.id)}
              >
                <Card className={`overflow-hidden p-0 h-full transition-all duration-300 bg-gray-900/50 backdrop-blur-sm border border-gray-700 ${
                  hoveredImage === image.id 
                    ? 'transform scale-105 shadow-2xl border-emirates-gold-500/50' 
                    : 'hover:border-gray-600'
                }`}>
                  {/* Enhanced Image Container */}
                  <div className="relative h-full bg-gradient-to-br from-emirates-gold-400 to-emirates-burgundy-600 overflow-hidden">
                    <div className="absolute inset-0 bg-emirates-gold-400/20 flex items-center justify-center">
                      <div className="text-center text-white">
                        <motion.div 
                          className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-2"
                          animate={hoveredImage === image.id ? { rotate: 360 } : { rotate: 0 }}
                          transition={{ duration: 0.5 }}
                        >
                          <Camera className="w-8 h-8" />
                        </motion.div>
                        <p className="font-medium">{image.title}</p>
                        <p className="text-xs opacity-75 mt-1">Click to view</p>
                      </div>
                    </div>
                    
                    {/* Enhanced Overlay */}
                    <motion.div 
                      className="absolute inset-0 bg-black/0 flex items-center justify-center"
                      animate={hoveredImage === image.id ? { backgroundColor: 'rgba(0,0,0,0.4)' } : { backgroundColor: 'rgba(0,0,0,0)' }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={hoveredImage === image.id ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.3 }}
                        className="flex space-x-3"
                      >
                        <motion.button
                          className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                          onClick={(e) => toggleLike(image.id, e)}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Heart className={`w-6 h-6 ${likedImages.has(image.id) ? 'text-red-500 fill-current' : 'text-white'}`} />
                        </motion.button>
                        <motion.button
                          className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Share2 className="w-6 h-6 text-white" />
                        </motion.button>
                        <motion.button
                          className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Instagram className="w-6 h-6 text-white" />
                        </motion.button>
                      </motion.div>
                    </motion.div>

                    {/* Enhanced Stats */}
                    <div className="absolute top-4 right-4 space-y-2">
                      <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
                        <Heart className={`w-4 h-4 ${likedImages.has(image.id) ? 'text-red-500 fill-current' : 'text-emirates-brown-600'}`} />
                        <span className="text-sm font-medium text-emirates-brown-700">
                          {likedImages.has(image.id) ? image.likes + 1 : image.likes}
                        </span>
                      </div>
                      <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
                        <Eye className="w-4 h-4 text-emirates-brown-600" />
                        <span className="text-sm font-medium text-emirates-brown-700">
                          {image.views}
                        </span>
                      </div>
                    </div>

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-2 py-1 bg-emirates-gold-500 text-white text-xs rounded-full font-medium capitalize">
                        {image.category}
                      </span>
                    </div>

                    {/* Tags */}
                    <motion.div 
                      className="absolute bottom-4 left-4 flex flex-wrap gap-1"
                      initial={{ opacity: 0, y: 10 }}
                      animate={hoveredImage === image.id ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                    >
                      {image.tags.slice(0, 2).map((tag, idx) => (
                        <span key={idx} className="px-2 py-1 bg-black/50 text-white text-xs rounded backdrop-blur-sm">
                          #{tag}
                        </span>
                      ))}
                    </motion.div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Enhanced Instagram CTA */}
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
                <div className="flex items-center justify-center mb-6">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="mr-4"
                  >
                    <Instagram className="w-10 h-10" />
                  </motion.div>
                  <h3 className="elegant-text text-3xl font-bold">
                    Follow Our Journey
                  </h3>
                </div>
                <p className="text-white/90 mb-8 text-lg leading-relaxed max-w-2xl mx-auto">
                  Stay updated with our latest creations, behind-the-scenes moments, 
                  and customer experiences. Join our growing community of food lovers!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      variant="outline" 
                      size="lg"
                      className="border-2 border-white text-white hover:bg-white hover:text-emirates-gold-600 font-semibold"
                    >
                      <Instagram className="w-5 h-5 mr-2" />
                      Follow @dulceDubai
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      variant="secondary"
                      size="lg" 
                      className="bg-white text-emirates-burgundy-800 hover:bg-emirates-cream-50 font-semibold"
                    >
                      <Camera className="w-5 h-5 mr-2" />
                      Share Your Visit
                    </Button>
                  </motion.div>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>
      </div>

      {/* Enhanced Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className="relative max-w-6xl max-h-full bg-gray-900 rounded-2xl overflow-hidden border border-emirates-gold-500/30"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Enhanced Header */}
              <div className="flex items-center justify-between p-4 bg-gray-800/50 backdrop-blur-sm border-b border-gray-700">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {filteredImages.find(img => img.id === selectedImage)?.title}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {filteredImages.find(img => img.id === selectedImage)?.description}
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 text-gray-400">
                    <Heart className="w-4 h-4" />
                    <span>{filteredImages.find(img => img.id === selectedImage)?.likes}</span>
                  </div>
                  <button
                    className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-red-500 transition-colors"
                    onClick={() => setSelectedImage(null)}
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>

              {/* Navigation Buttons */}
              <button
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-gray-800/90 rounded-full flex items-center justify-center hover:bg-emirates-gold-500 transition-colors z-10"
                onClick={prevImage}
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>

              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-gray-800/90 rounded-full flex items-center justify-center hover:bg-emirates-gold-500 transition-colors z-10"
                onClick={nextImage}
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>

              {/* Enhanced Image Display */}
              <div className="relative">
                <div className="w-full h-96 md:h-[32rem] bg-gradient-to-br from-emirates-gold-400 to-emirates-burgundy-600 flex items-center justify-center">
                  <div className="text-center text-white">
                    <motion.div 
                      className="w-32 h-32 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    >
                      <Camera className="w-16 h-16" />
                    </motion.div>
                    <h3 className="text-2xl font-bold mb-2">
                      {filteredImages.find(img => img.id === selectedImage)?.title}
                    </h3>
                    <p className="text-lg opacity-75">High-quality image placeholder</p>
                    <div className="mt-4 flex justify-center space-x-4">
                      <div className="flex items-center space-x-1 bg-white/20 px-3 py-1 rounded-full">
                        <Heart className="w-4 h-4" />
                        <span>{filteredImages.find(img => img.id === selectedImage)?.likes}</span>
                      </div>
                      <div className="flex items-center space-x-1 bg-white/20 px-3 py-1 rounded-full">
                        <Eye className="w-4 h-4" />
                        <span>{filteredImages.find(img => img.id === selectedImage)?.views}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Image Counter */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-gray-800/90 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm">
                {filteredImages.findIndex(img => img.id === selectedImage) + 1} / {filteredImages.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;