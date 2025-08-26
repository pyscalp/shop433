import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Button from './Button'; // Assuming Button component exists

/**
 * @typedef {object} NavbarProps
 * No props for Navbar component.
 */
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-primary">
          Toko Ajat
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                isActive ? 'nav-link-active' : 'nav-link-inactive'
              }
            >
              {link.name}
            </NavLink>
          ))}
          <Button variant="primary" onClick={() => console.log('CTA Clicked!')}>
            Belanja Sekarang
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-dark focus:outline-none">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden bg-white py-4 shadow-lg">
          <div className="flex flex-col items-center space-y-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)} // Close menu on link click
                className={({ isActive }) =>
                  isActive ? 'nav-link-active text-lg' : 'nav-link-inactive text-lg'
                }
              >
                {link.name}
              </NavLink>
            ))}
            <Button variant="primary" onClick={() => { console.log('CTA Clicked!'); setIsOpen(false); }}>
              Belanja Sekarang
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;