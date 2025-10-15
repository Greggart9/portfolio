import React from 'react'
import { RiHomeLine } from "react-icons/ri";
import { PiBookmarkBold } from "react-icons/pi";
import { FaRegCircleUser } from "react-icons/fa6";
import { LiaPhoneSquareSolid } from "react-icons/lia";
import { IoMdPhotos } from "react-icons/io";
import { HiOutlineSquares2X2 } from "react-icons/hi2";
import { PiMouseSimple } from "react-icons/pi";
import RotatingTitle from './rotatingTitle';

const sidebar = () => {
   return (
     <aside className="h-screen w-84 star-bg text-white flex flex-col pl-16 pt-16 p-4">

      {/* PROFILE */}
      <div className='flex items-center gap-4 mb-8'>
        <img
          src="/image/pfp.png"
          alt="My Profile"
          width={70}
          height={70}
          className="rounded-full object-cover"
        />
        <span>
          <h2 className="text-center text-l font-bold">Greggart9</h2>
          <RotatingTitle />
        </span>
      </div>

      {/* NAVIGATION */}
      <nav className="flex flex-col text-sm font-semibold text-gray-400 mt-8 gap-2">
        <a href="/" className="hover:text-white flex items-center text-center p-2 rounded ">
          <RiHomeLine size={20} className="inline flex-shrink-0 mr-2" />
          <p>Home</p>
        </a>

        <a href="/portfolio" className="hover:text-white flex items-center text-center p-2 rounded">
          <HiOutlineSquares2X2 size={20} className="inline  flex-shrink-0 mr-2" />
          <p>Portfolio</p>
        </a>
         
        {/* Portfolio Alt */}
        <a href="/portfolio-alt" className="hover:text-white flex items-center text-center p-2 rounded">
          <PiMouseSimple size={20} className="inline  flex-shrink-0 mr-2" />
          <p>Portfolio Alt</p>
        </a>

        {/* Gallery */}
        <a href="/gallery" className="hover:text-white flex items-center text-center p-2 rounded">
          <IoMdPhotos size={20} className="inline  flex-shrink-0 mr-2" />
          <p>Gallery</p>
        </a>

        {/* Bookmark */}
        <a href="/bookmarks" className="hover:text-white flex items-center text-center p-2 rounded">
        <PiBookmarkBold size={20} className="inline flex-shrink-0 mr-2" />
        <p>Bookmarks</p>
        </a>

        {/* About */}
        <a href="/about" className="hover:text-white flex items-center text-center p-2 rounded">
          <FaRegCircleUser size={20} className="inline  flex-shrink-0 mr-2" />
          <p>About</p>
        </a>
        
        {/* Contact */}
        <a href="/contact" className="hover:text-white flex items-center text-center p-2 rounded">
          <LiaPhoneSquareSolid size={20} className="inline  flex-shrink-0 mr-2" />
          <p>Contact</p>
        </a>
      </nav>



      {/* BOTTOM */}
      <div className='flex mt-32  items-center gap-4 mb-8'>
        <img
          src="/image/img.png"
          alt="My Profile"
          width={50}
          height={50}
          className="rounded-full object-cover"
        />
        <span>
          <p className="text-xm font-bold">path 2025</p>
          <p>by <span className='font-bold text-xm'>Greggart9</span></p>
        </span>
      </div>
    </aside>
  );
}

export default sidebar;