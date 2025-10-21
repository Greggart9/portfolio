"use client";
import React, { useState } from "react";
import { RiHomeLine } from "react-icons/ri";
import { PiBookmarkBold, PiMouseSimple } from "react-icons/pi";
import { FaRegCircleUser } from "react-icons/fa6";
import { IoMdPhotos } from "react-icons/io";
import { HiOutlineSquares2X2 } from "react-icons/hi2";
import { MdOutlinePhoneInTalk } from "react-icons/md";
import { Menu, X } from "lucide-react";
import RotatingTitle from './rotatingTitle';

const MobileMenu = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: "Home", icon: <RiHomeLine size={20} /> },
    { href: "/portfolio", label: "Portfolio", icon: <HiOutlineSquares2X2 size={20} /> },
    { href: "/portfolio-alt", label: "Portfolio Alt", icon: <PiMouseSimple size={20} /> },
    { href: "/gallery", label: "Photos", icon: <IoMdPhotos size={20} /> },
    { href: "/bookmarks", label: "Bookmarks", icon: <PiBookmarkBold size={20} /> },
    { href: "/about", label: "About", icon: <FaRegCircleUser size={20} /> },
    { href: "/contact", label: "Contact", icon: <MdOutlinePhoneInTalk size={20} /> },
  ];

  return (
    <>

      <div className="flex items-center justify-between py-4 px-12 star-bg ">
            <div className="flex items-center gap-4">
              <img
                src="/image/pfp.png"
                alt="Profile"
                className="rounded-full w-12 h-12 object-cover"
              />
              <div>
                <RotatingTitle />
              </div>
            </div>

            {/* Toggle button */}
            <div className="md:hidden text-white flex justify-end p-4">
                <button onClick={() => setOpen(!open)}>{open ? <X size={26} /> : <Menu size={26} />}</button>
            </div>
      </div>
 

      {/* Fullscreen menu */}
      {open && (
        <div className="fixed inset-0 star-bg rounded-b-2xl text-white p-10 flex flex-col">
          

          {/* Navigation */}
          <nav className="flex flex-col gap-4 text-gray-300 font-medium">
            {links.map(({ href, label, icon }) => (
              <a
                key={href}
                href={href}
                className="flex items-center gap-3 hover:text-white py-1 "
                onClick={() => setOpen(false)}
              >
                {icon}
                <span>{label}</span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
};

export default MobileMenu;
