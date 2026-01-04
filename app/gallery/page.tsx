"use client";
import React from "react";
import Masonry from "react-masonry-css";
import GalleryCard from "../components/galleryCard";

const images = [
  "/image/img63.png",
  "/image/img64.png",
  "/image/img65.png",
    "/image/img62.png",
      "/image/img58.png",
        "/image/img59.png",
          "/image/img60.png",
            "/image/img61.png",
              "/image/img57.png",
  "/image/img51.png",
  "/image/img52.png",
  "/image/img53.png",
  "/image/img15.jpeg",
  "/image/img40.png",
  "/image/img38.png",
  "/image/img41.png",
  "/image/img31.png",
  "/image/img26.png",
  "/image/img24.jpg",
  "/image/img23.png",
  "/image/img48.png",
  "/image/img21.jpg",
  "/image/img20.png",
  "/image/img19.jpg",
  "/image/img18.jpg",
  "/image/img25.png",
  "/image/img22.png",
  "/image/img17.jpg",
  "/image/img16.jpeg",
  "/image/img27.png",
  "/image/img3.jpeg",
  "/image/img4.png",
  "/image/pfp.png",
  "/image/img13.jpeg",
  "/image/img28.png",
  "/image/img.png",
  "/image/img2.jpeg",
  "/image/img30.png",
  "/image/img14.jpeg",
  "/image/img5.jpeg",
  "/image/img6.jpeg",
  "/image/img29.png",
  "/image/img7.jpeg",
  "/image/img8.jpeg",
  "/image/img9.jpeg",
  "/image/img10.jpeg",
  "/image/img11.jpeg",
  "/image/img12.jpeg",
  "/image/img33.png",
  "/image/img34.png",
  "/image/img35.png",
  "/image/img36.png",
  "/image/img37.png",
  "/image/img38.png",
  "/image/img39.png",
      "/image/img42.png",
        "/image/img43.png",
          "/image/img44.png",
            "/image/img45.png",
              "/image/img46.png",
                "/image/img47.jpg",
                    "/image/img49.png",
                      "/image/img50.png",

    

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
