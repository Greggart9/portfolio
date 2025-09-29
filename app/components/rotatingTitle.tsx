"use client";
import React, { useState, useEffect } from "react";

const titles = ["Web Developer", "Artist",];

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
    <p className="text-m font-normal transition-opacity duration-500 animate-slide-up">
      {currentTitle}
    </p>
  );
};

export default RotatingTitle;
