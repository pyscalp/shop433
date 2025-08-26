import React from 'react';
import { motion } from 'framer-motion';
import Card from './Card'; // Assuming Card component exists

/**
 * @typedef {object} GallerySectionProps
 * @property {Array<object>} images - Array of image objects { src: string, alt: string }.
 * @property {string} [title='Our Gallery'] - Title for the gallery section.
 * @property {string} [description='Explore our collection of fresh products and happy customers.'] - Description for the gallery section.
 */
function GallerySection({ images, title = 'Our Gallery', description = 'Explore our collection of fresh products and happy customers.' }) {
  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-16 bg-light">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl font-bold text-center text-dark mb-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          {title}
        </motion.h2>
        <motion.p
          className="text-lg text-center text-gray-600 mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {description}
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((image, index) => (
            <motion.div
              key={index}
              variants={imageVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden p-0">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="w-full h-48 object-cover transform transition-transform duration-300 hover:scale-105"
                />
                <div className="p-4">
                  <p className="text-dark font-semibold">{image.alt}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GallerySection;