import React from "react";
import frame from "../assets/frame.jpeg";
import mid from "../assets/mid.jpeg"
import chat from "../assets/chat.jpeg"
const Herosection = () => {
  return (
    <div className="h-[600px] bg-gray-200">
      <div className="flex justify-between p-32">
        <div>
          <h1 className="font-mono text-gray-600 font-bold text-5xl">Lessons and Insights</h1>
          <h1 className="font-mono text-green-500 font-bold text-7xl">from 8 years</h1>
          <p className="py-2 text-gray-400">Where to grow bussiness as a photographer site or social media?</p>
          <button className="my-9 px-4 py-2.5 rounded-md text-xl text-white bg-green-500">Register</button>
        </div>
        <div className="flex gap-8">
          <img className="w-72 rounded-xl" src={frame} alt="" />
            <img className="w-72 rounded-xl" src={mid} alt="" />
        <img className="w-72 rounded-xl" src={chat} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Herosection;
