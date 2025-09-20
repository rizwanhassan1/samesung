"use client";

import React from "react";

const HomePage = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-blue-900 text-white py-4 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6">
          <h1 className="text-2xl font-bold">Samsung Mobile Store</h1>
          <nav>
            <ul className="flex gap-6">
              <li className="hover:text-gray-300 cursor-pointer">Home</li>
              <li className="hover:text-gray-300 cursor-pointer">Products</li>
              <li className="hover:text-gray-300 cursor-pointer">Contact</li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Welcome to Samsung Online Mobile Store
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Discover the latest Samsung Galaxy smartphones at unbeatable prices.
          </p>
          <button className="bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-800">
            Shop Now
          </button>
        </div>
      </section>

      {/* Products Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
          Featured Mobiles
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: "Samsung Galaxy S24 Ultra", price: "$1199", img: "/s24.jpg" },
            { name: "Samsung Galaxy Z Fold 5", price: "$1799", img: "/zf.jpg" },
            { name: "Samsung Galaxy A54", price: "$449", img: "a54.jpg" },
          ].map((product, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-lg overflow-hidden hover:scale-105 transform transition duration-300"
            >
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-60 object-cover"
              />
              <div className="p-4 text-center">
                <h4 className="text-lg font-semibold">{product.name}</h4>
                <p className="text-gray-600">{product.price}</p>
                <button className="mt-4 bg-blue-700 text-white px-4 py-2 rounded-md hover:bg-blue-800">
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-6 text-center">
        <p>&copy; {new Date().getFullYear()} Samsung Mobile Store. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;
