import React, { useState, useEffect } from 'react';
import { HeartPulse, Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (view: 'home' | 'login' | 'signup' | 'booking') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    onNavigate('home');
    setMobileMenuOpen(false);
    // Short timeout to allow state change before scrolling
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <button onClick={() => onNavigate('home')} className="flex items-center gap-2 hover:opacity-80 transition">
          <HeartPulse className={`w-8 h-8 ${isScrolled ? 'text-teal-600' : 'text-white'}`} />
          <span className={`text-2xl font-bold ${isScrolled ? 'text-teal-800' : 'text-white'}`}>DocCare</span>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {['Home', 'About', 'Services', 'Doctors', 'Contact'].map((item) => (
            <button 
              key={item} 
              onClick={() => handleNavClick(item.toLowerCase() === 'about' ? 'about' : item.toLowerCase())}
              className={`text-sm font-medium hover:opacity-80 transition ${
                isScrolled ? 'text-gray-600' : 'text-white/90'
              }`}
            >
              {item}
            </button>
          ))}
          <button 
            onClick={() => onNavigate('login')}
            className={`px-5 py-2.5 rounded-full font-semibold text-sm transition ${
             isScrolled 
              ? 'bg-teal-600 text-white hover:bg-teal-700' 
              : 'bg-white text-teal-800 hover:bg-gray-100'
          }`}>
            Sign In
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen 
            ? <X className={`w-6 h-6 ${isScrolled ? 'text-gray-800' : 'text-white'}`} /> 
            : <Menu className={`w-6 h-6 ${isScrolled ? 'text-gray-800' : 'text-white'}`} />
          }
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 p-6 flex flex-col gap-4 animate-in slide-in-from-top-5 duration-200">
           {['Home', 'About', 'Services', 'Doctors', 'Contact'].map((item) => (
            <button 
              key={item} 
              onClick={() => handleNavClick(item.toLowerCase() === 'about' ? 'about' : item.toLowerCase())}
              className="text-left text-gray-600 font-medium py-2 border-b border-gray-50 hover:text-teal-600"
            >
              {item}
            </button>
          ))}
          <button 
            onClick={() => {
              onNavigate('login');
              setMobileMenuOpen(false);
            }}
            className="w-full bg-teal-600 text-white py-3 rounded-xl font-bold mt-2"
          >
            Sign In
          </button>
        </div>
      )}
    </nav>
  );
};
