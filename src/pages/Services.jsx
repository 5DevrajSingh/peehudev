import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import ServiceCard from "../components/ServiceCard";

import service1 from "../assets/service1.webp";
import service2 from "../assets/service2.webp";
import service3 from "../assets/service3.webp";

const cars = [
  {
    id: "1",
    name: "FREED/Normal",
    price: "37,000",
    image: service1,
  },
  {
    id: "2",
    name: "WISH/Normal",
    price: "37,000",
    image: service2,
  },
  {
    id: "3",
    name: "VEZEL/Normal",
    price: "37,000",
    image: service3,
  },
  {
    id: "4",
    name: "COROLLA/Normal",
    price: "37,000",
    image: service1,
  },
  {
    id: "5",
    name: "NWGN CUSTOM/Normal",
    price: "37,000",
    image: service3,
  },
  {
    id: "6",
    name: "STEPWAGON/Normal",
    price: "37,000",
    image: service2,
  },
];

function Services() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
    });

    AOS.refreshHard();
  }, []);

  return (
    <div className="w-full bg-amber-50  flex-col justify-between items-center text-center gap-14 lg:px-20 px-5 lg:py-20 py-16">
      <div
        className="w-full text-center flex flex-col items-center px-5"
        data-aos="zoom-in"
        data-aos-duration="1200"
      >
        <p className="text-4xl text-black font-bold max-w-2xl">
          Discover Your Next Dream Destination
        </p>

        <p className="text-gray-500 font-bold py-5 max-w-2xl">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Repellendus
          illum iure doloribus. Id, aspernatur? Nulla aliquam veniam in ea
          cumque.
        </p>
      </div>

      <div
        className="grid md:grid-cols-3 gap-6"
        data-aos="zoom-in"
        data-aos-duration="1000"
      >
        {cars.map((car, index) => (
          <div
            key={index}
            className="transition-all duration-300 transform hover:-translate-y-3 hover:scale-100 hover:shadow-2xl"
          >
            <ServiceCard {...car} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;
