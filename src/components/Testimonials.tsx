import React from "react";
import { FaStar, FaGoogle, FaUserCircle } from "react-icons/fa";

const reviews = [
  {
    name: "Meeny 1",
    date: "7 months ago",
    text: "Great guy, really polite, punctual, reasonable prices, but mainly really neat and tidy! Has done 4 or 5 jobs for me, his work is spot on.",
    stars: 5,
  },
  {
    name: "Taskeel Khan",
    date: "5 months ago",
    text: "I had an issue with my leak tundish for about a year. 6–7 other engineers failed. Aqua Spark fixed it where others couldn't.",
    stars: 5,
  },
  {
    name: "Jamie Hathaway",
    date: "4 months ago",
    text: "Needed our washing machine installed... Ali was very efficient and fixed it in no time. Very friendly service, I would recommend him.",
    stars: 5,
  },
  {
    name: "Sakshi Singh",
    date: "4 months ago",
    text: "Big thanks to Ali for his excellent repair services! Professional, efficient, and made sure everything was working perfectly.",
    stars: 5,
  },
];

const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 border-b border-gray-100 pb-8">
          <div>
            <h2 className="text-brand-blue font-bold tracking-widest uppercase text-sm mb-3">
              Customer Reviews
            </h2>
            <h3 className="font-display font-black text-4xl text-slate-900">
              What Locals Say
            </h3>
          </div>

          <div className="flex items-center gap-4 bg-gray-50 px-6 py-3 rounded-lg border border-gray-100">
            <FaGoogle className="text-2xl text-slate-800" />
            <div>
              <div className="flex text-accent-orange text-sm mb-1">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                5.0 Average Rating
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <FaUserCircle className="text-4xl text-gray-300" />
                  <div>
                    <h4 className="font-bold text-slate-900">{review.name}</h4>
                    {/* <span className="text-xs text-slate-400">{review.date}</span> */}
                  </div>
                </div>
                <div className="flex text-accent-orange text-sm">
                  {[...Array(review.stars)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
              </div>
              <p className="text-slate-600 italic leading-relaxed">
                "{review.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
