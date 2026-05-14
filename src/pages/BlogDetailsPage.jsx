import React from "react";
import { useParams } from "react-router-dom";
import BlogCard from "../components/BlogCard";

const blogList = [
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
    id: "4",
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
    id: "5",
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
    id: "6",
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
    id: "7",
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
    id: "8",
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
function BlogDetailsPage() {
  const { id } = useParams();
  const blog = blogList.find((blogItem) => String(blogItem.id) === String(id));
  const relatedBlogs = blogList
    .filter((blogItem) => String(blogItem.id) !== String(id))
    .slice(0, 5);

  if (!blog) {
    return (
      <div className="max-w-4xl flex items-center text-center">
        Blog not Found!
      </div>
    );
  }
  return (
    <div className=" items-center  mt-10  p-10">
      <div className="text-2xl font-bold text-gray-800 text-left">
        <p>{blog.title}</p>
      </div>

      <div className="w-full mx-auto mt-10 mb-10">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Left Side */}
          <div className="w-full md:w-1/2 flex flex-col">
            {/* Image Box */}
            <div className="w-full h-[300px] md:h-[400px] overflow-hidden rounded-lg">
              <img src={blog.image} className="w-full h-full object-cover" />
            </div>

            {/* Bottom Section */}
            <div className="mt-4">
              {/* Buttons */}
              <div className="flex gap-4 mb-3">
                <button className="bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600">
                  👍 Like
                </button>
                <button className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600">
                  👎 Dislike
                </button>
              </div>

              {/* Comment */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Write a comment..."
                  className="flex-1 border rounded px-3 py-2 outline-none"
                />
                <button className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600">
                  Send
                </button>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="w-full md:w-1/2">
            <h2 className="text-2xl font-bold text-black mb-3">
              {blog.author}
            </h2>

            <p className="text-gray-700 leading-relaxed">{blog.description}</p>
          </div>
        </div>
      </div>
      <div className="text-2xl font-bold text-gray-800 text-left mb-4">
        <p>Related Blogs</p>
      </div>

      <div className="flex overflow-x-auto gap-6 pb-4 flex-nowrap">
        {relatedBlogs.map((blog) => (
          <div
            key={blog.id}
            className="min-w-[250px] flex-shrink-0 transition-all duration-300 transform hover:-translate-y-4 "
          >
            <BlogCard blog={blog} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default BlogDetailsPage;
