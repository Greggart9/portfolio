"use client";

import Image from "next/image";
import portfolioData from "./data/portfolioData";
import PortfolioCard from "./components/portfolioCard";
import Social from "./components/social";
import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import PortfolioDetail from "./components/portfolioDetail";
import BookmarkCard from "./components/bookmarkCard";
import bookmarkData from "./data/bookmarkData";
import TypingIntro from "./components/typingIntro";


export default function HomePage() {

  const recentProjects = portfolioData.slice(-6);
  const recentBookmarks = bookmarkData.slice(-5);


  type Project = typeof portfolioData[number];
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  return (
    <>
        <div className="w-full flex flex-col xl:grid xl:grid-cols-[27%_73%] bg-[#0a0f1c] xl:h-screen h-auto overflow-y-auto py-10 p-3 sm:p-6">

              {/* LEFT COLUMN */}
              <div className="w-full flex flex-col items-center xl:h-screen h-auto xl:overflow-y-auto xl:border-r-1 pr-4 border-gray-700">
                <Image
                  src="/image/profile.jpg"
                  alt="Profile picture"
                  width={600}
                  height={500}
                  className="rounded-2xl object-cover"
                />
        
              <div className="mt-6 sm:px-8 xl:px-1 text-left">
                  <p className="text-gray-400 text-xs">Howdy! I'm Greggart9</p>
                  <TypingIntro />
                  <p className="text-gray-300 xl:max-w-sm leading-8 mt-4">
                    I’m a Frontend Developer, Artist, and Graphics Designer with a passion
                     for transforming ideas into visually striking and functional experiences. 
                     As a Freelancer, I collaborate with clients to bring their visions to life
                      through creative design, thoughtful code, and artistic expression. 
                      Whether I’m illustrating a concept, designing a brand, or building 
                      a responsive website, my goal is always to craft work that inspires,
                       engages, and leaves a lasting impression.
                  </p>
                </div>
        
                {/* Social icons */}
                <div className="mt-10 mb-2 flex justify-center">
                  <Social />
                </div>
              </div>
        

              {/* RIGHT COLUMN */}
              <div className="py-8 xl:overflow-y-auto overflow-visible xl:h-screen h-auto">

                   {/* Portfolio Grid */}
              <div className="sm:px-10 border-t border-gray-700 pt-14 xl:border-none">

                <h2 className="text-xl font-bold text-white mb-1">Recent Projects</h2>
                <p className="text-white mb-6 text-sm font-normal">Take a look at the stuff I've been working on recently. I'm editable from the template options</p>
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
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
                <h2 className="text-xl px-4 sm:px-12 font-bold text-white mb-1">Recent Bookmarks</h2>
                <p className="text-white px-4 sm:px-12 text-sm mb-6 font-normal">I enjoy browsing miscellaneous content on the internet that I believe would also appeal to my followers.</p>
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