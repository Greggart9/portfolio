import React from 'react'
import { IoLogoInstagram } from "react-icons/io";
import { FaSpotify } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Social = () => {
  return (
    <div>
        {/* Social icons */}
                <div className=" flex justify-center md:justify-start">
                  <a
                    href="https://www.instagram.com/damilar.e/"
                    target="_blank"
                    className=" hover:text-white  py-2 px-8 rounded"
                  >
                    <IoLogoInstagram className='text-blue-700' size={20} />   
                  </a>
                  <a
                    href="https://open.spotify.com/user/wij1xqrzvcaf03gdnjllt55ec?si=0a9af98b5667433b"
                    target="_blank"
                    className=" hover:text-white  py-2 px-8 rounded"
                  >
                    <FaSpotify className='text-blue-700' size={20} />
                  </a>
                  <a
                    href="https://x.com/Oluwad_amilare"
                    target="_blank"
                    className=" hover:text-white py-2 px-8 rounded"
                  >
                    <FaXTwitter className='text-blue-700' size={20} />
                  </a>
                </div>
    </div>
  )
}

export default Social