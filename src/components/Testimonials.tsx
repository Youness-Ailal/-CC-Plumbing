import React from "react";
import { FaStar, FaGoogle, FaQuoteLeft } from "react-icons/fa";

const reviews = [
  {
    name: "Joan",
    date: "Jan 2025",
    text: "Chris rang / messaged before he came... He was punctual, polite and very personable. He explained everything he was doing. I wouldn't hesitate in using him again.",
    stars: 5,
  },
  {
    name: "Shona",
    date: "Jan 2026",
    text: "Chris did a great job he came out on the Friday and then I had a separate issue on the Monday and he came out promptly and sorted it for me in a timely manner, definitely recommend.",
    stars: 5,
  },
  {
    name: "Dave",
    date: "Nov 2025",
    text: "Very prompt service, fitted and supplied replacement shower, top job, A1 service, would recommend definitely.",
    stars: 5,
  },
  {
    name: "Craig",
    date: "Jan 2025",
    text: "Chris was polite well presented he did the job quick and well leaving the area clean and tidy he explained all aspects of the job completed and was fairly priced.",
    stars: 5,
  },
];

const Testimonials: React.FC = () => {
  return (
    <section
      id="reviews"
      className="py-24 bg-brand-light border-y border-gray-200">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-accent-orange font-bold tracking-widest uppercase text-sm mb-3">
              Local Reviews
            </h2>
            <h3 className="font-display font-black text-4xl text-brand-blue">
              Trusted by Your Neighbors
            </h3>
          </div>

          <div className="flex items-center gap-3 bg-white px-5 py-3 rounded-lg border border-gray-200 shadow-sm">
            <FaGoogle className="text-xl text-slate-600" />
            <div className="h-6 w-px bg-gray-200"></div>
            <div>
              <div className="flex text-amber-400 gap-0.5 text-sm">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <p className="text-[10px] font-bold text-slate-500 uppercase">
                5.0 Star Rating
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <FaQuoteLeft className="text-3xl text-brand-blue/10 mb-4" />

              <p className="text-slate-700 text-lg leading-relaxed mb-6 font-medium">
                "{review.text}"
              </p>

              <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                <div>
                  <h4 className="font-bold text-brand-blue">{review.name}</h4>
                  <span className="text-xs text-slate-400 font-medium">
                    Verified Customer
                  </span>
                </div>
                <div className="flex text-amber-400 text-sm">
                  {[...Array(review.stars)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
