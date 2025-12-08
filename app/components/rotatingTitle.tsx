"use client";
import { div } from "framer-motion/client";
import React, { useState, useEffect } from "react";

const titles = ["Frontend Developer", "Illustrator", "Graphics Designer", "Freelancer", "Virtual Assistant", "WordPress Developer"];

const RotatingTitle = () => {
  const [currentTitle, setCurrentTitle] = useState(titles[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitle((prev) => {
        const currentIndex = titles.indexOf(prev);
        const nextIndex = (currentIndex + 1) % titles.length;
        return titles[nextIndex];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>

        <h2 className="text-l text-white font-bold">Greggart9</h2>
        <p className="text-sm font-normal text-gray-400 transition-opacity duration-500 animate-fadeIn">
          {currentTitle}
        </p>
    </div>
    

  );
};

export default RotatingTitle;
