import React from "react";
import about1 from "../assets/about_us.png";
import about2 from "../assets/about2.webp";
// import about2 from '../assets/about22.webp';
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { FaMapMarkerAlt, FaDollarSign } from "react-icons/fa";
function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
    });

    AOS.refreshHard();
  }, []);

  return (
    <div className="w-full flex lg:flex-row flex-col justify-between items-center gap-14 lg:px-20 px-5 lg:py-20 py-16">
      {/* Image Section */}
      <div
        className="relative w-full lg:w-1/2 flex justify-center"
        data-aos="slide-right"
        data-aos-duration="1200"
      >
        {/* Main Image (Large) */}
        <img src={about1} alt="" />

        {/* Overlapping Image */}
        <img
          src={about2}
          alt=""
          data-aos="fade-up"
          data-aos-delay="600"
          className="absolute bottom-[-20px] left-0 w-60 md:w-80 rounded-xl shadow-xl border-4 border-white hover:-translate-y-3 transition duration-300"
        />
      </div>

      {/* Text Section */}
      <div
        className="w-full lg:w-1/2 flex flex-col justify-center text-left"
        data-aos="zoom-in"
        data-aos-duration="1200"
        data-aos-easing="ease-in-out"
      >
        <h1 className="font-semibold text-gray-500">About</h1>

        <p className="text-2xl md:text-3xl text-black font-bold py-5">
          Embark on a hilarious journey with our travel experts
        </p>

        <p className="font-semibold text-gray-600 py-3">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis,
          dignissimos!
        </p>

        <p className="text-gray-400 py-3">
          Dolor tortor maximus rhoncus curae donec volutpat felis dapibus. Nisl
          dictumst parturient lorem eget ridiculus magna conubia lectus pede.
        </p>

        <div className="w-full flex justify-between px-10">
          {/* Item 1 */}
          <div className="flex items-start gap-4" data-aos="fade-right">
            {/* Icon Box */}
            <div className="w-12 h-12 bg-green-500 flex items-center justify-center rounded-lg text-white text-xl">
              <FaMapMarkerAlt />
            </div>

            {/* Text */}
            <div>
              <h2 className="font-semibold text-black text-xl">Best Cars</h2>
              <p className="text-gray-700">Efficitur condimentum massa libe.</p>
            </div>
          </div>

          {/* Item 2 */}
          <div className="flex items-start gap-4" data-aos="fade-left">
            {/* Icon Box */}
            <div className="w-12 h-12 bg-blue-500 flex items-center justify-center rounded-lg text-white text-xl">
              <FaDollarSign />
            </div>

            {/* Text */}
            <div>
              <h2 className="font-semibold text-black text-xl">
                Affordable Price
              </h2>
              <p className="text-gray-700">Efficitur condimentum massa libe.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
