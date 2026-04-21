'use client';

import React from 'react';
import { motion } from 'framer-motion';
import MagneticButton from './MagneticButton';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center pt-24 md:pt-20 overflow-hidden bg-background">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -left-20 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-neon-green/10 rounded-full blur-[80px] md:blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-neon-blue/10 rounded-full blur-[80px] md:blur-[120px] animate-pulse" />
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 md:mb-8 text-[9px] md:text-[10px] uppercase-sub text-neon-green border border-neon-green/30 rounded-full bg-neon-green/5">
            Hyderabad's Premium Gaming Sanctuary
          </span>
          
          <h1 className="fluid-h1 mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/30 max-w-[12ch] md:max-w-none mx-auto">
            TRANSCEND YOUR <br className="hidden md:block" /> 
            <span className="text-neon text-white">GAMING REALITY</span>
          </h1>
          
          <p className="max-w-xl mx-auto text-sm md:text-lg text-white/50 mb-10 md:mb-12 leading-relaxed font-medium px-4">
            Immerse yourself in a high-octane atmosphere designed for pro-performance. 
            Elite PC rigs, PS5 lounges, and the sharpest community in the city.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-8">
            <MagneticButton strength={25}>
              <motion.button 
                whileTap={{ scale: 0.9 }}
                className="w-full sm:w-auto px-10 py-4 md:py-5 bg-neon-green text-black font-black rounded-xl text-xs md:text-sm tracking-widest uppercase hover:shadow-[0_0_30px_rgba(0,255,65,0.5)] transition-all"
              >
                SECURE A STATION
              </motion.button>
            </MagneticButton>
            
            <MagneticButton strength={15}>
              <motion.button 
                whileTap={{ scale: 0.9 }}
                className="w-full sm:w-auto px-10 py-4 md:py-5 glass border border-white/10 font-black rounded-xl text-xs md:text-sm tracking-widest uppercase hover:bg-white/10 transition-all"
              >
                EXPLORE THE ARMORY
              </motion.button>
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 w-6 md:w-7 h-10 md:h-12 border-2 border-white/10 rounded-full flex justify-center p-1.5 md:p-2 backdrop-blur-sm"
      >
        <div className="w-1 md:w-1.5 h-1 md:h-1.5 bg-neon-green rounded-full shadow-[0_0_8px_var(--neon-green)]" />
      </motion.div>
    </section>
  );
};

export default Hero;
