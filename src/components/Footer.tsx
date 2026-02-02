import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-slate-400 py-12">
      <div className="container mx-auto px-4 md:px-6 flex flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-2">
          <span className="font-display font-black text-2xl text-white uppercase tracking-tight">
            CC Plumbing & Heating
          </span>
          <span className="text-xs font-bold bg-white/10 text-white px-2 py-0.5 rounded border border-white/20 uppercase tracking-widest">
            Gas Safe Registered
          </span>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-4 text-sm font-medium">
          <span>Based in Astley, covering the North West</span>
          <span className="hidden md:inline text-slate-600">•</span>
          <span>&copy; {new Date().getFullYear()} All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
