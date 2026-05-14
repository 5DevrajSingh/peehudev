import React from "react";
import {useNavigate} from "react-router-dom";
function ServiceCard({ id, name, price, image  }) {
  const navigate = useNavigate();
  return (
    <div
    onClick={() => navigate(`/serviceDetails/${id}`)} 
    className="relative rounded-2xl overflow-hidden group cursor-pointer"
   >
      
      {/* Image */}
      <img
        src={image}
        alt=""
        className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"
        //  onClick={()=>navigate(`/serviceDetails/${id}`)}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition duration-300"></div>

      {/* Text */}
      <div className="absolute bottom-0 left-0 p-5 text-white">
        <h2 className="text-xl font-bold text-white">{name}</h2>
        <p className="text-gray-300 font-semibold text-left">$ {price}</p>
      </div>

    

    </div>
  );
}

export default ServiceCard;