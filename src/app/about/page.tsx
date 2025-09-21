import React from "react";

const About: React.FC = () => {
  return (
    <div className="text-center p-8">
      <img
        src="/tylor2.jpeg"
        alt="About Tailor Shop"
        className="w-50 h-70 object-cover rounded-xl shadow"
      />
      <h1 className="text-3xl font-bold mt-6">About Us</h1>
      <p className="mt-2 text-gray-600">
        At Elegant Tailor Shop, we specialize in custom-made dresses and suits
        with top-quality fabrics and perfect fitting.
      </p>

      <nav className="mt-6 space-x-6 text-blue-600">
        <a href="/" className="hover:underline">Home</a>
        <a href="/about" className="hover:underline">About</a>
        <a href="/contact" className="hover:underline">Contact</a>
      </nav>
    </div>
  );
};

export default About;
