import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { div } from "framer-motion/client";

interface PortfolioCardProps {
  title: string;
  category: string;
  image: string;
  onClick: () => void;
}

const PortfolioCard: React.FC<PortfolioCardProps> = ({ title, category, image, onClick }) => {
  return (
    <div>
        <motion.div
        layoutId={title}
        onClick={onClick}
        className="relative bg-[#0f1629] rounded-md overflow-hidden group cursor-pointer"
        >
        {image.endsWith(".mp4") ? (
        <video
          src={image}
          className="w-full h-56 object-cover"
          autoPlay
          loop
          muted
          playsInline
        />
      ) : (
        <img
          src={image}
          alt={title}
          className="w-full h-56 object-cover"
        />
      )}

        <ArrowUpRight
            size={20}
            className="absolute top-4 right-4 text-white"
        />
        </motion.div>

        <div className="p-4">
            <h3 className="text-blue-400 text-sm font-semibold">{title}</h3>
            <p className="text-gray-400 text-sm ">{category}</p>
        </div>
    </div>

  );
};

export default PortfolioCard;
