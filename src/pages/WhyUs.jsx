import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import CountUp from "react-countup";
function WhyUs() {
  // animation
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
    });

    AOS.refreshHard();
  }, []);

  const features = [
    {
      title: "Modern Development",
      desc: "We build scalable and high-performance applications using modern technologies and industry standards.",
      icon: "🚀",
    },
    {
      title: "Creative UI/UX",
      desc: "Clean and user-focused designs that create premium digital experiences for your customers.",
      icon: "🎨",
    },
    {
      title: "Fast Delivery",
      desc: "Agile workflow and efficient development process to deliver projects on time.",
      icon: "⚡",
    },
    {
      title: "Secure Solutions",
      desc: "We develop optimized and secure applications with industry-level best practices.",
      icon: "🔒",
    },
    {
      title: "Cross Platform",
      desc: "From Android and iOS apps to responsive web solutions, we build everywhere.",
      icon: "📱",
    },
    {
      title: "Dedicated Support",
      desc: "Long-term maintenance and technical support to keep your business growing smoothly.",
      icon: "🤝",
    },
  ];

  return (
    <section className="w-full bg-slate-950 text-white py-20 px-6 md:px-12 lg:px-20">
      {/* Hero Section */}
      <div
        className="max-w-7xl mx-auto text-center"
        data-aos="zoom-in"
        data-aos-duration="1200"
      >
        <p className="text-green-400 font-semibold tracking-widest uppercase mb-3">
          Why Choose Us
        </p>

        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Building Powerful Digital
          <span className="text-green-400"> Experiences</span>
        </h1>

        <p className="text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
          We combine modern technology, creative design, and scalable
          development to create high-quality digital solutions that help
          businesses grow faster.
        </p>

        <button className="mt-8 bg-green-500 hover:bg-green-600 transition-all duration-300 px-8 py-3 rounded-full text-white font-semibold shadow-lg shadow-green-500/30">
          Start Your Project
        </button>
      </div>

      {/* Stats Section */}
      <div
      className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
      data-aos="slide-up"
      data-aos-duration="1200"
    >
      {[
        { number: 50, suffix: "+", label: "Projects Delivered" },
        { number: 100, suffix: "%", label: "Client Satisfaction" },
        { number: 24, suffix: "/7", label: "Support" },
        { number: 5, suffix: "+", label: "Years Experience" },
      ].map((item, index) => (
        <div
          key={index}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center hover:border-green-400 transition-all duration-300"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-green-400">
            <CountUp
              end={item.number}
              duration={3}
              suffix={item.suffix}
              enableScrollSpy
              scrollSpyOnce
            />
          </h2>

          <p className="text-gray-400 mt-2">{item.label}</p>
        </div>
      ))}
    </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto mt-24">
        <div
          className="text-center mb-14"
          data-aos="slide-up"
          data-aos-duration="1200"
        >
          <h2 className="text-3xl md:text-5xl font-bold">
            What Makes Us Different
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            We focus on innovation, performance, and creating digital products
            that stand out in the market.
          </p>
        </div>

        <div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          data-aos="zoom-in"
          data-aos-duration="1200"
        >
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 hover:border-green-400 rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="text-5xl mb-5">{item.icon}</div>

              <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>

              <p className="text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div
        className="max-w-6xl mx-auto mt-24"
        data-aos="zoom-in"
        data-aos-delay="300"
      >
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-10 md:p-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-5">
            Let’s Build Something Amazing Together
          </h2>

          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Transform your ideas into modern, scalable, and high-performing
            digital products with our expert development team.
          </p>

          <button className="mt-8 bg-white text-black hover:bg-slate-200 transition-all duration-300 px-8 py-3 rounded-full font-semibold">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}

export default WhyUs;
