import React from 'react';
import { Gamepad2, Globe, Share2, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-6 h-6 text-neon-green" />
            <span className="text-lg font-bold tracking-tighter">RM7 GAMING ZONE</span>
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#" className="p-2 bg-white/5 rounded-full hover:text-neon-green transition-colors"><Globe className="w-5 h-5" /></a>
            <a href="#" className="p-2 bg-white/5 rounded-full hover:text-neon-green transition-colors"><Share2 className="w-5 h-5" /></a>
            <a href="#" className="p-2 bg-white/5 rounded-full hover:text-neon-green transition-colors"><MessageCircle className="w-5 h-5" /></a>
          </div>

          <p className="text-white/40 text-sm">© 2026 RM7 GAMING ZONE. ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
