import React from "react";
import hero from "../assets/hero_img.webp";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
function Hero() {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: false,
    });

    const handleScroll = () => {
      AOS.refresh(); // 👈 scroll pe re-trigger
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      className="relative w-full h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center"
      style={{ backgroundImage: `url(${hero})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content Centered */}
      <div
        className="relative z-10 text-center text-white px-4 max-w-3xl"
        data-aos="zoom-in"
        data-aos-anchor-placement="top-bottom"
        data-aos-offset="200"
        data-aos-duration="1600"
      >
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Find Your Dream Car
        </h1>

        <p className="mt-4 text-lg md:text-xl">
          Best deals on new and used cars
        </p>

        <button className="mt-6 px-6 py-3 bg-green-500 hover:bg-green-900 rounded-lg">
          Explore Now
        </button>
      </div>
    </section>
  );
}

export default Hero;
