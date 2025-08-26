import React from 'react';
import { motion } from 'framer-motion';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';
import { Package, ShoppingCart, Truck, Home, Clock, Users } from 'lucide-react'; // More icons for services

/**
 * @typedef {object} ServicesProps
 * No props for Services component.
 */
function Services() {
  const servicesList = [
    {
      title: 'Produk Segar Harian',
      description: 'Kami menyediakan berbagai macam buah, sayur, daging, dan produk susu segar yang dipasok setiap hari untuk menjamin kualitas terbaik.',
      iconName: 'Package',
    },
    {
      title: 'Kebutuhan Rumah Tangga',
      description: 'Temukan semua kebutuhan rumah tangga Anda, mulai dari produk pembersih, perlengkapan dapur, hingga peralatan mandi.',
      iconName: 'Home',
    },
    {
      title: 'Aneka Makanan & Minuman',
      description: 'Pilihan lengkap makanan ringan, minuman, bumbu dapur, dan bahan pokok untuk melengkapi persediaan Anda.',
      iconName: 'ShoppingCart',
    },
    {
      title: 'Layanan Pengiriman',
      description: 'Nikmati kemudahan berbelanja dari rumah dengan layanan pengiriman cepat dan terpercaya langsung ke pintu Anda.',
      iconName: 'Truck',
    },
    {
      title: 'Jam Operasional Fleksibel',
      description: 'Kami buka lebih lama untuk melayani Anda, memastikan Anda selalu bisa berbelanja kapan pun Anda butuhkan.',
      iconName: 'Clock',
    },
    {
      title: 'Program Loyalitas Pelanggan',
      description: 'Dapatkan poin dan diskon eksklusif dengan menjadi anggota program loyalitas kami. Belanja lebih hemat!',
      iconName: 'Users',
    },
  ];

  const pricingPlans = [
    {
      name: 'Paket Hemat',
      price: 'Rp 50.000',
      features: [
        '5 Item Pilihan',
        'Gratis Ongkir (Radius 3km)',
        'Diskon 5% Produk Tertentu',
      ],
      buttonText: 'Pesan Sekarang',
    },
    {
      name: 'Paket Keluarga',
      price: 'Rp 150.000',
      features: [
        '15 Item Pilihan',
        'Gratis Ongkir (Radius 5km)',
        'Diskon 10% Produk Tertentu',
        'Prioritas Pengiriman',
      ],
      buttonText: 'Pesan Sekarang',
      highlight: true,
    },
    {
      name: 'Paket Premium',
      price: 'Rp 300.000',
      features: [
        '30 Item Pilihan',
        'Gratis Ongkir Seluruh Area',
        'Diskon 15% Semua Produk',
        'Layanan Personal Shopper',
      ],
      buttonText: 'Pesan Sekarang',
    },
  ];

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="services-page">
      {/* Hero Section for Services */}
      <section className="bg-gradient-to-br from-accent to-primary text-white py-20 text-center">
        <div className="container mx-auto px-4">
          <motion.h1
            className="text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Layanan Unggulan Kami
          </motion.h1>
          <motion.p
            className="text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Kami hadir untuk memenuhi setiap kebutuhan Anda dengan berbagai layanan yang memudahkan.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <motion.section
        className="py-16 bg-light"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-dark mb-4">Apa Saja yang Kami Tawarkan?</h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Dari produk segar hingga kemudahan pengiriman, kami siap melayani Anda.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesList.map((service, index) => (
              <motion.div key={index} variants={sectionVariants}>
                <ServiceCard {...service} />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Pricing Section */}
      <motion.section
        className="py-16 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-dark mb-4">Pilihan Paket Belanja</h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Pilih paket yang paling sesuai dengan kebutuhan dan gaya hidup Anda.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                className={`p-8 rounded-lg shadow-lg text-center ${plan.highlight ? 'bg-primary text-white scale-105' : 'bg-light text-dark'}`}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <h3 className={`text-2xl font-bold mb-4 ${plan.highlight ? 'text-white' : 'text-primary'}`}>{plan.name}</h3>
                <p className={`text-4xl font-extrabold mb-6 ${plan.highlight ? 'text-white' : 'text-dark'}`}>{plan.price}</p>
                <ul className="space-y-3 mb-8 text-lg">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className={plan.highlight ? 'text-white' : 'text-gray-700'}>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant={plan.highlight ? 'secondary' : 'primary'} className={plan.highlight ? 'text-primary' : ''}>
                  {plan.buttonText}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        className="py-16 bg-secondary text-dark"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Mengapa Memilih Kami?</h2>
          <p className="text-lg text-gray-700 mb-12 max-w-2xl mx-auto">
            Kami berkomitmen untuk memberikan pengalaman belanja yang tak tertandingi.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Produk Berkualitas', description: 'Hanya yang terbaik untuk Anda.', icon: <Package size={40} className="text-primary" /> },
              { title: 'Harga Kompetitif', description: 'Nilai terbaik untuk setiap rupiah Anda.', icon: <ShoppingCart size={40} className="text-primary" /> },
              { title: 'Pelayanan Cepat', description: 'Belanja mudah, pengiriman kilat.', icon: <Truck size={40} className="text-primary" /> },
              { title: 'Dukungan Pelanggan', description: 'Siap membantu kapan saja Anda butuh.', icon: <Users size={40} className="text-primary" /> },
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-dark mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
}

export default Services;