import React from 'react';
import { motion } from 'framer-motion';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
  showArabic?: boolean;
}

const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
  align = 'center',
  className = '',
  showArabic = false,
}) => {
  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };
  
  return (
    <motion.div
      className={`${alignClasses[align]} ${className}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      {showArabic && (
        <div
          className="arabic-text text-dubai-gold-500 text-2xl mb-2 text-shadow-gold"
          data-aos="fade-right"
          data-aos-duration="600"
          data-aos-delay="200"
        >
          دبي الحلوة
        </div>
      )}
      
      <h2
        className="elegant-text text-4xl md:text-5xl font-bold text-warm-cream-100 mb-4 text-shadow-gold"
        data-aos="fade-up"
        data-aos-duration="600"
        data-aos-delay="100"
      >
        {title}
      </h2>
      
      {subtitle && (
        <p
          className="text-lg text-warm-cream-200 max-w-2xl mx-auto"
          data-aos="fade-up"
          data-aos-duration="600"
          data-aos-delay="300"
        >
          {subtitle}
        </p>
      )}
      
      <div
        className="w-24 h-1 bg-gradient-to-r from-dubai-gold-400 via-indian-saffron-500 to-fusion-burgundy-500 mx-auto mt-6"
        data-aos="zoom-in"
        data-aos-duration="800"
        data-aos-delay="400"
      />
    </motion.div>
  );
};

export default SectionTitle;
