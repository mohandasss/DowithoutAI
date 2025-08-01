import React from "react";
import { FaUsers, FaHandsHelping, FaWallet } from "react-icons/fa";
import { MdTouchApp } from "react-icons/md";
const Local = () => {
  return (
    <div className="h-[400px] bg-sky-100">
      <div className="flex mx-56 justify-between p-28 ">
        <div className=" flex flex-col py-10 ">
          <h1 className="text-5xl font-bold font-mono">Helping Local</h1>
          <h1 className="text-5xl font-bold font-mono text-green-500">
            Buesnies Revenvent Itself
          </h1>
          <p className="text-gray-400">
            We reached here with our harfwork and dedication
          </p>
        </div>
        <div className="grid grid-cols-2 gap-16">
          <div className="flex items-center gap-4">
            <FaUsers color="green" size={40} />
            <div>
              <h1 className="text-3xl">2,245,341</h1>
              <h1 className="text-gray-400">Member</h1>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <FaHandsHelping color="green" size={40} />
            <div>
              <h1 className="text-3xl">46,328</h1>
              <h1 className="text-gray-400">Clubs</h1>
            </div>
          </div><div className="flex items-center gap-4">
            <FaWallet color="green" size={40} />
            <div>
              <h1 className="text-3xl">828,867</h1>
              <h1 className="text-gray-400">Event Booking</h1>
            </div>
          </div><div className="flex items-center gap-4">
            <MdTouchApp color="green" size={40} />
            <div>
              <h1 className="text-3xl">1,926,436</h1>
              <h1 className="text-gray-400">Member</h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Local;
