import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { Link } from 'react-router-dom';

/**
 * @typedef {object} HeroSectionProps
 * @property {string} headline - The main headline text.
 * @property {string} valueProposition - The value proposition text.
 * @property {string} ctaText - Text for the Call to Action button.
 * @property {string} ctaLink - Link for the Call to Action button.
 */
function HeroSection({ headline, valueProposition, ctaText, ctaLink }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary to-primary opacity-90"></div>

      {/* Content */}
      <div className="relative z-10 text-white px-4 max-w-4xl mx-auto">
        <motion.h1
          className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {headline.split(' ').map((word, index) => (
            <motion.span key={index} className="inline-block mr-2" variants={itemVariants}>
              {word}
            </motion.span>
          ))}
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl mb-8 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          {valueProposition}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <Link to={ctaLink}>
            <Button variant="secondary" className="text-primary px-8 py-4 text-lg">
              {ctaText}
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;