import React from "react";
import { FaPhoneAlt, FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <h2 className="text-accent-orange font-bold tracking-widest uppercase text-sm mb-3">
              Contact Us
            </h2>
            <h3 className="font-display font-black text-4xl mb-6 text-brand-blue leading-tight">
              Get Your Plumbing <br /> Sorted Today.
            </h3>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed max-w-md">
              Fast, friendly, and reliable. Call Chris now to discuss your
              needs.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-5 p-5 rounded-xl border border-brand-blue/10 bg-brand-light">
                <div className="w-12 h-12 rounded-full bg-brand-blue text-white flex items-center justify-center text-xl shrink-0">
                  <FaPhoneAlt />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-slate-800">Phone</h4>
                  <a
                    href="tel:+447809686972"
                    className="text-2xl font-display font-bold text-brand-blue hover:text-accent-orange transition-colors">
                    07809 686 972
                  </a>
                  <p className="text-sm text-green-600 font-bold mt-1">
                    Available 24/7
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5 p-5 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors">
                <div className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-xl shrink-0 text-slate-500">
                  <FaEnvelope />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-slate-800">Email</h4>
                  <a
                    href="mailto:ccplumbheat@gmail.com"
                    className="text-lg text-slate-600 hover:text-brand-blue transition-colors">
                    ccplumbheat@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-5 p-5 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors">
                <div className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-xl shrink-0 text-slate-500">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-slate-800">
                    Service Area
                  </h4>
                  <p className="text-slate-600">
                    Astley, Manchester & Surrounding Areas
                  </p>
                  <a
                    href="https://maps.app.goo.gl/oxNDqec6KSXu8m6x5"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-blue text-sm mt-1 inline-block font-bold hover:underline">
                    Find us on Google Maps
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="https://www.facebook.com/ccpah"
                target="_blank"
                rel="noreferrer"
                className="text-slate-500 hover:text-blue-600 text-sm font-semibold flex items-center gap-2">
                Follow CC Plumbing on Facebook &rarr;
              </a>
            </div>
          </div>

          <div className="h-[400px] lg:h-auto min-h-[400px] rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-gray-100">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d75951.19848975861!2d-2.5954998027343743!3d53.49571060000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487ba989888c06ed%3A0xe21e50a2bd803082!2sCC%20Plumbing%20and%20Heating!5e0!3m2!1sen!2sma!4v1770065300387!5m2!1sen!2sma"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="CC Plumbing and Heating Location"
              className="w-full h-full"></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
