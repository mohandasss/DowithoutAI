import React from "react";
import { HiUsers } from "react-icons/hi"; // Group/People icon
import { MdBusiness } from "react-icons/md"; // Building/Company icon

const Manage = () => {
  return (
    <div className="h-[450px] mt-20">
      <div className="flex flex-col gap-4 items-center">
        <h1 className="text-4xl font-mono ">
          Manage your entire couminuity in a single system
        </h1>
        <p className="text-gray-400">Who is Nextcent suitable for ?</p>
      </div>
      <div className="flex justify-evenly mx-10 my-10">
        <div className="w-[300px] h-[250px] rounded-lg bg-gray-200 flex flex-col items-center  ">
          <div className="text-4xl my-6 bg-green-400 p-2 rounded-full">
            <HiUsers />
          </div>

          <h1 className="text-2xl p-2">Membership Organizatios</h1>
          <p className="p-2 text-gray-500">
            Our membership management software provides full automation of
            membership renewals and payments
          </p>
        </div>
        <div className="w-[300px] h-[250px] rounded-lg bg-gray-200 flex flex-col items-center  ">
          <div className="text-4xl  bg-green-400 p-2 rounded-full my-6">
            <MdBusiness />
          </div>

          <h1 className="text-2xl p-2">National Associations</h1>
          <p className="p-2 text-gray-500">
            Our membership management software provides full automation of
            membership renewals and payments
          </p>
        </div>
        <div className="w-[300px] h-[250px] rounded-lg bg-gray-200 flex flex-col items-center  ">
          <div className="text-4xl  bg-green-400 p-2 rounded-full my-6">
            <HiUsers />
          </div>

          <h1 className="text-2xl p-2">Clubs and Groups</h1>
          <p className="p-2 text-gray-500">
            Our membership management software provides full automation of
            membership renewals and payments
          </p>
        </div>
      </div>
    </div>
  );
};

export default Manage;
