'use client';

import React from 'react';
import { Home, LayoutGrid, Camera, MapPin, User } from 'lucide-react';
import { motion } from 'framer-motion';

const MobileNav = () => {
  const navItems = [
    { icon: <Home className="w-5 h-5" />, label: 'Home', href: '#' },
    { icon: <Camera className="w-5 h-5" />, label: 'Lounge', href: '#experience' },
    { icon: <LayoutGrid className="w-5 h-5" />, label: 'Store', href: '#showcase' },
    { icon: <MapPin className="w-5 h-5" />, label: 'Visit', href: '#contact' },
  ];

  return (
    <motion.div 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-sm"
    >
      <div className="glass-premium rounded-2xl flex items-center justify-around p-3 shadow-2xl">
        {navItems.map((item, idx) => (
          <a 
            key={idx} 
            href={item.href}
            className="flex flex-col items-center gap-1 text-white/40 hover:text-neon-green transition-colors group"
          >
            <motion.div
              whileTap={{ scale: 0.8 }}
              className="p-2 group-hover:bg-neon-green/10 rounded-xl"
            >
              {item.icon}
            </motion.div>
            <span className="text-[10px] font-bold tracking-widest uppercase">{item.label}</span>
          </a>
        ))}
      </div>
    </motion.div>
  );
};

export default MobileNav;
