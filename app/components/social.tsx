import React from 'react'
import { FaApple } from "react-icons/fa";
import { FaSpotify } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Social = () => {
  return (
    <div>
        {/* Social icons */}
                <div className=" flex  justify-center md:justify-start">
                  <a
                    href="https://apple.com"
                    target="_blank"
                    className=" hover:text-white outline-1 outline-blue-700 py-2 px-8 rounded"
                  >
                    <FaApple className='text-blue-700' size={20} />   
                  </a>
                  <a
                    href="https://spotify.com"
                    target="_blank"
                    className=" hover:text-white outline-1 outline-blue-700   py-2 px-8 rounded"
                  >
                    <FaSpotify className='text-blue-700' size={20} />
                  </a>
                  <a
                    href="https://x.com"
                    target="_blank"
                    className=" hover:text-white outline-1 outline-blue-700 py-2 px-8 rounded"
                  >
                    <FaXTwitter className='text-blue-700' size={20} />
                  </a>
                </div>
    </div>
  )
}

export default Social