import React from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import Button from '../components/Button';
import GallerySection from '../components/GallerySection'; // Import GallerySection

/**
 * @typedef {object} HomeProps
 * No props for Home component.
 */
function Home() {
  const services = [
    {
      title: 'Produk Segar',
      description: 'Kami menyediakan buah, sayur, dan daging segar setiap hari langsung dari petani.',
      iconName: 'Package',
    },
    {
      title: 'Harga Terjangkau',
      description: 'Dapatkan kebutuhan sehari-hari dengan harga terbaik yang tidak menguras kantong.',
      iconName: 'ShoppingCart',
    },
    {
      title: 'Pengiriman Cepat',
      description: 'Layanan antar cepat untuk pesanan Anda, sampai di rumah dalam sekejap.',
      iconName: 'Truck',
    },
  ];

  const testimonials = [
    {
      quote: 'Toko Klontong Ajat selalu jadi pilihan utama saya. Produknya lengkap dan pelayanannya ramah!',
      author: 'Budi Santoso',
      role: 'Pelanggan Setia',
      rating: 5,
    },
    {
      quote: 'Sangat terbantu dengan layanan antar, barang sampai cepat dan kualitasnya tidak diragukan lagi.',
      author: 'Siti Aminah',
      role: 'Ibu Rumah Tangga',
      rating: 5,
    },
    {
      quote: 'Harga bersaing dan banyak promo menarik. Rekomendasi banget buat belanja bulanan!',
      author: 'Joko Susilo',
      role: 'Karyawan Swasta',
      rating: 4,
    },
  ];

  const galleryImages = [
    { src: '/images/gallery-placeholder-1.svg', alt: 'Produk Segar' },
    { src: '/images/gallery-placeholder-2.svg', alt: 'Rak Penuh Barang' },
    { src: '/images/gallery-placeholder-3.svg', alt: 'Pelayanan Ramah' },
    { src: '/images/gallery-placeholder-4.svg', alt: 'Buah & Sayur' },
    { src: '/images/gallery-placeholder-5.svg', alt: 'Area Kasir' },
    { src: '/images/gallery-placeholder-6.svg', alt: 'Produk Lokal' },
  ];

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="home-page">
      <HeroSection
        headline="Kebutuhan Sehari-hari Anda, Ada di Toko Klontong Ajat!"
        valueProposition="Kami menyediakan berbagai macam produk segar dan kebutuhan rumah tangga dengan harga terbaik dan pelayanan ramah."
        ctaText="Lihat Produk Kami"
        ctaLink="/services"
      />

      {/* Services Preview Section */}
      <motion.section
        className="py-16 bg-light"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-dark mb-4">Layanan Kami</h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Kami berkomitmen untuk memberikan pengalaman belanja terbaik dengan berbagai layanan unggulan.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div key={index} variants={sectionVariants}>
                <ServiceCard {...service} />
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button variant="primary" onClick={() => window.location.href = '/services'}>
              Lihat Semua Layanan
            </Button>
          </div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        className="py-16 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-dark mb-4">Apa Kata Pelanggan Kami?</h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Kepuasan Anda adalah prioritas kami. Dengarkan pengalaman mereka yang sudah merasakan manfaat belanja di Toko Klontong Ajat.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div key={index} variants={sectionVariants}>
                <TestimonialCard {...testimonial} />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Gallery Preview Section (using GallerySection component) */}
      <GallerySection
        images={galleryImages.slice(0, 4)} // Show a subset for home page
        title="Sekilas Toko Kami"
        description="Lihat suasana toko kami dan produk-produk pilihan yang kami sediakan."
      />

      {/* Final CTA Section */}
      <motion.section
        className="py-16 bg-primary text-white text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4">Siap Berbelanja?</h2>
          <p className="text-xl mb-8">Kunjungi Toko Klontong Ajat sekarang dan penuhi semua kebutuhan Anda!</p>
          <Button variant="secondary" onClick={() => window.location.href = '/contact'}>
            Hubungi Kami
          </Button>
        </div>
      </motion.section>
    </div>
  );
}

export default Home;