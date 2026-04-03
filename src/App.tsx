import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Story from './components/Story';
import Gallery from './components/Gallery';
import Details from './components/Details';
import Guestbook from './components/Guestbook';
import AdminLogin from './components/AdminLogin';
import Dashboard from './components/Dashboard';
import { motion, useScroll, useSpring } from 'motion/react';
import { SiteData, defaultSiteData } from './types';

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [viewMode, setViewMode] = useState<'site' | 'dashboard'>('site');
  const [siteData, setSiteData] = useState<SiteData>(defaultSiteData);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const savedData = localStorage.getItem('wedding_site_data');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        // Basic migration/validation
        const mergedData = { ...defaultSiteData };
        
        if (parsed.couple) mergedData.couple = { ...mergedData.couple, ...parsed.couple };
        if (parsed.story) mergedData.story = { ...mergedData.story, ...parsed.story };
        
        // Handle gallery migration from array to object
        if (Array.isArray(parsed.gallery)) {
          mergedData.gallery = { images: parsed.gallery };
        } else if (parsed.gallery && Array.isArray(parsed.gallery.images)) {
          mergedData.gallery = parsed.gallery;
        }

        // Handle details migration from nested to flat
        if (parsed.details) {
          if (parsed.details.when || parsed.details.where || parsed.details.dressCode) {
            // Old nested structure - keep defaults or try to map
            mergedData.details = { ...defaultSiteData.details };
          } else {
            mergedData.details = { ...mergedData.details, ...parsed.details };
          }
        }

        setSiteData(mergedData);
      } catch (e) {
        console.error('Failed to parse saved data', e);
        setSiteData(defaultSiteData);
      }
    }
    const adminStatus = localStorage.getItem('wedding_admin_status');
    if (adminStatus === 'true') {
      setIsAdmin(true);
      setViewMode('dashboard');
    }
  }, []);

  const handleSave = (section: keyof SiteData, newData: any) => {
    const updatedData = { ...siteData, [section]: newData };
    setSiteData(updatedData);
    localStorage.setItem('wedding_site_data', JSON.stringify(updatedData));
  };

  const handleLogin = (success: boolean) => {
    setIsAdmin(success);
    if (success) {
      localStorage.setItem('wedding_admin_status', 'true');
      setViewMode('dashboard');
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    setViewMode('site');
    localStorage.removeItem('wedding_admin_status');
  };

  if (isAdmin && viewMode === 'dashboard') {
    return (
      <Dashboard 
        data={siteData} 
        onSave={handleSave} 
        onLogout={handleLogout} 
        onViewSite={() => setViewMode('site')} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#fdf8f5] selection:bg-[#d4a373]/30 selection:text-[#5c4033]">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#d4a373] origin-left z-[100]"
        style={{ scaleX }}
      />
      
      {isAdmin && (
        <div className="fixed top-4 right-4 z-[90] flex gap-2">
          <button
            onClick={() => setViewMode('dashboard')}
            className="bg-[#d4a373] text-white px-4 py-2 rounded-full shadow-lg hover:bg-[#c39262] transition-all text-sm font-medium"
          >
            Go to Dashboard
          </button>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-full shadow-lg hover:bg-red-600 transition-all text-sm font-medium"
          >
            Logout
          </button>
        </div>
      )}

      <main>
        <Hero data={siteData.couple} />
        <Story data={siteData.story} />
        <Gallery data={siteData.gallery} />
        <Details data={siteData.details} />
        <Guestbook />
      </main>

      <footer className="py-20 text-center bg-white border-t border-[#f3f4f6]">
        <p className="font-serif text-3xl text-[#5c4033] mb-2">{siteData.couple.groom} & {siteData.couple.bride}</p>
        <p className="text-[#8b5e3c] text-sm tracking-[0.4em] uppercase mb-6">{siteData.couple.date}</p>
        <div className="flex justify-center gap-4 text-[#d4a373]">
          <span className="w-12 h-px bg-[#d4a373] self-center" />
          <p className="text-sm italic">With love and happiness</p>
          <span className="w-12 h-px bg-[#d4a373] self-center" />
        </div>
      </footer>

      <AdminLogin onLogin={handleLogin} />
    </div>
  );
}
