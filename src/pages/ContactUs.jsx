import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
function ContactUs() {
  // const navigate = useNavigate();
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
    });

    AOS.refreshHard();
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const [showPopup, setShowPopup] = useState(false);

  // JSON Data Store
  const [allContacts, setAllContacts] = useState([]);

  // Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Save Data In JSON Array
    const updatedData = [...allContacts, formData];

    setAllContacts(updatedData);

    console.log("Saved JSON Data:", updatedData);

    // Popup Show
    setShowPopup(true);

    // Clear Form
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
    });

    // Auto Hide Popup
    setTimeout(() => {
      setShowPopup(false);
    }, 3000);
  };

  return (
    <section className="md:px-8 mt-6 mb-10  gap-14 lg:px-20 px-5 lg:py-20 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Popup */}
        {showPopup && (
          <div className="fixed top-10 right-10 bg-green-500 text-white px-6 py-4 rounded-xl shadow-2xl z-50 animate-bounce">
            Message Sent Successfully ✅
          </div>
        )}

        <div
          className="w-full text-center flex flex-col items-center px-5"
          data-aos="zoom-in"
          data-aos-duration="1200"
        >
          <div className="w-auto px-5 h-10 bg-amber-200 flex items-center justify-center rounded-lg  text-xl">
            <p className="text-gray-600 font-bold">Contact Me</p>
          </div>
          <p className="text-4xl text-black font-bold max-w-2xl">
            Resources and insights
          </p>

          <p className="text-gray-500 font-bold py-5 max-w-2xl">
            The latest industry news, interviews, technologies, and resources
          </p>
        </div>

        <div className="space-y-12">
          <div
            className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4"
            data-aos="slide-up"
            data-aos-duration="1200"
          >
            <div className="flex items-start gap-4">
              <div className="shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-6 fill-slate-600"
                  viewBox="0 0 32 32"
                  aria-hidden="true"
                >
                  <path
                    d="M26.69 7.8c-1.97-4.13-6.03-6.74-10.6-6.8C11.51.94 7.45 3.46 5.41 7.6c-2.12 4.29-1.62 9.26 1.32 12.99l7.59 9.64a2.024 2.024 0 0 0 3.18 0l7.79-9.9c2.83-3.6 3.36-8.39 1.4-12.52zm-2.96 11.29-7.83 9.9-7.59-9.64c-2.45-3.11-2.87-7.28-1.1-10.86 1.7-3.44 4.95-5.48 8.71-5.48h.15c3.86.06 7.16 2.17 8.82 5.66s1.23 7.38-1.16 10.42"
                    data-original="#000000"
                  />
                  <path
                    d="M15.91 7.16c-3.01 0-5.46 2.45-5.46 5.46s2.45 5.46 5.46 5.46 5.46-2.45 5.46-5.46-2.45-5.46-5.46-5.46m0 8.91a3.461 3.461 0 0 1 0-6.92 3.461 3.461 0 0 1 0 6.92"
                    data-original="#000000"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-slate-900 text-base font-semibold">
                  Visit office
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  {" "}
                  C/125A, Noida sector 2, India
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-6 fill-slate-600"
                  viewBox="0 0 32 32"
                  aria-hidden="true"
                >
                  <path
                    d="M22.56 30a5.2 5.2 0 0 1-2-.41A34.53 34.53 0 0 1 2.4 11.42a5 5 0 0 1 1.06-5.51l3-3a3 3 0 0 1 4.24 0l3.53 3.53a3 3 0 0 1 0 4.24l-1.63 1.65a12.54 12.54 0 0 0 7.07 7.07l1.68-1.67a3 3 0 0 1 4.24 0l3.53 3.53a3 3 0 0 1 0 4.24l-3 3a5 5 0 0 1-3.56 1.5M8.62 4a1 1 0 0 0-.71.29l-3 3a3 3 0 0 0-.64 3.31 32.47 32.47 0 0 0 17.1 17.16 3 3 0 0 0 3.31-.64l3-3a1 1 0 0 0 0-1.42l-3.54-3.53a1 1 0 0 0-1.41 0l-2.12 2.12a1 1 0 0 1-1 .24 14.42 14.42 0 0 1-9.12-9.12 1 1 0 0 1 .24-1l2.12-2.12a1 1 0 0 0 .29-.71 1 1 0 0 0-.29-.7L9.33 4.29A1 1 0 0 0 8.62 4"
                    data-original="#000000"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-slate-900 text-base font-semibold">
                  Call us
                </h3>
                <p className="text-sm text-slate-600 mt-1"> +91 9027 20 8460</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-6 fill-slate-600"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fill-rule="evenodd"
                    d="M.41 4.747A4.35 4.35 0 0 1 4.76.4h14.488a4.35 4.35 0 0 1 4.35 4.352l-.007 10.109a4.35 4.35 0 0 1-4.35 4.346H13.52a.3.3 0 0 0-.188.07l-4.548 3.84c-1.319 1.113-3.338.176-3.338-1.552v-2.068a.29.29 0 0 0-.29-.29h-.403a4.35 4.35 0 0 1-4.35-4.352zM4.76 2.14a2.61 2.61 0 0 0-2.61 2.608l-.008 10.108a2.61 2.61 0 0 0 2.61 2.611h.403c1.12 0 2.03.91 2.03 2.03v2.068a.29.29 0 0 0 .475.22l4.548-3.839a2.03 2.03 0 0 1 1.31-.479h5.723a2.61 2.61 0 0 0 2.61-2.608l.007-10.108a2.61 2.61 0 0 0-2.61-2.61zm2.128 5.29a.87.87 0 0 1 .87-.87h8.485a.87.87 0 0 1 0 1.74H7.757a.87.87 0 0 1-.87-.87zm0 4.744a.87.87 0 0 1 .87-.87h4.781a.87.87 0 0 1 0 1.74H7.758a.87.87 0 0 1-.87-.87"
                    clip-rule="evenodd"
                    data-original="#000000"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-slate-900 text-base font-semibold">
                  Chat to us
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  devrajsingh3213@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-6 fill-slate-600"
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                >
                  <path
                    d="M83 23h-3V11c0-3.309-2.692-6-6-6H26c-3.308 0-6 2.691-6 6v12h-3C8.729 23 2 29.729 2 38v30c0 4.963 4.037 9 9 9h9v12c0 3.309 2.692 6 6 6h48c3.308 0 6-2.691 6-6V77h9c4.963 0 9-4.037 9-9V38c0-8.271-6.729-15-15-15zM26 11h48v12H26zm0 78V59h48v30zm66-21c0 1.654-1.345 3-3 3h-9V59h3a3 3 0 1 0 0-6H17a3 3 0 1 0 0 6h3v12h-9c-1.655 0-3-1.346-3-3V38c0-4.963 4.037-9 9-9h66c4.963 0 9 4.037 9 9zm-27 0a3 3 0 0 1-3 3H38a3 3 0 1 1 0-6h24a3 3 0 0 1 3 3zm0 12a3 3 0 0 1-3 3H38a3 3 0 1 1 0-6h24a3 3 0 0 1 3 3zm21-42a3 3 0 0 1-3 3h-6a3 3 0 1 1 0-6h6a3 3 0 0 1 3 3z"
                    data-original="#000000"
                  ></path>
                </svg>
              </div>
              <div>
                <h3 className="text-slate-900 text-base font-semibold">Fax</h3>
                <p className="text-sm text-slate-600 mt-1">+1-548-2588</p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 max-w-xl"
            data-aos="fade-up"
            data-aos-duration="1500"
          >
            <div>
              <label
                for="name"
                className="mb-2 text-slate-900 font-medium text-sm inline-block"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Dev Raj"
                className="px-3 py-2.5 text-sm text-slate-900 w-full rounded-md bg-white outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600"
              />
            </div>
            <div>
              <label
                for="email"
                className="mb-2 text-slate-900 font-medium text-sm inline-block"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="dev@readymadeui.com"
                className="px-3 py-2.5 text-sm text-slate-900 w-full rounded-md bg-white outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600"
              />
            </div>
            <div>
              <label
                for="phone"
                className="mb-2 text-slate-900 font-medium text-sm inline-block"
              >
                Phone number
              </label>
              <input
                type="number"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 9027208460"
                className="px-3 py-2.5 text-sm text-slate-900 w-full rounded-md bg-white outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600"
              />
            </div>
            <div>
              <label
                for="company"
                className="mb-2 text-slate-900 font-medium text-sm inline-block"
              >
                Company
              </label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="peehudev.com pvt. ltd."
                className="px-3 py-2.5 text-sm text-slate-900 w-full rounded-md bg-white outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600"
              />
            </div>
            <div>
              <label
                for="message"
                className="mb-2 text-slate-900 font-medium text-sm inline-block"
              >
                Message
              </label>
              <textarea
                placeholder="Write message"
                rows="6"
                type="text"
                value={formData.message}
                onChange={handleChange}
                id="message"
                name="message"
                className="px-3 py-2.5 text-sm text-slate-900 w-full rounded-md bg-white outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600"
              ></textarea>
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                data-aos="zoom-in"
                data-aos-delay="300"
                className="py-2.5 px-4 text-sm rounded-md font-semibold cursor-pointer text-white border border-gray-200 bg-green-400 hover:bg-green-700 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
              >
                Send message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>

    /*
    <div classNameName="w-full bg-white  flex-col justify-between items-center text-center gap-14 lg:px-20 px-5 lg:py-20 py-16">
      <div
        classNameName="w-full text-center flex flex-col items-center px-5"
        data-aos="zoom-in"
        data-aos-duration="1200"
      >
        <div classNameName="w-auto px-5 h-10 bg-amber-200 flex items-center justify-center rounded-lg  text-xl">
          <p classNameName="text-gray-600 font-bold">Our Contact</p>
        </div>
        <p classNameName="text-4xl text-black font-bold max-w-2xl">
          Resources and insights
        </p>

        <p classNameName="text-gray-500 font-bold py-5 max-w-2xl">
          The latest industry news, interviews, technologies, and resources
        </p>
      </div>
    </div>
    */
  );
}

export default ContactUs;
