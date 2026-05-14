import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import BlogCard from "../components/BlogCard";
import { useNavigate } from "react-router-dom";

const blogs = [
  {
    id: "1",
    image: "/blog1.png",
    category: "Design",
    title: "UX review presentations",
    description:
      "How do you create compelling presentations that wow your colleagues and impress your managers?",
    author: "Olivia Rhye",
    date: "20 Jan 2022",
    authorImg: "/author1.jpg",
  },
  {
    id: "2",
    image: "/blog2.png",
    category: "Product",
    title: "Migrating to Linear 101",
    description:
      "Linear helps streamline software projects, sprints, tasks, and bug tracking. Here’s how to get started.",
    author: "Phoenix Baker",
    date: "19 Jan 2022",
    authorImg: "/author1.jpg",
  },
  {
    id: "3",
    image: "/blog3.png",
    category: "Software Engineering",
    title: "Building your API Stack",
    description:
      "The rise of RESTful APIs has been met by a rise in tools for creating, testing, and managing them.",
    author: "Lana Steiner",
    date: "18 Jan 2022",
    authorImg: "/author1.jpg",
  },
  {
    id: "1",
    image: "/blog1.png",
    category: "Design",
    title: "UX review presentations",
    description:
      "How do you create compelling presentations that wow your colleagues and impress your managers?",
    author: "Olivia Rhye",
    date: "20 Jan 2022",
    authorImg: "/author1.jpg",
  },
  {
    id: "2",
    image: "/blog2.png",
    category: "Product",
    title: "Migrating to Linear 101",
    description:
      "Linear helps streamline software projects, sprints, tasks, and bug tracking. Here’s how to get started.",
    author: "Phoenix Baker",
    date: "19 Jan 2022",
    authorImg: "/author1.jpg",
  },
  {
    id: "3",
    image: "/blog3.png",
    category: "Software Engineering",
    title: "Building your API Stack",
    description:
      "The rise of RESTful APIs has been met by a rise in tools for creating, testing, and managing them.",
    author: "Lana Steiner",
    date: "18 Jan 2022",
    authorImg: "/author1.jpg",
  },
  // aur blogs add kar lena
];

function Blogs() {
  const navigate = useNavigate();
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
    });

    AOS.refreshHard();
  }, []);
  return (
    <div className="w-full bg-white  flex-col justify-between items-center text-center gap-14 lg:px-20 px-5 lg:py-20 py-16">
      <div
        className="w-full text-center flex flex-col items-center px-5"
        data-aos="zoom-in"
        data-aos-duration="1200"
      >
        <div className="w-auto px-5 h-10 bg-amber-200 flex items-center justify-center rounded-lg  text-xl">
          <p className="text-gray-600 font-bold">Our Blogs</p>
        </div>
        <p className="text-4xl text-black font-bold max-w-2xl">
          Resources and insights
        </p>

        <p className="text-gray-500 font-bold py-5 max-w-2xl">
          The latest industry news, interviews, technologies, and resources
        </p>
      </div>

      <div
        className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6"
        data-aos="slide-up"
        data-aos-duration="1200"
      >
        {blogs.map((blog, index) => (
          <div
            key={index}
            className="transition-all duration-300 transform hover:-translate-y-3 hover:scale-100 "
          >
            <BlogCard key={blog.id} blog={blog} />
          </div>
        ))}
         
      </div>

      <div className="w-full flex  justify-end ">
        <button
        onClick={(()=>navigate(`/addBlog`))}
          data-aos="fade-right"
          className="bg-green-500 text-white px-5 py-2 rounded-lg shadow-md 
    transition-all duration-300 
    hover:bg-green-600 hover:scale-105 hover:shadow-xl"
        >
          + Add Blog
        </button>
      </div>
     
    </div>
  );
}

export default Blogs;
