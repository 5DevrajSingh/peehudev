import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import BlogCard from "../components/BlogCard";
import { useNavigate } from "react-router-dom";

const blogs = [
  {
    id: "1",
    image: "/blog1.png",
    category: "Design",
    title: "UX Review Presentations",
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
      "Linear helps streamline software projects, sprints, tasks, and bug tracking.",
    author: "Phoenix Baker",
    date: "19 Jan 2022",
    authorImg: "/author1.jpg",
  },
  {
    id: "3",
    image: "/blog3.png",
    category: "Development",
    title: "Building Your API Stack",
    description:
      "The rise of RESTful APIs has been met by a rise in tools for creating and managing them.",
    author: "Lana Steiner",
    date: "18 Jan 2022",
    authorImg: "/author1.jpg",
  },
  {
    id: "4",
    image: "/blog1.png",
    category: "Cars",
    title: "Top Luxury Cars in 2026",
    description:
      "Discover the best luxury cars with premium features and powerful performance.",
    author: "John Carter",
    date: "15 Jan 2022",
    authorImg: "/author1.jpg",
  },
  {
    id: "5",
    image: "/blog2.png",
    category: "Technology",
    title: "Electric Cars Future",
    description:
      "Electric vehicles are transforming the automobile industry worldwide.",
    author: "Emma Watson",
    date: "14 Jan 2022",
    authorImg: "/author1.jpg",
  },
  {
    id: "6",
    image: "/blog3.png",
    category: "Travel",
    title: "Best Road Trips to Explore",
    description:
      "Explore amazing destinations and unforgettable road trip experiences.",
    author: "Sophia Lee",
    date: "12 Jan 2022",
    authorImg: "/author1.jpg",
  },
];

function Blogs() {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <section className="w-full bg-gray-50 py-20 lg:py-24 px-5 lg:px-20 overflow-hidden">
      
      {/* Heading */}
      <div
        className="max-w-3xl mx-auto text-center"
        data-aos="fade-up"
      >
        {/* Badge */}
        <div className="inline-flex items-center justify-center px-5 py-2 bg-green-100 rounded-full">
          <p className="text-green-700 font-semibold text-sm uppercase tracking-wider">
            Our Blogs
          </p>
        </div>

        {/* Title */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-5 leading-tight">
          Resources & Insights
        </h2>

        {/* Subtitle */}
        <p className="text-gray-600 mt-5 leading-relaxed text-base sm:text-lg">
          Explore the latest industry news, car trends, technology updates,
          and expert insights from our team.
        </p>
      </div>

      {/* Blogs Grid */}
      <div
        className="max-w-7xl mx-auto mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        {blogs.map((blog, index) => (
          <div
            key={index}
            className="group transition-all duration-500 hover:-translate-y-3"
          >
            <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
              
              <BlogCard blog={blog} />

            </div>
          </div>
        ))}
      </div>

      {/* Add Blog Button */}
      <div
        className="w-full flex justify-center sm:justify-end mt-12"
        data-aos="zoom-in"
      >
        <button
          onClick={() => navigate(`/addBlog`)}
          className="bg-green-500 hover:bg-green-700 text-white px-7 py-3 rounded-xl shadow-lg transition-all duration-300 hover:scale-105 font-semibold"
        >
          + Add Blog
        </button>
      </div>
    </section>
  );
}

export default Blogs;





















// import React from "react";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import { useEffect } from "react";
// import BlogCard from "../components/BlogCard";
// import { useNavigate } from "react-router-dom";

// const blogs = [
//   {
//     id: "1",
//     image: "/blog1.png",
//     category: "Design",
//     title: "UX review presentations",
//     description:
//       "How do you create compelling presentations that wow your colleagues and impress your managers?",
//     author: "Olivia Rhye",
//     date: "20 Jan 2022",
//     authorImg: "/author1.jpg",
//   },
//   {
//     id: "2",
//     image: "/blog2.png",
//     category: "Product",
//     title: "Migrating to Linear 101",
//     description:
//       "Linear helps streamline software projects, sprints, tasks, and bug tracking. Here’s how to get started.",
//     author: "Phoenix Baker",
//     date: "19 Jan 2022",
//     authorImg: "/author1.jpg",
//   },
//   {
//     id: "3",
//     image: "/blog3.png",
//     category: "Software Engineering",
//     title: "Building your API Stack",
//     description:
//       "The rise of RESTful APIs has been met by a rise in tools for creating, testing, and managing them.",
//     author: "Lana Steiner",
//     date: "18 Jan 2022",
//     authorImg: "/author1.jpg",
//   },
//   {
//     id: "1",
//     image: "/blog1.png",
//     category: "Design",
//     title: "UX review presentations",
//     description:
//       "How do you create compelling presentations that wow your colleagues and impress your managers?",
//     author: "Olivia Rhye",
//     date: "20 Jan 2022",
//     authorImg: "/author1.jpg",
//   },
//   {
//     id: "2",
//     image: "/blog2.png",
//     category: "Product",
//     title: "Migrating to Linear 101",
//     description:
//       "Linear helps streamline software projects, sprints, tasks, and bug tracking. Here’s how to get started.",
//     author: "Phoenix Baker",
//     date: "19 Jan 2022",
//     authorImg: "/author1.jpg",
//   },
//   {
//     id: "3",
//     image: "/blog3.png",
//     category: "Software Engineering",
//     title: "Building your API Stack",
//     description:
//       "The rise of RESTful APIs has been met by a rise in tools for creating, testing, and managing them.",
//     author: "Lana Steiner",
//     date: "18 Jan 2022",
//     authorImg: "/author1.jpg",
//   },
//   // aur blogs add kar lena
// ];

// function Blogs() {
//   const navigate = useNavigate();
//   useEffect(() => {
//     AOS.init({
//       duration: 1000,
//       once: false,
//       mirror: true,
//     });

//     AOS.refreshHard();
//   }, []);
//   return (
//     <div className="w-full bg-white  flex-col justify-between items-center text-center gap-14 lg:px-20 px-5 lg:py-20 py-16">
//       <div
//         className="w-full text-center flex flex-col items-center px-5"
//         data-aos="zoom-in"
//         data-aos-duration="1200"
//       >
//         <div className="w-auto px-5 h-10 bg-amber-200 flex items-center justify-center rounded-lg  text-xl">
//           <p className="text-gray-600 font-bold">Our Blogs</p>
//         </div>
//         <p className="text-4xl text-black font-bold max-w-2xl">
//           Resources and insights
//         </p>

//         <p className="text-gray-500 font-bold py-5 max-w-2xl">
//           The latest industry news, interviews, technologies, and resources
//         </p>
//       </div>

//       <div
//         className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6"
//         data-aos="slide-up"
//         data-aos-duration="1200"
//       >
//         {blogs.map((blog, index) => (
//           <div
//             key={index}
//             className="transition-all duration-300 transform hover:-translate-y-3 hover:scale-100 "
//           >
//             <BlogCard key={blog.id} blog={blog} />
//           </div>
//         ))}
         
//       </div>

//       <div className="w-full flex  justify-end ">
//         <button
//         onClick={(()=>navigate(`/addBlog`))}
//           data-aos="fade-right"
//           className="bg-green-500 text-white px-5 py-2 rounded-lg shadow-md 
//     transition-all duration-300 
//     hover:bg-green-600 hover:scale-105 hover:shadow-xl"
//         >
//           + Add Blog
//         </button>
//       </div>
     
//     </div>
//   );
// }

// export default Blogs;
