import React, { useState } from 'react';
import { motion } from 'framer-motion';
import GallerySection from '../components/GallerySection'; // Reusing the component
import Button from '../components/Button';

/**
 * @typedef {object} GalleryProps
 * No props for Gallery component.
 */
function Gallery() {
  const allImages = [
    { src: '/images/gallery-placeholder-1.svg', alt: 'Produk Segar' },
    { src: '/images/gallery-placeholder-2.svg', alt: 'Rak Penuh Barang' },
    { src: '/images/gallery-placeholder-3.svg', alt: 'Pelayanan Ramah' },
    { src: '/images/gallery-placeholder-4.svg', alt: 'Buah & Sayur' },
    { src: '/images/gallery-placeholder-5.svg', alt: 'Area Kasir' },
    { src: '/images/gallery-placeholder-6.svg', alt: 'Produk Lokal' },
    { src: '/images/gallery-placeholder-7.svg', alt: 'Minuman Dingin' },
    { src: '/images/gallery-placeholder-8.svg', alt: 'Snack Favorit' },
    { src: '/images/gallery-placeholder-9.svg', alt: 'Kebutuhan Dapur' },
    { src: '/images/gallery-placeholder-10.svg', alt: 'Toko Bersih' },
    { src: '/images/gallery-placeholder-11.svg', alt: 'Pelanggan Senang' },
    { src: '/images/gallery-placeholder-12.svg', alt: 'Promo Menarik' },
  ];

  const categories = [
    { name: 'All', filter: 'all' },
    { name: 'Products', filter: 'product' },
    { name: 'Store', filter: 'store' },
    { name: 'Customers', filter: 'customer' },
  ];

  const [activeFilter, setActiveFilter] = useState('all');

  const filteredImages = allImages.filter(image => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'product' && (image.alt.includes('Produk') || image.alt.includes('Buah') || image.alt.includes('Minuman') || image.alt.includes('Snack') || image.alt.includes('Dapur'))) return true;
    if (activeFilter === 'store' && (image.alt.includes('Rak') || image.alt.includes('Area Kasir') || image.alt.includes('Toko Bersih'))) return true;
    if (activeFilter === 'customer' && (image.alt.includes('Pelayanan') || image.alt.includes('Pelanggan'))) return true;
    return false;
  });

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="gallery-page">
      {/* Hero Section for Gallery */}
      <section className="bg-gradient-to-br from-primary to-accent text-white py-20 text-center">
        <div className="container mx-auto px-4">
          <motion.h1
            className="text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Galeri Toko Kami
          </motion.h1>
          <motion.p
            className="text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Lihat lebih dekat suasana, produk, dan momen-momen di Toko Klontong Ajat.
          </motion.p>
        </div>
      </section>

      {/* Filter Buttons */}
      <motion.section
        className="py-8 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="container mx-auto px-4 text-center">
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {categories.map(category => (
              <Button
                key={category.filter}
                variant={activeFilter === category.filter ? 'primary' : 'outline'}
                onClick={() => setActiveFilter(category.filter)}
                className="min-w-[120px]"
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Gallery Showcase */}
      <GallerySection
        images={filteredImages}
        title="Koleksi Foto Kami"
        description="Jelajahi berbagai sudut toko kami dan produk-produk pilihan yang kami banggakan."
      />
    </div>
  );
}

export default Gallery;