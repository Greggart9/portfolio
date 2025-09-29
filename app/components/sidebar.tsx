import React from 'react'
import RotatingTitle from './rotatingTitle';

const sidebar = () => {
   return (
     <aside className="h-screen w-84 bg-blue-900 text-white flex flex-col pl-16 pt-16 p-4">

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
      <nav className="flex flex-col mt-16 gap-2">
        <a href="/" className="hover:bg-gray-700 p-2 rounded">Home</a>
        <a href="/portfolio" className="hover:bg-gray-700 p-2 rounded">Portfolio</a>
        <a href="/portfolio-alt" className="hover:bg-gray-700 p-2 rounded">Portfolio Alt</a>
        <a href="/photo" className="hover:bg-gray-700 p-2 rounded">Photos</a>
        <a href="/about" className="hover:bg-gray-700 p-2 rounded">About</a>
        <a href="/contact" className="hover:bg-gray-700 p-2 rounded">Contact</a>
      </nav>



      {/* BOTTOM */}
      <div className='flex mt-25 items-center gap-4 mb-8'>
        <img
          src="/image/img.png"
          alt="My Profile"
          width={50}
          height={50}
          className="rounded-full object-cover"
        />
        <span>
          <h2 className="text-l font-bold">path 2025</h2>
          <p>by <span className='font-bold'>Greggart9</span></p>
        </span>
      </div>
    </aside>
  );
}

export default sidebar;