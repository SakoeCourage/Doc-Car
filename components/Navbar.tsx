import React, { useState, useEffect } from 'react';
import { HeartPulse, Menu, X, User, LogOut, LayoutDashboard } from 'lucide-react';

type ViewState = 'home' | 'login' | 'signup' | 'booking' | 'portal' | 'doctors';

interface NavbarProps {
  onNavigate: (view: ViewState) => void;
  isAuthenticated: boolean;
  onLogout: () => void;
  currentView?: ViewState;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, isAuthenticated, onLogout, currentView }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const forceSolid = currentView === 'portal' || currentView === 'booking' || currentView === 'doctors';
  const showSolid = isScrolled || forceSolid;

  const handleNavClick = (item: string) => {
    setMobileMenuOpen(false);
    const lowerItem = item.toLowerCase();
    
    if (lowerItem === 'doctors') {
      onNavigate('doctors');
      return;
    }

    onNavigate('home');
    setTimeout(() => {
      const sectionId = lowerItem === 'about' ? 'about' : lowerItem;
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        showSolid ? 'bg-white shadow-lg py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <button onClick={() => onNavigate('home')} className="flex items-center gap-2 hover:opacity-80 transition">
          <HeartPulse className={`w-8 h-8 ${showSolid ? 'text-teal-600' : 'text-white'}`} />
          <span className={`text-2xl font-bold ${showSolid ? 'text-teal-800' : 'text-white'}`}>DocCare</span>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {['Home', 'About', 'Services', 'Doctors', 'Contact'].map((item) => (
            <button 
              key={item} 
              onClick={() => handleNavClick(item)}
              className={`text-sm font-medium hover:opacity-80 transition ${
                showSolid ? 'text-gray-600' : 'text-white/90'
              }`}
            >
              {item}
            </button>
          ))}
          
          {isAuthenticated ? (
            <div className="relative">
              <button 
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className={`flex items-center gap-2 pl-2 pr-4 py-1.5 rounded-full transition border ${
                  showSolid 
                    ? 'border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100' 
                    : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold text-xs">
                  AJ
                </div>
                <span className="text-sm font-semibold">Alex</span>
              </button>

              {userMenuOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-in slide-in-from-top-2 duration-200">
                  <button 
                    onClick={() => {
                      onNavigate('portal');
                      setUserMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                  >
                    <LayoutDashboard className="w-4 h-4" /> Patient Portal
                  </button>
                  <div className="h-px bg-gray-100 my-1"></div>
                  <button 
                    onClick={() => {
                      onLogout();
                      setUserMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button 
              onClick={() => onNavigate('login')}
              className={`px-5 py-2.5 rounded-full font-semibold text-sm transition ${
               showSolid 
                ? 'bg-teal-600 text-white hover:bg-teal-700' 
                : 'bg-white text-teal-800 hover:bg-gray-100'
            }`}>
              Sign In
            </button>
          )}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen 
            ? <X className={`w-6 h-6 ${showSolid ? 'text-gray-800' : 'text-white'}`} /> 
            : <Menu className={`w-6 h-6 ${showSolid ? 'text-gray-800' : 'text-white'}`} />
          }
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 p-6 flex flex-col gap-4 animate-in slide-in-from-top-5 duration-200">
           {['Home', 'About', 'Services', 'Doctors', 'Contact'].map((item) => (
            <button 
              key={item} 
              onClick={() => handleNavClick(item)}
              className="text-left text-gray-600 font-medium py-2 border-b border-gray-50 hover:text-teal-600"
            >
              {item}
            </button>
          ))}
          {isAuthenticated ? (
            <>
              <button 
                onClick={() => {
                  onNavigate('portal');
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-teal-50 text-teal-700 py-3 rounded-xl font-bold mt-2 flex items-center justify-center gap-2"
              >
                <LayoutDashboard className="w-4 h-4" /> Patient Portal
              </button>
              <button 
                onClick={() => {
                  onLogout();
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-red-50 text-red-600 py-3 rounded-xl font-bold mt-1 flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </>
          ) : (
            <button 
              onClick={() => {
                onNavigate('login');
                setMobileMenuOpen(false);
              }}
              className="w-full bg-teal-600 text-white py-3 rounded-xl font-bold mt-2"
            >
              Sign In
            </button>
          )}
        </div>
      )}
    </nav>
  );
};