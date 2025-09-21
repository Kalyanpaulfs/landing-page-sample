import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'menu' | 'testimonial' | 'feature';
  hover?: boolean;
}

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  variant = 'default',
  hover = true,
}) => {
  const baseClasses = 'rounded-xl shadow-lg transition-all duration-300';
  
  const variantClasses = {
    default: 'bg-dubai-navy-900 border border-dubai-gold-200 card-glow',
    menu: 'bg-dubai-navy-900 border border-dubai-gold-200 overflow-hidden card-glow',
    testimonial: 'bg-dubai-navy-800 border border-dubai-gold-200 card-glow',
    feature: 'bg-gradient-to-br from-dubai-navy-900 via-spice-brown-900 to-dubai-navy-800 border border-dubai-gold-200 card-glow',
  };
  
  const hoverClasses = hover ? 'hover:shadow-2xl hover:-translate-y-2' : '';
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${hoverClasses} ${className}`;
  
  return (
    <motion.div
      className={classes}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {children}
    </motion.div>
  );
};

export default Card;
