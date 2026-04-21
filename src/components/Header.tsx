'use client';

import React, { useState } from 'react';
import { ShoppingCart, Gamepad2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Cart from './Cart';

const Header = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/10"
      >
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-8 h-8 text-neon-green" />
            <span className="text-xl font-bold tracking-tighter text-neon">RM7 GAMING ZONE</span>
          </div>
          
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#" className="text-sm font-medium hover:text-neon-green transition-colors">Home</a>
            <a href="#experience" className="text-sm font-medium hover:text-neon-green transition-colors">Experience</a>
            <a href="#showcase" className="text-sm font-medium hover:text-neon-green transition-colors">Showcase</a>
            <a href="#contact" className="text-sm font-medium hover:text-neon-green transition-colors">Contact</a>
          </nav>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 hover:bg-white/5 rounded-full transition-colors group"
            >
              <ShoppingCart className="w-6 h-6 group-hover:text-neon-green transition-colors" />
              <span className="absolute top-0 right-0 w-4 h-4 bg-neon-green text-black text-[10px] font-bold flex items-center justify-center rounded-full">0</span>
            </button>
          </div>
        </div>
      </motion.header>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Header;
