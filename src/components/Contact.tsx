import React from 'react';
import { FaPhoneAlt, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="relative bg-slate-900 py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          <div className="text-white">
            <h2 className="text-brand-blue font-bold tracking-widest uppercase text-sm mb-3">Get in Touch</h2>
            <h3 className="font-display font-black text-4xl md:text-5xl mb-6">Need a Plumber?</h3>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed max-w-md">
              Don't let a small leak turn into a big problem. Contact us today for a quick response and professional service.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded bg-brand-blue flex items-center justify-center text-xl shrink-0">
                  <FaPhoneAlt />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Call or Text</h4>
                  <a href="tel:+447379786171" className="text-2xl font-display font-bold hover:text-brand-blue transition-colors">07379 786171</a>
                  <p className="text-sm text-green-400 mt-1 font-medium">Available now</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded bg-slate-800 flex items-center justify-center text-xl shrink-0 text-gray-400">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Service Area</h4>
                  <p className="text-slate-400">Manchester & Greater Manchester</p>
                  <a 
                    href="https://maps.app.goo.gl/oGXdVyEsLwWDdvN37" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-brand-blue hover:underline text-sm mt-1 inline-block"
                  >
                    View on Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[400px] lg:h-[500px] rounded-xl overflow-hidden shadow-2xl border-4 border-slate-800">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d18982.99001601645!2d-2.358128625683585!3d53.5064506!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x62113fb02ff25935%3A0x28e0f96eac95ceec!2sAqua%20Spark%20Plumbing%20Service!5e0!3m2!1sen!2sma!4v1770049049737!5m2!1sen!2sma" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Aqua Spark Plumbing Location"
              className=""
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;