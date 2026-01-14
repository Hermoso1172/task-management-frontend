// Footer.jsx
import React from "react";
import { FaFacebookF, FaInstagram, FaGoogle, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="mt-10 bg-[#3A4750] p-4 px-10 w-full flex justify-between items-center">
      {/* Left side */}
      <div className="text-white font-bold">@CineRate</div>

      {/* Right side - social icons */}
      <div className="flex gap-4 text-white text-lg">
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
          <FaFacebookF />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
          <FaInstagram />
        </a>
        <a href="https://google.com" target="_blank" rel="noopener noreferrer">
          <FaGoogle />
        </a>
        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
          <FaYoutube />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
