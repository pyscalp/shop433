import React from 'react';
import { motion } from 'framer-motion';
import { Users, Building, Heart, Globe } from 'lucide-react'; // Using valid icons

/**
 * @typedef {object} AboutProps
 * No props for About component.
 */
function About() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const values = [
    {
      icon: <Users size={48} className="text-primary" />,
      title: 'Pelayanan Prima',
      description: 'Kami mengutamakan kepuasan pelanggan dengan pelayanan yang ramah dan responsif.',
    },
    {
      icon: <Building size={48} className="text-primary" />,
      title: 'Kualitas Terjamin',
      description: 'Setiap produk yang kami jual telah melewati seleksi ketat untuk menjamin kualitas terbaik.',
    },
    {
      icon: <Heart size={48} className="text-primary" />,
      title: 'Komunitas Lokal',
      description: 'Mendukung produk lokal dan memberdayakan komunitas sekitar adalah bagian dari misi kami.',
    },
    {
      icon: <Globe size={48} className="text-primary" />,
      title: 'Inovasi Berkelanjutan',
      description: 'Kami terus berinovasi untuk menyediakan pengalaman belanja yang lebih baik dan efisien.',
    },
  ];

  return (
    <div className="about-page">
      {/* Hero Section for About */}
      <section className="bg-gradient-to-br from-primary to-dark text-white py-20 text-center">
        <div className="container mx-auto px-4">
          <motion.h1
            className="text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Tentang Toko Klontong Ajat
          </motion.h1>
          <motion.p
            className="text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Sejak berdiri, kami berkomitmen menjadi mitra terpercaya dalam memenuhi kebutuhan sehari-hari Anda.
          </motion.p>
        </div>
      </section>

      {/* Company Story */}
      <motion.section
        className="py-16 bg-light"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-dark mb-6">Kisah Kami</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Toko Klontong Ajat didirikan pada tahun 2005 dengan visi sederhana: menyediakan akses mudah ke produk-produk berkualitas tinggi untuk masyarakat lokal. Berawal dari sebuah toko kecil di sudut jalan, kami tumbuh berkat kepercayaan pelanggan dan dedikasi kami terhadap pelayanan prima.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Kami percaya bahwa setiap rumah tangga berhak mendapatkan yang terbaik, mulai dari bahan makanan segar hingga kebutuhan rumah tangga esensial. Dengan semangat kekeluargaan, kami terus berupaya menjadi bagian tak terpisahkan dari kehidupan sehari-hari Anda.
            </p>
          </div>
          <div>
            <img
              src="/images/about-placeholder.svg"
              alt="Our Story"
              loading="lazy"
              className="rounded-lg shadow-lg w-full h-auto object-cover"
            />
          </div>
        </div>
      </motion.section>

      {/* Our Values */}
      <motion.section
        className="py-16 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-dark mb-4">Nilai-Nilai Kami</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            Prinsip-prinsip yang membimbing setiap langkah dan keputusan kami.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center p-6 bg-light rounded-lg shadow-md"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className="mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-dark mb-2">{value.title}</h3>
                <p className="text-gray-600 text-center">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Mission Section */}
      <motion.section
        className="py-16 bg-primary text-white text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-4xl font-bold mb-4">Misi Kami</h2>
          <p className="text-xl leading-relaxed">
            Menjadi toko kelontong terdepan yang menyediakan produk berkualitas, pelayanan terbaik, dan berkontribusi positif bagi kesejahteraan komunitas lokal. Kami bertekad untuk terus berinovasi dan beradaptasi demi memenuhi kebutuhan pelanggan yang terus berkembang.
          </p>
        </div>
      </motion.section>
    </div>
  );
}

export default About;