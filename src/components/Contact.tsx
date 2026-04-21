'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Star, ShieldCheck } from 'lucide-react';
import MagneticButton from './MagneticButton';

const Contact = () => {
  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="uppercase-sub text-neon-green text-[10px] mb-4 block">Visit Us</span>
            <h2 className="fluid-h2 mb-10">LOCATE THE <br /><span className="text-neon">BATTLEGROUND</span></h2>
            
            <div className="space-y-10">
              <div className="flex items-start gap-6 group">
                <div className="p-4 glass-premium rounded-2xl group-hover:shadow-[0_0_15px_rgba(0,255,65,0.2)] transition-all">
                  <MapPin className="w-6 h-6 text-neon-green" />
                </div>
                <div>
                  <h4 className="text-sm uppercase-sub text-white/40 mb-2">Primary Address</h4>
                  <p className="text-lg font-bold text-white/80 leading-relaxed">
                    8-1-40/3, Near Azaan School, 7 Tombs Road, Tolichowki, <br />
                    Hyderabad-500008, Telangana
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="p-4 glass rounded-2xl group-hover:shadow-[0_0_15px_rgba(0,229,255,0.2)] transition-all">
                  <Clock className="w-6 h-6 text-neon-blue" />
                </div>
                <div>
                  <h4 className="text-sm uppercase-sub text-white/40 mb-2">Operational Hours</h4>
                  <p className="text-lg font-bold text-white/80">Open until 12:00 AM • Always Online</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="p-4 glass-premium rounded-2xl group-hover:shadow-[0_0_15px_rgba(0,255,65,0.2)] transition-all">
                  <ShieldCheck className="w-6 h-6 text-neon-green" />
                </div>
                <div>
                  <h4 className="text-sm uppercase-sub text-white/40 mb-2">Lounge Status</h4>
                  <div className="flex flex-wrap items-center gap-6 mt-2">
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-neon-green fill-neon-green" />
                      <span className="text-xl font-black">5.0</span>
                      <span className="text-white/30 text-xs font-bold">(148 Verified Ratings)</span>
                    </div>
                    <span className="px-3 py-1 glass border border-neon-green/20 text-neon-green text-[10px] font-black uppercase-sub rounded-full">EST. 2025</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="p-10 glass border border-white/5 rounded-[3rem] relative"
          >
            <h4 className="text-xl font-black tracking-tighter mb-8">SECURE YOUR SLOT</h4>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase-sub text-white/40 ml-2">Handle</label>
                  <input type="text" placeholder="Gamer Tag" className="w-full glass border border-white/10 rounded-2xl px-6 py-4 focus:border-neon-green outline-none transition-all placeholder:text-white/10" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase-sub text-white/40 ml-2">Comm-link</label>
                  <input type="email" placeholder="Email Address" className="w-full glass border border-white/10 rounded-2xl px-6 py-4 focus:border-neon-green outline-none transition-all placeholder:text-white/10" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase-sub text-white/40 ml-2">Mission Details</label>
                <textarea placeholder="Tell us your setup requirements..." rows={4} className="w-full glass border border-white/10 rounded-2xl px-6 py-4 focus:border-neon-green outline-none transition-all resize-none placeholder:text-white/10"></textarea>
              </div>
              <MagneticButton strength={20} className="w-full">
                <button className="w-full py-5 bg-neon-green text-black font-black text-xs tracking-[0.2em] uppercase rounded-2xl hover:shadow-[0_0_30px_rgba(0,255,65,0.4)] transition-all">
                  TRANSMIT MESSAGE
                </button>
              </MagneticButton>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
