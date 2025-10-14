import React from 'react'
import { RiHomeLine } from "react-icons/ri";
import { PiBookmarkBold } from "react-icons/pi";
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
        <PiBookmarkBold size={20} className="inline  flex-shrink-0 mr-2" />
        <p>Portfolio</p>
        </a>
        
        <a href="/portfolio-alt" className="hover:text-white p-2 rounded">Portfolio Alt</a>
        <a href="/photo" className="hover:text-white p-2 rounded">Photos</a>

        {/* Bookmark */}
        <a href="/bookmarks" className="hover:text-white flex items-center text-center p-2 rounded">
        <PiBookmarkBold size={20} className="inline flex-shrink-0 mr-2" />
        <p>Bookmarks</p>
        </a>

        <a href="/about" className="hover:text-white p-2 rounded">About</a>
        <a href="/contact" className="hover:text-white p-2 rounded">Contact</a>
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