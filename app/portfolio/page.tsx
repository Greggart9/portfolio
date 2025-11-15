"use client";
import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import PortfolioCard from "../components/portfolioCard";
import PortfolioDetail from "../components/portfolioDetail";
import portfolioData from "../data/portfolioData";

type Project = {
  id: number;
  title: string;
  category: string;
  client: string;
  date: string;
  image: string;
  description: string;
};

const PortfolioPage = () => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <main className="p-10 min-h-screen bg-[#0a0f1c] text-white">

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {portfolioData.map((project) => (
          <PortfolioCard
            key={project.id}
            {...project}
            onClick={() => setActiveProject(project)}
          />
        ))}
      </div>

      {/* Expanded Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <PortfolioDetail
            project={activeProject}
            onClose={() => setActiveProject(null)}
            onOpen={() => {}}
          />
        )}
      </AnimatePresence>
    </main>
  );
};

export default PortfolioPage;
