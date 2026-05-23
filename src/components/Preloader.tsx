import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Compass } from 'lucide-react';

interface PreloaderProps {
  onComplete: () => void;
}

const PRELOAD_IMAGES = [
  // Home page specimens
  "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1626847037657-fd3622613ce3?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80&w=800",
  // Gallery specimens
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200"
];

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('Initializing geological database...');

  useEffect(() => {
    let loadedCount = 0;
    const totalAssets = PRELOAD_IMAGES.length + 1; // +1 for the window load event

    // Check window onload
    let windowLoaded = false;
    if (document.readyState === 'complete') {
      windowLoaded = true;
      loadedCount++;
      updateProgress();
    } else {
      const handleWindowLoad = () => {
        windowLoaded = true;
        loadedCount++;
        updateProgress();
        window.removeEventListener('load', handleWindowLoad);
      };
      window.addEventListener('load', handleWindowLoad);
    }

    // Load text variations
    const statusTexts = [
      'Authenticating sovereign geological origins...',
      'Mapping volcanic crystal veins...',
      'Conducting digital spectroscopic audits...',
      'Measuring travertine densities...',
      'Polishing alabaster textures...',
      'Loading pristine high-res gemstone minerals...',
      'Securing enterprise B2B clearance...'
    ];

    const interval = setInterval(() => {
      const randomText = statusTexts[Math.floor(Math.random() * statusTexts.length)];
      setLoadingText(randomText);
    }, 800);

    function updateProgress() {
      const percentage = Math.floor((loadedCount / totalAssets) * 100);
      setProgress(percentage);
      
      if (loadedCount >= totalAssets) {
        clearInterval(interval);
        setLoadingText('Sovereign clearing established. Loading content...');
        // Slightly delay callback for perfect visual completion
        setTimeout(() => {
          onComplete();
        }, 650);
      }
    }

    // Preload each image programmatically
    PRELOAD_IMAGES.forEach((url) => {
      const img = new Image();
      img.src = url;
      img.onload = () => {
        loadedCount++;
        updateProgress();
      };
      img.onerror = () => {
        // Increment anyway so load completes in case of network issue
        loadedCount++;
        updateProgress();
      };
    });

    // Safeguard timeout to ensure preloader never gets stuck infinitely (max 6 seconds)
    const safetyTimeout = setTimeout(() => {
      setProgress(100);
      onComplete();
    }, 6000);

    return () => {
      clearInterval(interval);
      clearTimeout(safetyTimeout);
    };
  }, [onComplete]);

  return (
    <motion.div
      id="site-global-preloader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
      className="fixed inset-0 bg-[#030611] text-white z-[99999] flex flex-col items-center justify-center p-6 select-none"
    >
      {/* Background ambient gold aura */}
      <div className="absolute top-1/2 left-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] -translate-x-1/2 -translate-y-1/2 bg-brand-gold/5 rounded-full blur-[100px] md:blur-[180px] pointer-events-none" />

      {/* Main Luxury Frame */}
      <div className="relative w-full max-w-md flex flex-col items-center space-y-8 text-center px-4">
        
        {/* Elite Monogram Indicator */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative w-20 h-20 rounded-full border border-brand-gold/30 flex items-center justify-center bg-slate-950/60 shadow-[0_0_20px_rgba(212,175,55,0.05)]"
        >
          <Compass className="w-10 h-10 text-brand-gold absolute animate-spin-slow opacity-40" />
          <span className="font-serif text-2xl font-bold text-brand-gold tracking-widest relative z-10">Y</span>
        </motion.div>

        {/* Corporate Title Layout */}
        <div className="space-y-2">
          <motion.h1
            initial={{ letterSpacing: "0.2em", opacity: 0 }}
            animate={{ letterSpacing: "0.41em", opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="text-[10px] md:text-xs font-mono tracking-widest uppercase font-bold text-brand-gold/90 pl-[0.41em]"
          >
            YEMEN GIANT STONE
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 0.5, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-[9px] font-mono tracking-wide uppercase text-slate-300"
          >
            Mines & High-End Structural Minerals Ltd.
          </motion.p>
        </div>

        {/* Progress System */}
        <div className="w-full space-y-3 pt-6">
          <div className="flex items-center justify-between text-[10px] font-mono font-bold">
            <span className="text-slate-400 capitalize duration-300 transition-all truncate max-w-[280px]">
              {loadingText}
            </span>
            <span className="text-brand-gold">{progress}%</span>
          </div>

          {/* Master slider background bar */}
          <div className="w-full h-[3px] bg-white/[0.05] rounded-full overflow-hidden relative">
            <motion.div
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-amber-500 to-brand-gold shadow-[0_0_8px_rgba(212,175,55,0.4)]"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "easeOut", duration: 0.3 }}
            />
          </div>
        </div>

        {/* Micro-text Secure parameters */}
        <div className="pt-8 flex items-center justify-center gap-2 text-[8px] font-mono text-slate-500 uppercase tracking-widest">
          <Sparkles className="w-2.5 h-2.5 text-brand-gold" />
          <span>Sovereign Quarry Clearing Protocol Online</span>
        </div>
      </div>
    </motion.div>
  );
}
