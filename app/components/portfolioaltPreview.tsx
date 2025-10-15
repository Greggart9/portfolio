"use client";
import React from "react";

interface Props {
  projects: { id: number; title: string; image: string; description: string }[];
  activeId: number;
  setActiveId: (id: number) => void;
}

const PortfolioaltPreview: React.FC<Props> = ({ projects, activeId, setActiveId }) => {
  return (
    <section className="w-full overflow-y-scroll h-screen snap-y snap-mandatory scroll-smooth">
      {projects.map((p) => (
        <div
          key={p.id}
          id={`project-${p.id}`}
          className="h-screen flex flex-col relative items-center justify-center snap-start"
          onMouseEnter={() => setActiveId(p.id)}
        >
          <img
            src={p.image}
            alt={p.title}
            className="w-3/4 h-[70vh] object-cover rounded-2xl shadow-lg"
          />
          <h2 className="text-md font-bold absolute left-35 bottom-35 bg-gray-900/80 p-2 rounded-xl text-white">{p.title}</h2>

        </div>
      ))}
    </section>
  );
};

export default PortfolioaltPreview;
