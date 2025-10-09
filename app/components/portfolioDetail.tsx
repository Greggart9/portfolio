import React from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";

type Project = {
  title: string;
  category: string;
  client: string;
  date: string;
  image: string;
  description: string;
};

interface PortfolioDetailProps {
  project: Project;
  onClose: () => void;
}

const PortfolioDetail: React.FC<PortfolioDetailProps> = ({ project, onClose }) => {
  return (
    <motion.div
      layoutId={project.title}
      className="fixed inset-0 z-50 flex justify-center items-start bg-black/60 backdrop-blur-sm overflow-y-auto p-10"
    >
      <motion.div
        className="bg-[#0f1629] rounded-2xl max-w-3xl w-full p-8 text-white relative"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 50 }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          <X size={24} />
        </button>

        <h2 className="text-2xl font-bold mb-1">{project.title}</h2>
        <p className="text-gray-400 mb-4">{project.category}</p>

        <div className="flex items-center gap-4 mb-6">
          <div>
            <p className="text-sm text-gray-400">Client</p>
            <p className="font-semibold">{project.client}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Date</p>
            <p className="font-semibold">{project.date}</p>
          </div>
        </div>

        <img
          src={project.image}
          alt={project.title}
          className="rounded-xl mb-6 w-full object-cover"
        />

        <h3 className="text-lg font-semibold mb-2">Summary</h3>
        <p className="text-gray-300 leading-relaxed">{project.description}</p>
      </motion.div>
    </motion.div>
  );
};

export default PortfolioDetail;
