import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, MapPin, Phone, Clock } from 'lucide-react';
import Button from '../components/Button';
import dulcieLogo from '../assets/dulcie_logo.png';
import heroImage1 from '../assets/dulcie_hero_1.png';
import heroImage2 from '../assets/dulcie_hero.png';

const Hero: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);

    // Hero images array
    const heroImages = [heroImage1, heroImage2];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Auto-slide effect
    useEffect(() => {
        const slideInterval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroImages.length);
        }, 5000); // Change slide every 5 seconds

        return () => clearInterval(slideInterval);
    }, [heroImages.length]);

    const navItems = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Menu', href: '#menu' },
        { name: 'Gallery', href: '#gallery' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Slideshow Background */}
            <div className="absolute inset-0">
                {heroImages.map((image, index) => (
                    <motion.div
                        key={index}
                        className="absolute inset-0"
                        initial={{ opacity: 0 }}
                        animate={{ 
                            opacity: currentSlide === index ? 1 : 0,
                            scale: currentSlide === index ? 1 : 1.05 
                        }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                    >
                        <div
                            className="w-full h-full bg-cover bg-center bg-no-repeat"
                            style={{
                                backgroundImage: `url(${image})`,
                            }}
                        />
                        {/* Overlay for better text readability */}
                        <div className="absolute inset-0 bg-black/40"></div>
                        <div className="absolute inset-0 gradient-desert-sunset opacity-30"></div>
                    </motion.div>
                ))}
            </div>

            {/* Slide Indicators */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
                {heroImages.map((_, index) => (
                    <button
                        key={index}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            currentSlide === index 
                                ? 'bg-dubai-gold-500 scale-125' 
                                : 'bg-white/50 hover:bg-white/80'
                        }`}
                        onClick={() => setCurrentSlide(index)}
                    />
                ))}
            </div>

            {/* Navigation */}
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled ? 'bg-dubai-navy-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
            }`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        {/* Logo */}
                        <motion.div
                            className="flex items-center"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="flex items-center">
                                <img
                                    src={dulcieLogo}
                                    alt="dulcie Dubai Logo"
                                    className={`h-16 w-auto object-contain transition-all duration-300 ${
                                        scrolled ? 'filter-none' : 'brightness-125 contrast-125'
                                    }`}
                                />
                            </div>
                        </motion.div>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center space-x-8">
                            {navItems.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className={`font-medium transition-colors duration-200 hover:text-dubai-gold-400 ${
                                        scrolled ? 'text-warm-cream-100' : 'text-white'
                                    }`}
                                >
                                    {item.name}
                                </a>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="hidden md:flex items-center space-x-4">
                            <Button variant="outline" size="sm" className={`transition-all duration-300 ${
                                scrolled 
                                    ? 'border-warm-cream-100 text-warm-cream-100 hover:bg-warm-cream-100 hover:text-dubai-navy-900 hover:border-warm-cream-100' 
                                    : 'border-white text-white hover:bg-white hover:text-dubai-navy-900 hover:border-white'
                            }`}>
                                Order Now
                            </Button>
                            <Button variant="primary" size="sm" className={scrolled ? 'gradient-dubai-gold hover:shadow-xl' : ''}>
                                Reserve Table
                            </Button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden p-2"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? (
                                <X className={`w-6 h-6 transition-colors duration-200 ${
                                    scrolled ? 'text-warm-cream-100' : 'text-white'
                                }`} />
                            ) : (
                                <Menu className={`w-6 h-6 transition-colors duration-200 ${
                                    scrolled ? 'text-warm-cream-100' : 'text-white'
                                }`} />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <motion.div
                        className="md:hidden bg-dubai-navy-900/98 backdrop-blur-md border-t border-dubai-gold-500/20"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="px-4 py-6 space-y-4">
                            {navItems.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="block text-warm-cream-100 font-medium hover:text-dubai-gold-400 transition-colors duration-200 py-2"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item.name}
                                </a>
                            ))}
                            <div className="pt-4 space-y-3 border-t border-dubai-gold-500/20">
                                <Button variant="outline" size="sm" className="w-full border-warm-cream-100 text-warm-cream-100 hover:bg-warm-cream-100 hover:text-dubai-navy-900 hover:border-warm-cream-100 transition-all duration-300">
                                    Order Now
                                </Button>
                                <Button variant="primary" size="sm" className="w-full gradient-dubai-gold hover:shadow-xl">
                                    Reserve Table
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </nav>

            {/* Hero Content */}
            <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
                <motion.div
                    className="mb-8"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h1 className="arabic-text text-4xl sm:text-6xl md:text-8xl font-bold text-white mb-4 text-shadow-gold">
                        دبي الحلوة
                    </h1>
                    <h2 className="elegant-text text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-6 text-shadow-gold">
                        Dulcie Dubai
                    </h2>
                </motion.div>

                <motion.p
                    className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 max-w-4xl mx-auto leading-relaxed px-4"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    Experience Dubai's Finest Desserts in the Heart of Kolkata
                </motion.p>

                <motion.p
                    className="text-base sm:text-lg md:text-xl text-white/80 mb-12 max-w-3xl mx-auto px-4"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    Authentic Emirates cuisine meets Bengali hospitality. Discover traditional Middle Eastern desserts,
                    premium Arabic coffee, and the warm embrace of Dubai's culinary heritage right here in Kolkata.
                </motion.p>

                <motion.div
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                >
                    <Button size="lg" className="w-full sm:w-auto text-sm sm:text-base">
                        View Our Menu
                    </Button>
                    <Button variant="outline" size="lg" className="w-full sm:w-auto border-white text-white hover:gradient-dubai-gold hover:text-white hover:border-dubai-gold-500 text-sm sm:text-base">
                        Order Online
                    </Button>
                </motion.div>

                {/* Quick Info */}
                <motion.div
                    className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 max-w-4xl mx-auto px-4"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.0 }}
                >
                    <div className="flex items-center justify-center space-x-2 text-white/90 text-sm sm:text-base">
                        <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                        <span>Park Street, Kolkata</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-white/90 text-sm sm:text-base">
                        <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                        <span>+91 98765 43210</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-white/90 text-sm sm:text-base">
                        <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                        <span>10 AM - 11 PM Daily</span>
                    </div>
                </motion.div>
            </div>

            {/* Floating Elements */}
            <motion.div
                className="absolute top-20 left-10 w-20 h-20 bg-dubai-gold-400/20 rounded-full"
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute bottom-20 right-10 w-16 h-16 bg-indian-saffron-400/20 rounded-full"
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute top-1/2 right-20 w-12 h-12 bg-fusion-burgundy-400/20 rounded-full"
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
        </section>
    );
};

export default Hero;