import React from 'react'

import service1 from "../assets/service1.webp";
import service2 from "../assets/service2.webp";
import service3 from "../assets/service3.webp";
import { useNavigate, useParams,  } from 'react-router-dom';


const cars = [
  {
    "id": "1",
    "name": "FREED/Normal",
    "price": "37,000",
    "image": service1
  },
  {
    "id": "2",
    "name": "WISH/Normal",
    "price": "37,000",
    "image": service2
  },
  {
    "id": "3",
    "name": "VEZEL/Normal",
    "price": "37,000",
    "image": service3
  },
  {
    "id": "4",
    "name": "COROLLA/Normal",
    "price": "37,000",
    "image": service1
  },
  {
    "id": "5",
    "name": "NWGN CUSTOM/Normal",
    "price": "37,000",
    "image": service3
  },
  {
    "id": "6",
    "name": "STEPWAGON/Normal",
    "price": "37,000",
    "image": service2
  },


]
function ServiceDetailsPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const product = cars.find((item)=> String(item.id) === String(id));
    const relatedProduct = cars.filter((item)=> String(item.id) !== String(id)).slice(0, 5);

    if(!product){
        return <h2 className="text-center mt-10">Product Not Found</h2>;
    }
    
   return (
    <section className="bg-gray-100 w-full py-10 mt-10">

      {/* Heading */}
      <div className="text-center mt-10 font-bold">
        <h1 className="text-3xl text-left max-w-6xl p-5 mx-auto ">Product Details</h1>
      </div>

      {/* Main Product */}
      <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-8">

        <div>
          <img src={product.image} className="w-full rounded-lg" />
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-4">{product.name}</h2>
          <p className="text-xl text-green-600 mb-4">$ {product.price}</p>

          <p className="text-gray-600 mb-6">
            High quality vehicle with premium features and excellent performance.
          </p>

          <button className="bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600">
            Buy Now
          </button>
        </div>

      </div>

      {/* Related Products */}
      <div className="max-w-6xl mx-auto px-6 mt-10">
        <h2 className="font-bold text-2xl mb-4">Related Products</h2>

        <div className="flex gap-6 overflow-x-auto pb-4">
          {relatedProduct.map((item, index) => (
            <div
              key={`${item.id}-${index}`}   // ✅ fix duplicate key issue
              className="min-w-[250px] bg-white rounded shadow hover:shadow-lg transition"
            >
              <img
                src={item.image}
                className="w-full h-40 object-cover rounded-t"
              />

              <div className="p-4">
                <h3 className="text-lg font-bold">{item.name}</h3>
                <p className="text-gray-600 mb-2">$ {item.price}</p>

                <button
                  onClick={() => navigate(`/serviceDetails/${item.id}`)}
                  className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                >
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}

export default ServiceDetailsPage