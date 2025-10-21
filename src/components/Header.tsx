'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';

type SectionName = 'home' | 'about' | 'certificates' | 'projects';

const navItems = [
  { name: 'Home', href: 'home' },
  { name: 'About', href: 'about' },
  { name: 'Certificates', href: 'certificates' },
  { name: 'Projects', href: 'projects' }
] as const;

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = document.querySelectorAll('section[id]');
      let current = '';

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const sectionTop = rect.top + window.scrollY;
        const sectionHeight = rect.height;
        if (window.scrollY >= sectionTop - sectionHeight / 3) {
          current = section.getAttribute('id') || '';
        }
      });

      if (current) {
        setActiveSection(current as SectionName);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 py-3 ${
        scrolled ? 'mt-2 mx-4 rounded-2xl' : 'rounded-none'
      }`}
    >
      <div className={`absolute inset-0 ${
        scrolled ? 'bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl shadow-lg' : 'bg-transparent'
      }`} />
      
      <nav className="relative container mx-auto">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="#home">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative px-4 py-2"
            >
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Portfolio
              </span>
            </motion.div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-2">
            {[
              { name: 'Home', href: 'home' },
              { name: 'About', href: 'about' },
              { name: 'Certificates', href: 'certificates' },
              { name: 'Projects', href: 'projects' }
            ].map((item) => (
              <motion.div
                key={item.name}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href={`#${item.href}`}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    activeSection === item.href
                      ? 'bg-white text-dark'
                      : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}


          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 mt-2 md:hidden"
            >
              <div className="mx-2 p-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 shadow-lg">
                <div className="flex flex-col gap-1">
                  {[
                    { name: 'Home', href: 'home' },
                    { name: 'About', href: 'about' },
                    { name: 'Certificates', href: 'certificates' },
                    { name: 'Projects', href: 'projects' }
                  ].map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        href={`#${item.href}`}
                        onClick={() => setIsOpen(false)}
                        className={`block px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          activeSection === item.href
                            ? 'bg-white text-dark'
                            : 'text-white/90 hover:bg-white/10'
                        }`}
                      >
                        {item.name}
                      </Link>
                    </motion.div>
                  ))}
                  

                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Header;