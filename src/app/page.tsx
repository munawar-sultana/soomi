import React from "react";

const Home: React.FC = () => {
  return (
    <div className="text-center p-8">
      <img
        src="/taylor1.jpeg"
        alt="Tailor Shop"
        className="w-full h-64 object-cover rounded-xl shadow"
      />
      <h1 className="text-3xl font-bold mt-6">Welcome to Elegant Tailor Shop</h1>
      <p className="mt-2 text-gray-600">Custom stitching, perfect fitting & style.</p>

      <nav className="mt-6 space-x-6 text-blue-600">
        <a href="/" className="hover:underline">Home</a>
        <a href="/about" className="hover:underline">About</a>
        <a href="/contact" className="hover:underline">Contact</a>
      </nav>
    </div>
  );
};

export default Home;
