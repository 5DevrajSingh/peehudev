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
    <section className="w-full bg-white py-16 lg:py-24 px-5 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        {/* Image Section */}

        
        <div
          className="relative w-full lg:w-1/2 flex justify-center mt-10 lg:mt-0 "
          data-aos="fade-right"
          data-aos-duration="1200"
        >
          {/* Main Image */}
          <img
            src={about1}
            alt="About"
            className="w-full max-w-lg  object-cover"
          />

          {/* Small Overlap Image */}
          <img
            src={about2}
            alt="Cars"
            data-aos="zoom-in"
            data-aos-delay="400"
            className="absolute -bottom-6 left-2 sm:left-8 w-40 sm:w-56 md:w-64 rounded-2xl shadow-2xl border-4 border-white hover:-translate-y-2 transition-all duration-300"
          />
        </div>

        

        {/* Text Section */}
        <div className="w-full lg:w-1/2" data-aos="fade-left">
          {/* Heading */}
          <p className="text-green-500 font-semibold uppercase tracking-widest">
            About Us
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 leading-tight">
            Find the Perfect Car for Every Journey
          </h2>

          {/* Description */}
          <p className="text-gray-600 mt-6 leading-relaxed text-base sm:text-lg">
            We help customers discover premium quality new and used cars with
            trusted dealers, affordable pricing, and the best driving experience
            for every lifestyle.
          </p>

          <p className="text-gray-500 mt-4 leading-relaxed">
            Whether you're looking for luxury, comfort, or performance, our
            platform provides a seamless car buying experience with complete
            transparency and reliability.
          </p>

          {/* Features */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Feature 1 */}
            <div className="flex items-start gap-4 p-5 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 bg-white border">
              <div className="w-14 h-14 bg-green-500 flex items-center justify-center rounded-xl text-white text-2xl shrink-0">
                <FaMapMarkerAlt />
              </div>

              <div>
                <h3 className="font-bold text-lg text-gray-900">Best Cars</h3>

                <p className="text-gray-600 text-sm mt-1">
                  Explore premium quality cars with modern features and comfort.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex items-start gap-4 p-5 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 bg-white border">
              <div className="w-14 h-14 bg-blue-500 flex items-center justify-center rounded-xl text-white text-2xl shrink-0">
                <FaDollarSign />
              </div>

              <div>
                <h3 className="font-bold text-lg text-gray-900">
                  Affordable Price
                </h3>

                <p className="text-gray-600 text-sm mt-1">
                  Get the best deals and transparent pricing for every budget.
                </p>
              </div>
            </div>
          </div>

          {/* Button */}
          <button className="mt-10 px-8 py-3 bg-green-500 hover:bg-green-700 text-white rounded-xl font-semibold transition duration-300 shadow-lg">
            Explore More
          </button>
        </div>
      </div>
    </section>
  );

  // <div className="w-full flex lg:flex-row flex-col justify-between items-center gap-14 lg:px-20 px-5 lg:py-20 py-20">
  //     {/* Image Section */}
  //     <div
  //       className="relative w-full lg:w-1/2 flex justify-center"
  //       data-aos="slide-right"
  //       data-aos-duration="1200"
  //     >
  //       {/* Main Image (Large) */}
  //       <img src={about1} alt="" />

  //       {/* Overlapping Image */}
  //       <img
  //         src={about2}
  //         alt=""
  //         data-aos="fade-up"
  //         data-aos-delay="600"
  //         className="absolute bottom-[-20px] left-0 w-60 md:w-80 rounded-xl shadow-xl border-4 border-white hover:-translate-y-3 transition duration-300"
  //       />
  //     </div>

  //     {/* Text Section */}
  //     <div
  //       className="w-full lg:w-1/2 flex flex-col justify-center text-left"
  //       data-aos="zoom-in"
  //       data-aos-duration="1200"
  //       data-aos-easing="ease-in-out"
  //     >
  //       <h1 className="font-semibold text-gray-500">About</h1>

  //       <p className="text-2xl md:text-3xl text-black font-bold py-5">
  //         Embark on a hilarious journey with our travel experts
  //       </p>

  //       <p className="font-semibold text-gray-600 py-3">
  //         Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis,
  //         dignissimos!
  //       </p>

  //       <p className="text-gray-400 py-3">
  //         Dolor tortor maximus rhoncus curae donec volutpat felis dapibus. Nisl
  //         dictumst parturient lorem eget ridiculus magna conubia lectus pede.
  //       </p>

  //       <div className="w-full flex justify-between px-10">
  //         {/* Item 1 */}
  //         <div className="flex items-start gap-4" data-aos="fade-right">
  //           {/* Icon Box */}
  //           <div className="w-12 h-12 bg-green-500 flex items-center justify-center rounded-lg text-white text-xl">
  //             <FaMapMarkerAlt />
  //           </div>

  //           {/* Text */}
  //           <div>
  //             <h2 className="font-semibold text-black text-xl">Best Cars</h2>
  //             <p className="text-gray-700">Efficitur condimentum massa libe.</p>
  //           </div>
  //         </div>

  //         {/* Item 2 */}
  //         <div className="flex items-start gap-4" data-aos="fade-left">
  //           {/* Icon Box */}
  //           <div className="w-12 h-12 bg-blue-500 flex items-center justify-center rounded-lg text-white text-xl">
  //             <FaDollarSign />
  //           </div>

  //           {/* Text */}
  //           <div>
  //             <h2 className="font-semibold text-black text-xl">
  //               Affordable Price
  //             </h2>
  //             <p className="text-gray-700">Efficitur condimentum massa libe.</p>
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   </div>
}

export default About;
