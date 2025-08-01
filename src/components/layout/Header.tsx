import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  
  const headerBackground = useTransform(
    scrollY,
    [0, 100],
    ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.8)']
  );
  
  const logoScale = useTransform(
    scrollY,
    [0, 100],
    [1, 0.8]
  );

  useEffect(() => {
    const updateScrollStatus = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', updateScrollStatus);
    return () => window.removeEventListener('scroll', updateScrollStatus);
  }, []);

  const menuItems = [
    { id: 1, label: 'Accueil', target: '#hero' },
    { id: 2, label: 'Nos Services', target: '#services' },
    { id: 3, label: 'Réalisations', target: '#projects' },
    { id: 4, label: 'À propos', target: '#about' },
    { id: 5, label: 'Témoignages', target: '#testimonials' },
    { id: 6, label: 'Contact', target: '#contact' }
  ];

  const menuVariants = {
    closed: {
      opacity: 0,
      x: -100,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1
      }
    },
    open: {
      opacity: 1,
      x: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    closed: { opacity: 0, x: -50 },
    open: { opacity: 1, x: 0 }
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 w-full ${isScrolled ? 'py-2' : 'py-5'}`}
      style={{ background: headerBackground }}
      initial={{ opacity: 0, y: -100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        <motion.div
          className="flex items-center"
          style={{ scale: logoScale }}
        >
          <span className="text-2xl md:text-3xl font-bold text-white">
            <span className="text-blue-400">HP</span> Aquarium
          </span>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {menuItems.map((item) => (
            <motion.a
              key={item.id}
              href={item.target}
              className="text-white text-lg font-medium hover:text-blue-400 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.label}
            </motion.a>
          ))}
          <motion.button
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-full font-medium transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Devis Gratuit
          </motion.button>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.nav
        className={`md:hidden absolute top-full left-0 right-0 bg-black bg-opacity-95 overflow-hidden`}
        initial="closed"
        animate={isOpen ? "open" : "closed"}
        variants={{
          open: { height: 'auto', opacity: 1 },
          closed: { height: 0, opacity: 0 }
        }}
      >
        <motion.div className="container mx-auto px-4 py-4" variants={menuVariants}>
          {menuItems.map((item) => (
            <motion.a
              key={item.id}
              href={item.target}
              className="block py-3 text-white text-lg font-medium hover:text-blue-400 border-b border-gray-800"
              variants={itemVariants}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </motion.a>
          ))}
          <motion.button
            className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full font-medium w-full"
            variants={itemVariants}
          >
            Devis Gratuit
          </motion.button>
        </motion.div>
      </motion.nav>
    </motion.header>
  );
};

export default Header;
