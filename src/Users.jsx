import React from "react";
import dummyData from "./Data";
const Users = () => {
  return (
    <>
      {dummyData.map((items) => (
        <div key={items.id} className="flex gap-3  mb-4">
          <img
            src={items.image}
            className="w-[60px] object-contain"
            alt={items.name}
          />
          <div className="w-full">
            <h1 className="font-bold text-2xl">{items.name}</h1>
            <div className="flex justify-between">
              <p className="font-semibold text-grey">{items.role}</p>
              <p className="font-semibold text-grey">{items.time}</p>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default Users;
