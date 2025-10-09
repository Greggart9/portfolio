import React from "react";
import Image from "next/image";
import { FaApple } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaSpotify } from "react-icons/fa";

const page = () => {
  return (
    <div className="h-screen grid md:grid-cols-[40%_60%] bg-[#0a0f1c] overflow-hidden p-10">
      {/* LEFT COLUMN */}
      <div className="overflow-y-auto">
        <Image
          src="/image/pfp.png"
          alt="Profile picture"
          width={400}
          height={800}
          className="rounded-2xl object-cover"
        />

        <div className="mt-6 text-center md:text-left">
          <p className="text-gray-400 text-sm">Who I am?</p>
          <h1 className="text-2xl font-bold text-white">Greggart9</h1>
          <p className="text-gray-300 max-w-sm leading-8 mt-4">
            Originally from Nigeria, Greggart9 is not just a web developer but
            also a designer and creative thinker. With a background in building
            websites for ministries, businesses, and individuals, he blends
            functionality with modern design. After exploring different tools
            and platforms, he found his niche in WordPress and frontend
            technologies, crafting responsive websites that tell a story. Away
            from the screen, he enjoys exploring new tech trends, dabbling in
            graphic design, and finding inspiration in everyday life — always
            chasing fresh ideas to bring into his work.
          </p>
        </div>

        {/* Social icons */}
        <div className=" flex mt-6 gap-7 justify-center md:justify-start">
          <a
            href="https://apple.com"
            target="_blank"
            className="text-red-600 hover:text-white bg-blue-100 py-2 px-8 rounded"
          >
            <FaApple size={20} />   
          </a>
          <a
            href="https://spotify.com"
            target="_blank"
            className="text-green-400 hover:text-white  bg-blue-100 py-2 px-8 rounded"
          >
            <FaSpotify size={20} />
          </a>
          <a
            href="https://x.com/Oluwad_amilare"
            target="_blank"
            className="text-black hover:text-white  bg-blue-100 py-2 px-8 rounded"
          >
            <FaXTwitter size={20} />
          </a>
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div className="px-10 py-8 overflow-y-auto">
        <h2 className="text-xl text-white font-bold leading-relaxed">
          Full-Stack Creative | Web Developer, Graphic Designer & Virtual
          Assistant
        </h2>
        <p className="mt-4 text-gray-300 text-lg leading-relaxed">
          I’m a versatile freelancer with a unique blend of technical and
          creative skills. On one hand, I design and develop modern, responsive
          websites using HTML, CSS, JavaScript, React, and Node.js. On the
          other, I create eye-catching graphics, vector art, and NFT designs
          that give brands a strong visual identity.
          <br />
          <br />
          In addition, I offer virtual assistant support, helping clients stay
          organized and productive with reliable day-to-day assistance.
          <br />
          <br />
          Whether you need a sleek website, engaging graphics, or dependable
          admin support, I bring professionalism, attention to detail, and
          creativity to every project. My goal is simple: to make your ideas
          stand out and your work easier.
        </p>

        <div className="p-4 bg-gray-800 rounded-lg mt-6">
          <h3 className="font-semibold text-white ">Skills to Add:</h3>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-gray-300">
            <li>Web Development (React, Next.js, Node.js, HTML, CSS, JS)</li>
            <li>WordPress / Elementor</li>
            <li>Graphic Design (Canva, Illustrator, Figma)</li>
            <li>NFT Art & Vector Illustration</li>
            <li>Social Media Graphics</li>
            <li>Virtual Assistance</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default page;
