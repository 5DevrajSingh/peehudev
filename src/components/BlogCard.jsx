import React from "react";
import { useNavigate } from "react-router-dom";

function BlogCard({ blog }) {
  const navigate = useNavigate();
  return (
    <div 
    onClick={()=>navigate(`/blogDetalPage/${blog.id}`)}
    className="bg-white rounded-xl shadow-md overflow-hidden transition duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer">
      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={blog.image}
          alt="blog"
          className="w-full h-52 object-cover transition duration-300 hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-5 ">
        {/* Category */}
        <p className="text-purple-600 text-sm font-semibold mb-2 text-left">
          {blog.category} 
        </p>

        {/* Title */}
        <h2 className="text-xl font-bold text-gray-900 flex justify-between items-start">
          {blog.title}
          <span className="ml-2">↗</span>
        </h2>

        {/* Description */}
        <p className="text-gray-500 text-sm mt-2 text-left">{blog.description}</p>

        {/* Author */}
        <div className="flex items-center gap-3 mt-5 text-left">
          <img
            src={blog.authorImg}
            alt="" 
            className="w-10 h-10 rounded-full"
          />
          <div>
            <p className="text-sm font-semibold">{blog.author}</p>
            <p className="text-xs text-gray-500">{blog.date}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BlogCard;
