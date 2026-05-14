import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import About from "./pages/About";
import Services from "./pages/Services";
import Blogs from "./pages/Blogs";
import ServiceDetailsPage from "./pages/ServiceDetailsPage";
import BlogDetailsPage from "./pages/BlogDetailsPage";
import AddBlog from "./pages/AddBlog";
import ScrollToTop from "./components/ScrollToTop";
import WhyUs from "./pages/WhyUs";
import ContactUs from "./pages/ContactUs";

function App() {
  return (
    <BrowserRouter>
    <ScrollToTop/>
      <Navbar />

      <div className="w-full">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About/>} />
          <Route path="/services" element={<Services/>} />
          <Route path="/blogs" element={<Blogs/>} />
          <Route path="/serviceDetails/:id" element={<ServiceDetailsPage/>}/>
          <Route path="/blogDetalPage/:id" element={<BlogDetailsPage/>}/>
          <Route path="/addBlog" element={<AddBlog/>}/>
          <Route path="/why-us" element={<WhyUs/>}/>
          <Route path="/contact-us" element={<ContactUs/>}/>
        </Routes>
      </div>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;