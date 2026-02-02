import React from 'react';
import { MdWaterDrop } from 'react-icons/md';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-8 border-t border-slate-900">
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        
        <div className="flex items-center gap-2">
          <MdWaterDrop className="text-brand-blue text-xl" />
          <span className="font-display font-bold text-lg tracking-tight">Aqua Spark Plumbing</span>
        </div>

        <div className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} All rights reserved.
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;