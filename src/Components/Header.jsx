import React, { useState } from "react";
import {
  FaFacebook,
  FaHome,
  FaStore,
  FaUsers,
  FaBell,
  FaFacebookMessenger,
  FaSearch
} from "react-icons/fa";
import { HiOutlineSquares2X2 } from "react-icons/hi2";
import { IoMdAdd } from "react-icons/io";

const iconBtn = "bg-gray-200 p-2.5 rounded-full cursor-pointer text-[18px]";
const navIcon = "text-gray-500 hover:text-black cursor-pointer text-[26px]";


const Header = () => {
  const [active, setActive] = useState("home");
  const menuItems = [
    { id: "home", icon: <FaHome /> },
    { id: "store", icon: <FaStore /> },
    { id: "users", icon: <FaUsers /> },
    { id: "menu", icon: <HiOutlineSquares2X2 /> },
  ]
  return (
    <header className="w-full bg-white shadow-sm px-4 py-2 flex items-center justify-between sticky top-0 z-50">

      {/* Left */}
      <div className="flex items-center gap-3">
        <FaFacebook className="text-blue-600" size={40} />

        <div className="hidden md:flex items-center bg-gray-100 px-3 py-2 rounded-full">
          <FaSearch className="text-gray-500" size={18} />
          <input
            type="text"
            placeholder="Search Facebook"
            className="bg-transparent outline-none ml-2 text-sm w-32"
          />
        </div>
      </div>
      <ul className="flex items-center gap-10">
        {menuItems.map((nav) => (
          <li
            key={nav.id}
            onClick={() => setActive(nav.id)}
            className={`cursor-pointer p-3 rounded-md
        ${active == nav.id
                ? "text-blue-600 border-b-4 border-blue-600 pb-1"
                : "text-gray-500 hover:text-black"
              }`}
          >
            {nav.icon}
          </li>
        ))}
      </ul>


      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 cursor-pointer">
          <img src="../../public/profile.JPG" className="w-9 h-9 rounded-full object-cover" />
          <p className="text-sm font-medium">SAQIB AHMED</p>
        </div>
      </div>
    </header>
  )
}
export default Header;
