import React from 'react';
import { motion } from 'framer-motion';
import ContactForm from '../components/ContactForm';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

/**
 * @typedef {object} ContactProps
 * No props for Contact component.
 */
function Contact() {
  const handleFormSubmit = (data) => {
    console.log('Form submitted:', data);
    alert('Terima kasih! Pesan Anda telah terkirim.');
    // In a real application, you would send this data to a backend API
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="contact-page">
      {/* Hero Section for Contact */}
      <section className="bg-gradient-to-br from-dark to-primary text-white py-20 text-center">
        <div className="container mx-auto px-4">
          <motion.h1
            className="text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Hubungi Kami
          </motion.h1>
          <motion.p
            className="text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Kami siap membantu Anda. Jangan ragu untuk menghubungi kami melalui formulir atau informasi kontak di bawah ini.
          </motion.p>
        </div>
      </section>

      {/* Contact Details & Form */}
      <motion.section
        className="py-16 bg-light"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-3xl font-bold text-dark mb-6">Informasi Kontak</h2>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin size={28} className="text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-dark">Alamat Kami</h3>
                  <p className="text-gray-700">Jl. Raya Klontong No. 123, RT.001/RW.002, Kel. Maju Jaya, Kec. Sentosa, Jakarta 12345</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Phone size={28} className="text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-dark">Telepon</h3>
                  <p className="text-gray-700">(021) 123-4567</p>
                  <p className="text-gray-700">Senin - Jumat, 09:00 - 17:00 WIB</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Mail size={28} className="text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-dark">Email</h3>
                  <p className="text-gray-700">info@tokoajat.com</p>
                  <p className="text-gray-700">Support@tokoajat.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Clock size={28} className="text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-dark">Jam Operasional</h3>
                  <p className="text-gray-700">Senin - Sabtu: 08:00 - 20:00 WIB</p>
                  <p className="text-gray-700">Minggu: 10:00 - 18:00 WIB</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <ContactForm onSubmit={handleFormSubmit} />
        </div>
      </motion.section>

      {/* Map Section */}
      <motion.section
        className="py-16 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-dark mb-8">Lokasi Kami</h2>
          <div className="aspect-w-16 aspect-h-9 w-full rounded-lg overflow-hidden shadow-lg">
            {/* Placeholder for Google Maps iframe */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.576891080037!2d106.82718901476892!3d-6.17511009552994!2m3!1f0!2m2!1f0!2m1!1sMonas%2C%20Jakarta!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Toko Klontong Ajat"
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

export default Contact;