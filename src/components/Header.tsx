import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPhoneAlt,
  FaBars,
  FaTimes,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";
import tap_water from "../assets/tap.svg";

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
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
      {/* Top Bar - Functional & Direct */}
      <div className="hidden md:block bg-brand-light text-slate-600 py-2 text-sm border-b border-gray-200">
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 font-medium">
              <FaMapMarkerAlt className="text-accent-orange" />
              Serving Manchester, Astley & Tyldesley
            </span>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <FaClock className="text-brand-blue" />
              <span className="font-semibold text-brand-blue">
                24/7 Emergency Service
              </span>
            </div>
            <span className="text-xs font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded border border-green-200 uppercase tracking-wide">
              Gas Safe Registered
            </span>
          </div>
        </div>
      </div>

      {/* Main Header - Clean White */}
      <header
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-200 bg-white ${
          isScrolled ? "shadow-md py-3" : "py-5 border-b border-gray-100"
        }`}>
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <div className="bg-brand-blue/5 p-2 rounded-full">
              <img
                src={tap_water}
                alt="CC Plumbing Logo"
                className="h-8 w-auto"
              />
            </div>

            <div className="flex flex-col">
              <span className="font-display font-black text-xl lg:text-2xl text-brand-blue leading-none tracking-tight">
                CC Plumbing
              </span>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                & Heating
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
                  className="font-bold text-slate-600 hover:text-brand-blue transition-colors text-sm uppercase tracking-wide">
                  {link.name}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-4 pl-4 border-l border-gray-200">
              <div className="flex flex-col items-end leading-tight">
                <span className="text-xs font-bold text-slate-400 uppercase">
                  Call Chris Direct
                </span>
                <a
                  href="tel:+447809686972"
                  className="font-display font-black text-xl text-brand-blue hover:text-accent-orange transition-colors">
                  07809 686 972
                </a>
              </div>
              <a
                href="tel:+447809686972"
                className="bg-accent-orange hover:bg-orange-700 text-white p-3 rounded-full shadow-lg shadow-orange-500/30 transition-all hover:scale-105">
                <FaPhoneAlt />
              </a>
            </div>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-2xl text-slate-700 p-2"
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
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", ease: "circOut" }}
            className="fixed inset-0 z-50 bg-white flex flex-col p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-10 border-b border-gray-100 pb-4">
              <span className="font-display font-bold text-xl text-brand-blue">
                Menu
              </span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-slate-500 text-3xl">
                &times;
              </button>
            </div>

            <nav className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-display font-bold text-2xl text-slate-800 hover:text-brand-blue">
                  {link.name}
                </a>
              ))}
            </nav>

            <div className="mt-auto mb-8 w-full">
              <a
                href="tel:+447809686972"
                className="flex w-full justify-center items-center gap-3 bg-brand-blue text-white py-4 rounded-lg font-bold text-xl shadow-lg">
                <FaPhoneAlt /> Call Chris
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
