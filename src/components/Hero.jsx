import React, { useEffect } from "react";
import hero from "../assets/hero_img.webp";
import AOS from "aos";
import "aos/dist/aos.css";

function Hero() {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
    });
  }, []);

  return (
    <section
      className="relative w-full min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center"
      style={{ backgroundImage: `url(${hero})` }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Hero Content */}
      <div
        className="relative z-10 text-center text-white px-5 max-w-4xl"
        data-aos="fade-up"
      >
        {/* Small Tag */}
        <p className="text-green-400 font-semibold tracking-widest uppercase mb-3 text-sm md:text-base">
          Premium Car Marketplace
        </p>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight">
          Find Your <span className="text-green-400">Dream Car</span>
        </h1>

        {/* Description */}
        <p className="mt-5 text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed">
          Discover the best collection of new and used luxury cars
          with unbeatable prices and trusted dealers.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="px-7 py-3 bg-green-500 hover:bg-green-700 transition-all duration-300 rounded-lg font-semibold shadow-lg w-full sm:w-auto">
            Explore Cars
          </button>

          <button className="px-7 py-3 border border-white hover:bg-white hover:text-black transition-all duration-300 rounded-lg font-semibold w-full sm:w-auto">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;