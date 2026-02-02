import React from "react";
import { motion } from "framer-motion";
import { FaInstagram } from "react-icons/fa";
import worok1 from "../assets/work1.jpg";
import worok2 from "../assets/work2.jpg";
import worok3 from "../assets/work3.jpg";
import worok4 from "../assets/work4.jpg";
import worok5 from "../assets/work5.jpg";
import worok6 from "../assets/work6.jpg";

const galleryImages = [
  {
    src: worok1,
  },
  {
    src: worok2,
  },
  {
    src: worok3,
  },
  {
    src: worok4,
  },
  {
    src: worok5,
  },
  {
    src: worok6,
  },
];

const Gallery: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-brand-blue font-bold tracking-widest uppercase text-sm mb-3">
              Our Work
            </h2>
            <h3 className="font-display font-black text-4xl text-slate-900">
              Recent Projects
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative h-80 rounded-xl overflow-hidden cursor-pointer">
              <img
                src={img.src}
                alt={`Project ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
