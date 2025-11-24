import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhyChooseUs } from './components/WhyChooseUs';
import { About } from './components/About';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AIChat } from './components/AIChat';
import { Login } from './components/Login';
import { Signup } from './components/Signup';
import { AppointmentBooking } from './components/AppointmentBooking';
import { UserPortal } from './components/UserPortal';
import { DoctorListing } from './components/DoctorListing';

type ViewState = 'home' | 'login' | 'signup' | 'booking' | 'portal' | 'doctors';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleNavigate = (view: ViewState) => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setCurrentView(view);
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    handleNavigate('portal'); // Redirect to portal on login
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    handleNavigate('home');
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Views that share the standard Navbar/Footer layout structure */}
      {(currentView === 'home' || currentView === 'booking' || currentView === 'doctors') && (
        <>
          <Navbar 
            onNavigate={handleNavigate} 
            isAuthenticated={isAuthenticated}
            onLogout={handleLogout}
            currentView={currentView}
          />
          <main className="flex-grow">
            {currentView === 'home' && (
              <>
                <Hero onBookNow={() => handleNavigate('booking')} />
                <WhyChooseUs />
                <Services />
                <About 
                  onBookNow={() => handleNavigate('booking')} 
                  onViewAll={() => handleNavigate('doctors')}
                />
                <Testimonials />
                <Contact />
              </>
            )}
            {currentView === 'booking' && (
              <AppointmentBooking onNavigate={handleNavigate} />
            )}
            {currentView === 'doctors' && (
              <DoctorListing onNavigate={handleNavigate} />
            )}
          </main>
          {currentView === 'home' && <Footer />}
          {currentView === 'home' && <AIChat />}
        </>
      )}

      {/* Full screen auth views */}
      {currentView === 'login' && (
        <Login 
          onNavigate={handleNavigate} 
          onLoginSuccess={handleLoginSuccess} 
        />
      )}

      {currentView === 'signup' && (
        <Signup 
          onNavigate={handleNavigate} 
          onSignupSuccess={() => handleNavigate('login')} 
        />
      )}

      {/* Portal View (Has its own sidebar navigation) */}
      {currentView === 'portal' && (
        isAuthenticated ? (
          <UserPortal onLogout={handleLogout} />
        ) : (
          // Fallback if trying to access portal without auth
          <Login 
            onNavigate={handleNavigate} 
            onLoginSuccess={handleLoginSuccess} 
          />
        )
      )}
    </div>
  );
};

export default App;