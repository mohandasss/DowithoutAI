import React from "react";

import { FaGoogle, FaApple, FaFacebook, FaAmazon, FaMicrosoft, FaTwitter, FaInstagram } from "react-icons/fa";


const Ourclients = () => {
  return (
    <div className="h-[200px] bg-white mt-6">
      <div className="flex  justify-center p-4">
        <h1 className="text-5xl font-bold text-gray-600">Our clients</h1>
      </div>
      <div className="flex  justify-center">
        <p>We have been working with some Fortune 500+ clients</p>
      </div>
      <div className="text-gray-600 text-5xl flex justify-evenly py-16">
        <FaApple/>
        <FaGoogle/>
        <FaFacebook/>
        <FaAmazon/>
        <FaMicrosoft/>
        <FaTwitter/>
        <FaInstagram/>
      </div>
    </div>
  );
};

export default Ourclients;
