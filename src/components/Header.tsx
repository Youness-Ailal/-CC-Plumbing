import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPhoneAlt,
  FaBars,
  FaTimes,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";
import { MdWaterDrop } from "react-icons/md";
import tap_water from "../assets/tap.svg";

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      {/* Top Bar - Hidden on mobile, visible on desktop */}
      <div className="hidden md:block bg-brand-dark text-white py-2 text-sm">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-brand-blue" />
              <span>Serving Manchester & Surrounding Areas</span>
            </div>
            <div className="flex items-center gap-2">
              <FaClock className="text-brand-blue" />
              <span>Mon - Fri: 8:00 - 18:00</span>
            </div>
          </div>
          <div className="font-semibold text-accent-orange">
            No Call Out Charge • Fully Insured
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 bg-white border-b border-gray-100 ${
          isScrolled ? "shadow-md py-3" : "py-4"
        }`}>
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <img src={tap_water} alt="tap water" className="h-6 lg:h-10" />

            <div className="flex flex-col">
              <span className="font-display font-black text-2xl text-slate-900 leading-none uppercase tracking-tight">
                Aqua Spark
              </span>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                Plumbing Services
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <nav className="flex gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-bold text-slate-700 hover:text-brand-blue transition-colors text-sm uppercase tracking-wide">
                  {link.name}
                </a>
              ))}
            </nav>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:+447379786171"
              className="flex items-center gap-3 bg-accent-red hover:bg-red-700 text-white px-6 py-3 rounded font-bold shadow-lg shadow-red-500/20 transition-colors">
              <FaPhoneAlt className="animate-pulse" />
              <div className="flex flex-col leading-none">
                <span className="text-[10px] uppercase opacity-90">
                  Emergency?
                </span>
                <span className="text-lg">07379 786171</span>
              </div>
            </motion.a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-2xl text-slate-800 p-2"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open menu">
            <FaBars />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween" }}
            className="fixed inset-0 z-50 bg-white flex flex-col">
            <div className="flex justify-between items-center p-4 border-b border-gray-100">
              <span className="font-display font-bold text-xl text-slate-900">
                Menu
              </span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl p-2 text-slate-500">
                <FaTimes />
              </button>
            </div>

            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-2xl font-bold text-slate-900 border-b border-gray-100 pb-4"
                  onClick={() => setIsMobileMenuOpen(false)}>
                  {link.name}
                </a>
              ))}
              <a
                href="tel:+447379786171"
                className="mt-4 flex justify-center items-center gap-3 bg-accent-red text-white py-5 rounded-lg font-bold text-xl shadow-xl">
                <FaPhoneAlt /> Call 07379 786171
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
