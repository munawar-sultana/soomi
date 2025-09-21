import React from "react";

const Contact: React.FC = () => {
  return (
    <div className="text-center p-8">
      <img
        src="/tylor3.jpeg"
        alt="Contact Tailor Shop"
        className="w-full h-64 object-cover rounded-xl shadow"
      />
      <h1 className="text-3xl font-bold mt-6">Contact Us</h1>
      <p className="mt-2 text-gray-600">We’d love to hear from you. Book your appointment today!</p>

      <form className="mt-6 space-y-4 max-w-md mx-auto">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border rounded px-3 py-2"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border rounded px-3 py-2"
        />
        <textarea
          placeholder="Message"
          className="w-full border rounded px-3 py-2"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Send
        </button>
      </form>

      <nav className="mt-6 space-x-6 text-blue-600">
        <a href="/" className="hover:underline">Home</a>
        <a href="/about" className="hover:underline">About</a>
        <a href="/contact" className="hover:underline">Contact</a>
      </nav>
    </div>
  );
};

export default Contact;
