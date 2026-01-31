import React from 'react';
import image from '../assets/ChatGPT Image Aug 27, 2025, 02_56_39 AM.png'
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-blue-100 text-white py-10 rounded-tl-[20%] rounded-tr-[20%] h-[70vh]">
      <div className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        
        {/* Logo / About */}
        <div className="text-center itemss-center sm:text-left">        
             <img 
               src={image}
               alt="" className="h-20 w-40 sm:ml-0  m-auto"
               />
          <p className="text-gray-900 text-sm">
            Your one-stop destination for the latest electronics.
          </p>
        </div>

        {/* Quick Links */}
        <div className="text-center sm:text-left">
          <h4 className="text-[20px] bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-3">Quick Links</h4>
          <ul className="text-gray-900 text-sm space-y-4">
            <li className='hover:text-blue-400'><Link to="/">Home</Link></li>
            <li className='hover:text-blue-400'><Link to="/shop">Shop</Link></li>
            <li className='hover:text-blue-400'><Link to="/contact">Contact</Link></li>
            <li className='hover:text-blue-400'><Link to="/about">About</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div className="text-center sm:text-left">
          <h4 className=" text-[20px] bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent  mb-3">Categories</h4>
          <ul className="text-gray-900 text-sm space-y-3 mt-5">
            <li className='hover:text-blue-400'><Link to="/shop">Air Conditioners</Link></li>
            <li className='hover:text-blue-400'><Link to="/shop">Refrigerators</Link></li>
            <li className='hover:text-blue-400'><Link to="/shop">Televisions</Link></li>
            <li className='hover:text-blue-400'><Link to="/shop">Gas Cookers</Link></li>
            <li className='hover:text-blue-400'><Link to="/shop">Washing Machines</Link></li>
            <li className='hover:text-blue-400'><Link to="/shop">Kitchen Appliances</Link></li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="text-center sm:text-left">
          <h4 className="text-[20px] bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent  mb-3">Follow Us</h4>
          <div className="flex justify-center sm:justify-start space-x-4 text-gray-900">
            <FaFacebookF className="hover:text-blue-600 cursor-pointer transition" />
            <FaTwitter className="hover:text-blue-400 cursor-pointer transition" />
            <FaInstagram className="hover:text-pink-500 cursor-pointer transition" />
          </div>
        </div>

      </div>

      {/* Copyright */}
      <p className="text-center text-gray-500 text-sm mt-30">
        © 2025 JAMVACC Electronics. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
