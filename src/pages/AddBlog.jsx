import React, { useState } from "react";
import hero from "../assets/add_blog_bg.jpg";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

function AddBlog() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
    });

    AOS.refreshHard();
  }, []);

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [showPopup, setShowPopup] = useState(false);


  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    if (!image) {
      setError("Please upload image");
      return;
    }
    if (!title.trim()) {
      setError("Title is required");
      return;
    }
    if (!description.trim()) {
      setError("Description is required");
      return;
    }
    console.log("Form Submitted");
    // Success
    setError("");
    setShowPopup(true);

    // Reset form
    setImage(null);
    setPreview(null);
    setTitle("");
    setDescription("");

    setTimeout(() => {
      setShowPopup(false);
    }, 2000);
  };

  return (
    <section
      className="w-full h-[800px] md:h-[800px] bg-cover bg-center"
      style={{ backgroundImage: `url(${hero})` }}
    >
      <div
        data-aos="zoom-in"
        data-aos-duration="1200"
        className="w-full min-h-screen pt-24"
      >
        {/* Popup */}
        {showPopup && (
          <div className="fixed top-24 right-5 bg-green-500 text-white px-6 py-3 rounded shadow-lg animate-bounce z-[9999]">
            ✅ Blog Saved Successfully!
          </div>
        )}

        {/* Heading */}
        <div className="w-full flex  mb-10 px-25">
          <h2 className="text-3xl font-bold text-gray-200 text-center">
            Add Your Valuable Blog to Our Platform
          </h2>
        </div>

        {/* Form */}
        <div className="max-w-3xl ml-10 mt-10 bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {/* Upload Image */}
            <div className="flex flex-col  justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-green-500 transition">
              <label className="cursor-pointer text-center w-full">
                {preview ? (
                  <img
                    src={preview}
                    alt="preview"
                    className="w-full h-60 object-contain bg-gray-100 rounded-lg"
                  />
                ) : (
                  <span className="text-gray-600 font-medium">
                    Upload Blog Image
                  </span>
                )}

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>

            {/* Title */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Blog Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter blog title..."
                className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="5"
                placeholder="Write your blog content..."
                className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-green-400"
              ></textarea>
            </div>

            {/* Error */}
            {error && <p className="text-red-500 text-center">{error}</p>}

            {/* Button */}
            <div className="flex justify-center">
              <button
                type="submit"
                data-aos="fade-down"
                data-aos-delay="1000" // 👈 same as parent duration
                data-aos-duration="800"
                className="bg-green-500 text-white px-8 py-3 rounded-lg shadow-md 
              transition-all duration-300 
              hover:bg-green-600 hover:scale-105 hover:shadow-xl"
              >
                Save Blog
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default AddBlog;
