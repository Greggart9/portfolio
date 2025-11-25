import React from 'react'
import { IoLogoInstagram } from "react-icons/io";
import { FaSpotify } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaUpwork } from "react-icons/fa6";
import { GiStarShuriken } from "react-icons/gi";
import { AiOutlineLinkedin } from "react-icons/ai";

const Social = () => {
  return (
    <div>
        {/* Social icons */}
                <div className=" flex justify-center md:justify-start">
                  <a
                    href="https://www.upwork.com/freelancers/~01f4206c2db39023fa"
                    target="_blank"
                    className=" hover:text-white  py-2 px-8 rounded"
                  >
                    <FaUpwork className='text-blue-700' size={20} />   
                  </a>
                  <a
                    href="https://linkedin.com/in/oluwadamilare-ogundare-89aa75246"
                    target="_blank"
                    className=" hover:text-white  py-2 px-8 rounded"
                  >
                    <AiOutlineLinkedin className='text-blue-700' size={20} />
                  </a>
                  <a
                    href="https://contra.com/oluwadamilare_ogundare_evytuaxa/work"
                    target="_blank"
                    className=" hover:text-white py-2 px-8 rounded"
                  >
                    <GiStarShuriken className='text-blue-700' size={20} />
                  </a>
                </div>
    </div>
  )
}

export default Social