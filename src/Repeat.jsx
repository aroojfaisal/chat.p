import React from "react";

import { FaSearch } from "react-icons/fa";
import Users from "./Users";
import Data from "./Data";

const Repeat = () => {
  return (
    <>
      <div className="">
        <div className="flex items-center justify-between rounded-t-[10px] mt-5 p-3 bg-gradient-to-r w-[40%] mx-auto px-[2rem] from-gray-500 to-pink-500 text-white ">
          <h1 className="font-bold p-2 text-5xl">chat</h1>
          <FaSearch className="text-3xl cursor-pointer" />
        </div>
        <div className="p-3 my-3 w-[40%] bg-gradient-to-r from-gray-500 to-pink-500 mx-auto px-[2rem]">
          <Users />
          <Users />
          <Users />
        </div>
      </div>
    </>
  );
};

export default Repeat;
