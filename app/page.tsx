"use client";

import Sidebar from "./components/sidebar";
import Image from "next/image";
import { FaApple } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaSpotify } from "react-icons/fa";
import portfolioData from "./data/portfolioData";
import PortfolioCard from "./components/portfolioCard";
import { use } from "react";
import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import PortfolioDetail from "./components/portfolioDetail";
import BookmarkCard from "./components/bookmarkCard";
import bookmarkData from "./data/bookmarkData";


export default function HomePage() {

  const recentProjects = portfolioData.slice(0, 6);
  const recentBookmarks = bookmarkData.slice(0, 5);


  type Project = typeof portfolioData[number];
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  return (
    <>
        <div className="h-screen grid md:grid-cols-[27%_73%] bg-[#0a0f1c] overflow-hidden p-6">
              {/* LEFT COLUMN */}
              <div className="overflow-y-auto flex flex-col mt-10 items-center border-r-1 pr-4 border-gray-700">
                <Image
                  src="/image/pfp.png"
                  alt="Profile picture"
                  width={250}
                  height={800}
                  className="rounded-2xl object-cover"
                />
        
                <div className="mt-6 text-center px-5 md:text-left">
                  <p className="text-gray-400 text-xs">Howdy! I'm Greggart9</p>
                  <h1 className="text-xl font-bold text-white">Greggart9</h1>
                  <p className="text-gray-300 max-w-sm leading-8 mt-4">
                      I'm an independent product designer with over a decade of experience
                       creating engaging app interfaces as a digital wanderer on the internet.
                  </p>
                </div>
        
                {/* Social icons */}
                <div className=" flex mt-25 gap-4 justify-center md:justify-start">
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
        

              {/* RIGHT COLUMN */}
              <div className=" py-8 overflow-y-auto">


                   {/* Portfolio Grid */}
              <div className="px-10">

                <h2 className="text-xl font-bold text-white mb-1">Recent Projects</h2>
                <p className="text-white mb-6 text-sm font-normal">Take a look at the stuff I've been working on recently. I'm editable from the template options</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                      {recentProjects.map((project) => (
                        <PortfolioCard key={project.id} {...project} onClick={() => setActiveProject(project)} />
                      ))}
                    </div>
                    {/* Expanded Detail Modal */}
                    <AnimatePresence>
                      {activeProject && (
                        <PortfolioDetail
                          project={activeProject}
                          onClose={() => setActiveProject(null)}
                        />
                      )}
                    </AnimatePresence>
              </div>
               
               {/* Recent Blogs */}
              <div className="border-t border-gray-700 mt-16 pt-14">
                <section className="">
                <h2 className="text-xl px-12 font-bold text-white mb-1">Recent Bookmarks</h2>
                <p className="text-white px-12 text-sm mb-6 font-normal">I enjoy browsing miscellaneous content on the internet that I believe would also appeal to my followers.</p>
                  {recentBookmarks.map((item, i) => (
                    <BookmarkCard key={i} {...item} />
                  ))}
                </section>
              </div>



                </div>
            </div>
    </>
  );
}