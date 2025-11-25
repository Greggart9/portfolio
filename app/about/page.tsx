import React from "react";
import Image from "next/image";
import Social from "../components/social";

const page = () => {
  return (
    <div className="w-full flex flex-col xl:grid xl:grid-cols-[40%_60%] bg-[#0a0f1c] overflow-hidden p-5">
      {/* LEFT COLUMN */}
      <div className="w-full h-auto xl:h-screen px-5 py-8 overflow-visible xl:overflow-y-auto">
        <Image
          src="/image/pfp.png"
          alt="Profile picture"
          width={800}
          height={800}
          className="rounded-2xl object-cover"
        />

        <div className="mt-6 text-left">
          <p className="text-gray-400 text-sm">Who I am?</p>
          <h1 className="text-2xl font-bold text-white">Greggart9</h1>
          <p className="text-gray-300 xl:max-w-sm leading-8 mt-4">
            Greggart9  is originally from Nigeria, I am not just a Web developer but
            also a Designer and Creative thinker. With a background in building
            websites, I blend functionality with modern design. After exploring different tools
            and platforms, I found my niche in WordPress and Frontend
            technologies, crafting responsive websites that tell a story. Away
            from the screen, I enjoy exploring new tech trends, dabbling in
            graphic design, and finding inspiration in everyday life — always
            chasing fresh ideas to bring into my work.
          </p>
        </div>

        {/* Social icons */}
        <div className="mt-10 mb-1 items-center ml-1 flex">
           <Social />
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div className="w-full px-5 sm:px-10 py-10 border-t border-gray-700 xl:border-none overflow-visible xl:overflow-y-auto h-auto xl:h-screen xl:mt-0">
        <h2 className="text-xl text-white font-bold leading-relaxed">
          Full-Stack Creative | Web Developer, Illustrator & Virtual
          Assistant
        </h2>
        <p className="mt-4 text-gray-300 text-lg leading-relaxed">
          I’m a versatile freelancer with a unique blend of technical and
          creative skills. On one hand, I design and develop modern, responsive
          websites using React,Tailwind CSS and Next.js. On the
          other, I create eye-catching graphics, illustrations, and NFT designs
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
            <li>Web Development (React, Next.js, Tailwind CSS, JS)</li>
            <li>WordPress / Elementor</li>
            <li>Graphic Design</li>
            <li>NFT Art & Vector Illustration</li>
            <li>Social Media Graphics</li>
            <li>Virtual Assistance</li>
          </ul>

          <h3 className="font-semibold mt-4 text-white ">Tools:</h3>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-gray-300">
            <li>Adobe Illustrator</li>
            <li>Adobe Photoshop</li>
            <li>Elementor</li>
            <li>VScode</li>
            <li>Canva</li>
            <li>Figma</li>
            <li>Affinity</li>
            <li>Github</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default page;
