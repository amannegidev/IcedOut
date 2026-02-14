import React from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/products";

const ProductDetails = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <h2 className="text-center text-red-500 mt-10">Product not found!</h2>;
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Link to="/products" className="text-blue-500 underline">
        ⬅ Back to Products
      </Link>
      <div className="mt-6 flex flex-col md:flex-row gap-6">
        <img
          src={product.image}
          alt={product.name}
          className="w-80 h-80 object-cover rounded-lg shadow-lg mx-auto md:mx-0"
        />
        <div>
          <h1 className="text-3xl font-bold mb-3">{product.name}</h1>
          <p className="text-lg text-gray-700 mb-2">₹{product.price}</p>
          <p className="text-gray-600 mb-4">
            {product.description || "No description available."}
          </p>
          <button className="px-6 py-2 bg-green-600 hover:bg-green-700 transition text-white rounded-lg">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
