import React from "react";
import { motion } from "framer-motion";
import {
  MdPlumbing,
  MdOutlineBathtub,
  MdOutlineWaterDrop,
  MdBuild,
  MdThermostat,
  MdWarning,
  MdArrowForward,
} from "react-icons/md";

const services = [
  {
    id: 1,
    title: "Leak Detection",
    desc: "Non-destructive acoustic tracing to find hidden leaks behind walls and floors.",
    icon: <MdOutlineWaterDrop />,
    image:
      "https://img.freepik.com/free-photo/male-worker-operating-machinery-factory_107420-96043.jpg",
    colSpan: "md:col-span-2 lg:col-span-2",
    delay: 0.1,
  },
  {
    id: 2,
    title: "Emergency Repairs",
    desc: "24/7 rapid response for bursts and floods.",
    icon: <MdWarning />,
    image:
      "https://img.freepik.com/free-photo/service-maintenance-worker-repairing_23-2149176719.jpg",
    colSpan: "md:col-span-1 lg:col-span-1",
    delay: 0.2,
  },
  {
    id: 3,
    title: "General Plumbing",
    desc: "Taps, toilets, and pipe repairs.",
    icon: <MdPlumbing />,
    image:
      "https://img.freepik.com/free-photo/worker-repairing-water-heater_23-2149334230.jpg",
    colSpan: "md:col-span-1 lg:col-span-1",
    delay: 0.3,
  },
  {
    id: 4,
    title: "Luxury Bathrooms",
    desc: "High-end design and installation.",
    icon: <MdOutlineBathtub />,
    image:
      "https://img.freepik.com/free-photo/view-plumber-tool-box-ready-fixing-problems-bathroom_23-2150990694.jpg",
    colSpan: "md:col-span-1 lg:col-span-1",
    delay: 0.4,
  },
  {
    id: 5,
    title: "Heating Systems",
    desc: "Radiator balancing, valve replacements, and power flushing for maximum efficiency.",
    icon: <MdThermostat />,
    image:
      "https://img.freepik.com/free-photo/male-plumber-working-fix-problems-client-s-house_23-2150990696.jpg",
    colSpan: "md:col-span-2 lg:col-span-2",
    delay: 0.5,
  },
  {
    id: 6,
    title: "Appliance Install",
    desc: "Washing machines & dishwashers.",
    icon: <MdBuild />,
    image:
      "https://img.freepik.com/free-photo/high-angle-man-working-as-plumber_23-2150746327.jpg",
    colSpan: "md:col-span-1 lg:col-span-1",
    delay: 0.6,
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-brand-blue font-bold tracking-widest uppercase text-sm mb-3">
              Our Expertise
            </h2>
            <h3 className="font-display font-black text-4xl md:text-5xl text-slate-900 leading-tight">
              Comprehensive
              <br />
              Plumbing Solutions
            </h3>
          </div>
          <p className="text-slate-600 text-lg max-w-md pb-2">
            Professional, reliable, and neat work guaranteed for every job, big
            or small.
          </p>
        </div>

        {/* Creative Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[350px]">
          {services.map((service) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: service.delay, duration: 0.5 }}
              className={`group relative rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer ${service.colSpan}`}>
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 transition-opacity duration-300 group-hover:via-black/50"></div>

                {/* Hover Accent Flash */}
                <div className="absolute inset-0 bg-brand-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay"></div>
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                {/* Icon (Top Right) */}
                <div className="absolute top-6 right-6 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white text-xl border border-white/20 shadow-lg group-hover:bg-brand-blue group-hover:border-brand-blue transition-colors duration-300">
                  {service.icon}
                </div>

                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h4 className="font-display font-bold text-3xl text-white mb-2 leading-tight">
                    {service.title}
                  </h4>
                  <div className="h-1 w-12 bg-brand-blue rounded-full mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <p className="text-slate-200 text-lg font-medium leading-relaxed opacity-90 mb-4">
                    {service.desc}
                  </p>

                  <a
                    href="tel:+447379786171"
                    className="flex items-center gap-2 text-white font-bold text-sm uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    Book Service <MdArrowForward className="text-lg" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Integrated CTA Strip */}
        <div className="mt-16 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xl">
              <MdBuild />
            </div>
            <div>
              <p className="font-bold text-slate-900">Need something else?</p>
              <p className="text-slate-500 text-sm">
                We handle all custom plumbing requests.
              </p>
            </div>
          </div>
          <a
            href="tel:+447379786171"
            className="text-brand-blue font-bold hover:underline decoration-2 underline-offset-4">
            Speak to an expert &rarr;
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
