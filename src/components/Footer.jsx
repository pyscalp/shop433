import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

/**
 * @typedef {object} FooterProps
 * No props for Footer component.
 */
function Footer() {
  return (
    <footer className="bg-dark text-light py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="text-3xl font-bold text-primary mb-4 block">
            Toko Ajat
          </Link>
          <p className="text-sm">
            Menyediakan kebutuhan sehari-hari Anda dengan kualitas terbaik dan harga terjangkau.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-primary transition-colors duration-200">Home</Link></li>
            <li><Link to="/about" className="hover:text-primary transition-colors duration-200">About Us</Link></li>
            <li><Link to="/services" className="hover:text-primary transition-colors duration-200">Services</Link></li>
            <li><Link to="/gallery" className="hover:text-primary transition-colors duration-200">Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors duration-200">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-2">
            <li className="flex items-center space-x-2">
              <MapPin size={18} className="text-primary" />
              <span>Jl. Raya Klontong No. 123, Jakarta</span>
            </li>
            <li className="flex items-center space-x-2">
              <Phone size={18} className="text-primary" />
              <span>(021) 123-4567</span>
            </li>
            <li className="flex items-center space-x-2">
              <Mail size={18} className="text-primary" />
              <span>info@tokoajat.com</span>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-primary transition-colors duration-200">
              <Facebook size={24} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-primary transition-colors duration-200">
              <Instagram size={24} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="hover:text-primary transition-colors duration-200">
              <Twitter size={24} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm">
        &copy; {new Date().getFullYear()} Toko Klontong Ajat. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;