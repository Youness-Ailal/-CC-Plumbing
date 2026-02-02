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
    title: "Boiler Services",
    desc: "Gas Safe Registered. Servicing, repairs, and breakdown coverage.",
    icon: <MdThermostat />,
    image:
      "https://img.freepik.com/free-photo/worker-repairing-water-heater_23-2149334230.jpg",
    colSpan: "md:col-span-1 lg:col-span-1",
    delay: 0.1,
  },
  {
    id: 2,
    title: "Emergency Repairs",
    desc: "Rapid response for bursts, leaks, and boiler breakdowns. 30 minute response.",
    icon: <MdWarning />,
    image:
      "https://img.freepik.com/free-photo/service-maintenance-worker-repairing_23-2149176719.jpg",
    colSpan: "md:col-span-1 lg:col-span-1",
    delay: 0.2,
  },
  {
    id: 3,
    title: "General Plumbing",
    desc: "Taps, toilets, leaks, and pipe repairs.",
    icon: <MdPlumbing />,
    image:
      "https://img.freepik.com/free-photo/high-angle-man-working-as-plumber_23-2150746327.jpg",
    colSpan: "md:col-span-1 lg:col-span-1",
    delay: 0.3,
  },
  {
    id: 4,
    title: "Bathrooms",
    desc: "Luxury bathrooms, wet rooms, and disabled adaptations.",
    icon: <MdOutlineBathtub />,
    image:
      "https://img.freepik.com/free-photo/view-plumber-tool-box-ready-fixing-problems-bathroom_23-2150990694.jpg",
    colSpan: "md:col-span-1 lg:col-span-1",
    delay: 0.4,
  },
  {
    id: 5,
    title: "Heating Systems",
    desc: "Radiators, underfloor heating, and power flushing.",
    icon: <MdOutlineWaterDrop />,
    image:
      "https://img.freepik.com/free-photo/male-plumber-working-fix-problems-client-s-house_23-2150990696.jpg",
    colSpan: "md:col-span-1 lg:col-span-1",
    delay: 0.5,
  },
  {
    id: 6,
    title: "Landlord Safety",
    desc: "Gas Safe certificates and annual safety checks.",
    icon: <MdBuild />,
    image:
      "https://img.freepik.com/free-photo/technician-checking-heating-system-boiler-room_169016-55756.jpg",
    colSpan: "md:col-span-1 lg:col-span-1",
    delay: 0.6,
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-accent-orange font-bold tracking-widest uppercase text-sm mb-3">
            What We Do
          </h2>
          <h3 className="font-display font-black text-4xl text-brand-blue mb-6">
            Full Range of Plumbing Services
          </h3>
          <p className="text-slate-600 text-lg">
            From small leaks to full installations, we handle it all with the
            same level of care and professionalism.
          </p>
        </div>

        {/* Simple, Clean Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: service.delay, duration: 0.4 }}
              className="bg-brand-light rounded-xl p-8 border border-gray-100 hover:border-brand-blue/30 hover:shadow-lg transition-all duration-300 group">
              <div className="w-14 h-14 bg-white rounded-lg flex items-center justify-center text-brand-blue text-2xl shadow-sm mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                {service.icon}
              </div>

              <h4 className="font-display font-bold text-xl text-slate-800 mb-3 group-hover:text-brand-blue transition-colors">
                {service.title}
              </h4>

              <p className="text-slate-600 leading-relaxed mb-6">
                {service.desc}
              </p>

              <a
                href="#contact"
                className="flex items-center gap-2 text-sm font-bold text-accent-orange hover:text-orange-700 transition-colors">
                Book This Service <MdArrowForward />
              </a>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 bg-brand-blue rounded-xl p-8 md:p-12 text-center text-white shadow-xl shadow-blue-900/10">
          <h4 className="font-display font-bold text-2xl md:text-3xl mb-4">
            Unsure what's wrong?
          </h4>
          <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
            Give us a call. We're happy to give meaningful advice and
            investigate the issue.
          </p>
          <a
            href="tel:+447809686972"
            className="inline-flex items-center gap-2 bg-white text-brand-blue px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
            Call Chris for Advice
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
