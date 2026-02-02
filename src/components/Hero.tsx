import React from "react";
import { motion } from "framer-motion";
import { FaCheckCircle, FaStar, FaArrowRight } from "react-icons/fa";
import { BsGoogle } from "react-icons/bs";
import hero_photo from "../assets/hero.webp";

const Hero: React.FC = () => {
  return (
    <section className="relative bg-white pt-10 pb-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-light -skew-x-12 translate-x-32 hidden lg:block"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl">
            <div className="inline-flex items-center gap-2  text-neutral-700 px-4 py-1.5 rounded-full text-sm font-medium  tracking-wide mb-6 border border-brand-blue/20">
              <div className="flex gap-0.5 text-accent-orange">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} size={14} />
                ))}
              </div>
              <p>5.0 Google Reviews</p>
              <BsGoogle />
            </div>

            <h1 className="font-display font-black text-5xl md:text-6xl lg:text-7xl text-slate-900 leading-[1.1] mb-6">
              Plumbing Done <br />
              <span className="text-brand-blue relative">
                Right.
                <svg
                  className="absolute w-full h-3 bottom-1 left-0 text-yellow-400 -z-10"
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none">
                  <path
                    d="M0 5 Q 50 10 100 5"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    opacity="0.6"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
              From leaky taps to full bathroom installations. Fast, reliable,
              and tidy service for your home or business in Manchester.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="tel:+447379786171"
                className="flex items-center justify-center gap-2 bg-brand-blue text-white px-8 py-4 rounded font-bold text-lg hover:bg-brand-dark transition-colors shadow-lg shadow-brand-blue/30">
                I Need a Plumber
                <FaArrowRight className="text-sm" />
              </a>
              <a
                href="#reviews"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded font-bold text-slate-700 border-2 border-slate-200 hover:border-brand-blue hover:text-brand-blue transition-colors">
                Read Reviews
              </a>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                "No Call Out Charge",
                "Fast Response",
                "Fully Insured",
                "Neat & Tidy Work",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-slate-700 font-medium">
                  <FaCheckCircle className="text-green-500 shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative lg:h-[650px] flex items-center">
            <div className="relative w-full aspect-[4/5] md:aspect-square lg:aspect-auto lg:h-full rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={hero_photo}
                alt="Professional Plumber Fixing Sink"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>

              {/* Trust Badge Floating */}
              <div className="absolute bottom-8 left-8 bg-white p-5 rounded-xl shadow-lg border-l-4 border-accent-orange max-w-xs">
                <div className="flex gap-1 text-accent-orange mb-1 text-lg">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
                <p className="font-bold text-slate-900 leading-tight">
                  "Big thanks to Ali for his excellent repair services"
                </p>
                <p className="text-xs text-slate-500 mt-2 font-bold uppercase tracking-wide">
                  Sakshi Singh
                </p>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-brand-blue rounded-full opacity-20 blur-2xl"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent-orange rounded-full opacity-10 blur-2xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
