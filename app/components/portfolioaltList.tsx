"use client";
import React from "react";
import { FaApple } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaSpotify } from "react-icons/fa";

interface PortfolioAltListProps {
    projects: any[];
    activeId: number;
    setActiveId: (id: number) => void;
}

const PortfolioaltList: React.FC<PortfolioAltListProps> = ({
    projects,
    activeId,
    setActiveId,
}) => {
    // Handler for selection (for accessibility)
    const handleSelect = (id: number) => {
        setActiveId(id);
    };

    return (
        <div className="w-1/3 bg-[#0a0f1c] text-gray-300 p-10 flex flex-col justify-between overflow-y-auto">

            <div>
                <h2 className="text-lg font-bold mb-6 text-white">Recent Works</h2>
                <ul className="space-y-2">
                    {projects.map((p) => (
                        <li
                            key={p.id}
                            tabIndex={0}
                            onClick={() => setActiveId(p.id)}
                            onSelect={() => handleSelect(p.id)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                    handleSelect(p.id);
                                }
                            }}
                            className={`cursor-pointer transition-colors ${
                                activeId === p.id
                                    ? "text-blue-400 font-semibold"
                                    : "hover:text-white"
                            }`}
                        >
                            {activeId === p.id ? "— " : ""} {p.title}
                        </li>
                    ))}
                </ul>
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
    );
};

export default PortfolioaltList;
