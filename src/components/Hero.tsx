import React from "react";
import { motion } from "framer-motion";
import { FaCheck, FaStar, FaArrowRight, FaPhoneAlt } from "react-icons/fa";
import { BsGoogle } from "react-icons/bs";
import hero_photo from "../assets/hero.jpg";

const Hero: React.FC = () => {
  return (
    <section className="relative bg-brand-light pt-12 pb-24 overflow-hidden border-b border-gray-200/60">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-3 py-1.5 rounded-full mb-6 shadow-sm">
              <div className="flex gap-0.5 text-accent-gold">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} size={14} />
                ))}
              </div>
              <span className="text-slate-600 text-sm font-semibold">
                5-Star Rated Knowledge
              </span>
            </div>

            <h1 className="font-display font-black text-5xl md:text-6xl text-slate-900 leading-[1.1] mb-6">
              Plumbing Done <br />
              <span className="text-brand-blue">Properly.</span>
            </h1>

            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              No sales talk, just honest work.{" "}
              <strong className="text-slate-900">Chris</strong> is your local,
              Gas Safe registered expert with 15+ years of experience getting
              the job done right the first time.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="tel:+447809686972"
                className="flex items-center justify-center gap-2 bg-accent-orange text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-orange-700 transition-colors shadow-lg shadow-orange-500/20">
                <FaPhoneAlt className="text-sm" /> I need a plumber
              </a>
            </div>

            <div className="space-y-3">
              {[
                "No Call Out Charge",
                "Fast Response (Within 30 Mins)",
                "Gas Safe Registered",
                "Clean & Tidy Workmanship",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                    <FaCheck className="text-green-600 text-xs" />
                  </div>
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image Side - Clean, Realistic */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-full  flex items-center justify-center lg:justify-end">
            <div className="relative max-h-[700px] w-full max-w-md lg:max-w-full  rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
              <img
                src={hero_photo}
                alt="Chris Fixing Plumbing"
                className="w-full  h-full object-cover"
              />

              {/* Simple Trust Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur px-6 py-4 rounded-xl shadow-lg border border-gray-100">
                <p className="font-bold text-slate-900 text-sm italic mb-2">
                  "Chris was very professional, turned up on time..."
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500 uppercase">
                    Verified Review
                  </span>
                  <BsGoogle className="text-slate-400" />
                </div>
              </div>
            </div>

            {/* Background Shape */}
            <div className="absolute -z-10 top-10 right-10 w-full h-full bg-brand-blue/5 rounded-3xl -rotate-3"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
