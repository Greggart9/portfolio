"use client";
import { div } from "framer-motion/client";
import React, { useState, useEffect } from "react";

const titles = ["Web Developer", "Artist", "Graphics Designer", "Freelancer", "Illustrator", "Virtual Assistant"];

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

        <h2 className="text-l font-bold">Greggart9</h2>
        <p className="text-m font-normal transition-opacity duration-500 animate-slide-up">
          {currentTitle}
        </p>
    </div>
    

  );
};

export default RotatingTitle;
