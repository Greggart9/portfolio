"use client";
import React from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { FaLink } from "react-icons/fa";

type Project = {
  title: string;
  category: string;
  client: string;
  date: string;
  image: string;
  description: string;
  link?: string;
};

interface PortfolioDetailProps {
  project: Project;
  onClose: () => void;
  onOpen: () => void;
}

const PortfolioDetail: React.FC<PortfolioDetailProps> = ({ project, onClose, onOpen }) => {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex justify-center items-start bg-black/60 backdrop-blur-sm overflow-y-auto p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15, ease: "easeInOut" }}
    >
      <motion.div
        className="bg-[#0f1629] rounded-2xl max-w-2xl w-full p-5 sm:p-10 text-white relative shadow-2xl"
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        {/* Link button */}
        
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-4 right-16 text-blue-200 bg-[#1e2a47] rounded-3xl p-2 hover:bg-blue-300 hover:text-black transition-colors"
          >
            <FaLink size={20} />
          </a>
        )}


        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-blue-200 bg-[#1e2a47] rounded-3xl p-2 hover:bg-blue-300 hover:text-black transition-colors"
        >
          <X size={20} />
        </button>

        {/* Project Info */}
        <h2 className="text-2xl font-bold mb-1">{project.title}</h2>
        <p className="text-gray-400 mb-4">{project.category}</p>

        <div className="flex items-center gap-8 mb-6">
          <div>
            <p className="text-sm text-gray-400">Client</p>
            <p className="font-semibold">{project.client}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Date</p>
            <p className="font-semibold">{project.date}</p>
          </div>
        </div>

      {/* Image or Video */}
      {project.image?.endsWith(".mp4") ? (
        <motion.video
          src={project.image}
          className="rounded-xl mb-6 w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        />
      ) : (
        <motion.img
          src={project.image}
          alt={project.title}
          className="rounded-xl mb-6 w-full object-cover"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        />
      )}


        {/* Description */}
        <h3 className="text-lg font-semibold mb-2">Summary</h3>
        <p className="text-gray-300 leading-relaxed">{project.description}</p>
      </motion.div>
    </motion.div>
  );
};

export default PortfolioDetail;
