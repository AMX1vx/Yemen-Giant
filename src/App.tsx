import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Breadcrumbs from './components/Breadcrumbs';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Services from './pages/Services';
import Products from './pages/Products';
import Projects from './pages/Projects';
import ContactUs from './pages/ContactUs';
import { useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Preloader from './components/Preloader';

// Scroll to top utility for smooth, premium route transitions
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Disable scroll on body while preloader is active to protect client UX positioning
  useEffect(() => {
    if (isLoading) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [isLoading]);

  return (
    <LanguageProvider>
      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader key="site-preloader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <BrowserRouter>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-transparent text-slate-800 dark:text-gray-150 selection:bg-brand-gold/30 selection:text-brand-blue transition-colors duration-300">
          {/* Executive Global Top Navbar */}
          <Navbar />
          
          {/* Subpage Breadcrumb Navigation */}
          <Breadcrumbs />
          
          {/* Main Website Content Vault */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/services" element={<Services />} />
              <Route path="/products" element={<Products />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/contact" element={<ContactUs />} />
            </Routes>
          </main>
          
          {/* Corporate Footer with registered credentials */}
          <Footer />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}
