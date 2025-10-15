"use client";
import React from "react";
import Masonry from "react-masonry-css";
import GalleryCard from "../components/galleryCard";

const images = [
  "/image/img16.jpeg",
  "/image/img15.jpeg",
  "/image/img3.jpeg",
  "/image/img4.png",
  "/image/pfp.png",
  "/image/img.png",
  "/image/img2.jpeg",
  "/image/img5.jpeg",
  "/image/img6.jpeg",
  "/image/img7.jpeg",
  "/image/img8.jpeg",
    "/image/img9.jpeg",
    "/image/img10.jpeg",
    "/image/img11.jpeg",
    "/image/img12.jpeg",
    "/image/img13.jpeg",
    "/image/img14.jpeg",

];

const breakpointColumns = {
  default: 4, // 4 columns for large screens
  1100: 3,
  700: 2,
  500: 1,
};

const GalleryPage = () => {
  return (
    <main className="min-h-screen bg-[#0a0f1c] text-white">

      <Masonry
        breakpointCols={breakpointColumns}
        className="flex"
        columnClassName="masonry-column"
      >
        {images.map((src, i) => (
          <GalleryCard key={i} src={src} alt={`Gallery image ${i + 1}`} />
        ))}
      </Masonry>
    </main>
  );
};

export default GalleryPage;
