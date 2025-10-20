import React from 'react'
import { FaApple } from "react-icons/fa";
import { FaSpotify } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Social = () => {
  return (
    <div>
        {/* Social icons */}
                <div className=" flex gap-7  justify-center md:justify-start">
                  <a
                    href="https://apple.com"
                    target="_blank"
                    className="text-red-600 hover:text-white bg-blue-100 py-2 px-6 rounded"
                  >
                    <FaApple size={20} />   
                  </a>
                  <a
                    href="https://spotify.com"
                    target="_blank"
                    className="text-green-400 hover:text-white  bg-blue-100 py-2 px-6 rounded"
                  >
                    <FaSpotify size={20} />
                  </a>
                  <a
                    href="https://x.com"
                    target="_blank"
                    className="text-black hover:text-white  bg-blue-100 py-2 px-6 rounded"
                  >
                    <FaXTwitter size={20} />
                  </a>
                </div>
    </div>
  )
}

export default Social