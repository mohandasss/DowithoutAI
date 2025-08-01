import React from "react";
import icon from "../assets/icon.png";
const Navbar = () => {
  return (
    <div>
      <div className="w-full bg-black h-16 flex px-10 justify-between  ">
        <div className="flex  items-center  gap-2">
          <img src={icon} className="w-9  " alt="" />
          <h1 className="text-white text-bold text-2xl font-mono">Nextcent</h1>
        </div>
        <div className="flex text-white gap-6 items-center ">
          <h3>Home</h3>
          <h3>Service</h3>
          <h3>Feature</h3>
          <h3>Product</h3>
          <h3>Testimonial</h3>
          <h3>FAQ</h3>
        </div>

        <div className="flex gap-2 items-center">
          <button className="text-white px-4 py-2 rounded-lg hover:bg-white hover:text-black transition">
            Login
          </button>
          <button className="bg-white text-black px-4 py-2 rounded-lg hover:bg-gray-200 transition">
            Signup
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
