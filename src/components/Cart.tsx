'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag } from 'lucide-react';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

const Cart = ({ isOpen, onClose }: CartProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-gaming-card border-l border-white/10 z-[70] p-8 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <ShoppingBag className="text-neon-green" />
                YOUR CART
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-6">
              {/* Empty State */}
              <div className="text-center py-20 opacity-20">
                <ShoppingBag className="w-16 h-16 mx-auto mb-4" />
                <p className="font-bold tracking-widest">CART IS EMPTY</p>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-8 border-t border-white/5 bg-black/40 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-6">
                <span className="text-white/60">Subtotal</span>
                <span className="text-xl font-bold text-neon-green">₹0</span>
              </div>
              <button className="w-full py-4 bg-neon-green text-black font-bold rounded-lg hover:shadow-[0_0_20px_rgba(0,255,65,0.4)] transition-all">
                CHECKOUT
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Cart;
