import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'Services', id: 'services' },
    { label: 'About Us', id: 'about' },
    { label: 'Pricing', id: 'pricing' },
    { label: 'Contact Us', id: 'contact' }
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      isScrolled ? 'bg-black/90 backdrop-blur-md' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Company Name - Logo */}
          <div className="flex-shrink-0">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <img
                src="https://j7ptrdd2q7.ufs.sh/f/O28pM5hUrXW3UTHPsit7RpIGXnzZcQyV12oLMT6red0DAFEj"
                alt="CC Details Logo"
                className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full object-cover border-2 border-white/20"
              />
              <h1 className="text-white text-base sm:text-lg md:text-xl font-bold tracking-tight whitespace-nowrap">
                CC Details
              </h1>
            </div>
          </div>

          {/* Desktop Navigation - Center */}
          <div className="hidden md:flex items-center justify-center space-x-8 flex-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Phone Number and CTA Button - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="tel:+447494258035"
              className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium"
            >
              (123)-456-7890
            </a>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-white hover:bg-gray-800 text-black hover:text-white px-6 py-3 text-sm font-medium transition-all duration-300"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-gray-300 transition-colors duration-300 p-2"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-white/10 animate-in fade-in duration-200">
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block w-full text-left px-4 py-3 text-gray-300 hover:text-white hover:bg-white/10 rounded transition-all duration-300 font-medium"
                >
                  {link.label}
                </button>
              ))}
              <div className="border-t border-white/10 pt-3 mt-3 space-y-3">
                <a
                  href="tel:+447494258035"
                  className="block w-full px-4 py-3 text-gray-300 hover:text-white hover:bg-white/10 rounded transition-all duration-300 font-medium"
                >
                  Call: (123)-456-7890
                </a>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="w-full px-4 py-3 bg-white text-black hover:bg-gray-800 hover:text-white rounded font-medium transition-all duration-300"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;