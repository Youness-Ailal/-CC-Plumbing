import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App: React.FC = () => {
  return (
    <div className="font-sans text-slate-800 antialiased bg-white selection:bg-brand-blue selection:text-white">
      <Header />
      <main>
        <Hero />
        <Testimonials />
        <Gallery />
        <Services />
        <Contact />
      </main>
      <Footer />

      {/* Floating Action Button for Mobile */}
      <a
        href="tel:+447809686972"
        className="fixed bottom-6 right-6 md:hidden z-40 bg-accent-red text-white p-4 rounded-full shadow-lg shadow-red-500/40 animate-pulse"
        aria-label="Call Now">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      </a>
    </div>
  );
};

export default App;
