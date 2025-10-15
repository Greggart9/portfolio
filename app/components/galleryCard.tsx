"use client";
import { Fullscreen } from "lucide-react";
import Image from "next/image";
import React from "react";

interface GalleryCardProps {
  src: string;
  alt: string;
}

const GalleryCard: React.FC<GalleryCardProps> = ({ src, alt }) => {
  return (
    <div className="relative overflow-hidden group">
      <Image
        src={src}
        alt={alt}
        width={800}
        height={800}
        className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </div>
  );
};

export default GalleryCard;
