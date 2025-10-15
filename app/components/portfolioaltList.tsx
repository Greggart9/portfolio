"use client";
import React from "react";

interface PortfolioAltListProps {
    projects: any[];
    activeId: number;
    setActiveId: (id: number) => void;
}

const PortfolioaltList: React.FC<PortfolioAltListProps> = ({
    projects,
    activeId,
    setActiveId,
}) => {
    // Handler for selection (for accessibility)
    const handleSelect = (id: number) => {
        setActiveId(id);
    };

    return (
        <div className="w-1/3 bg-[#0a0f1c] text-gray-300 p-10 overflow-y-auto">
            <h2 className="text-lg font-bold mb-6 text-white">Recent Works</h2>
            <ul className="space-y-2">
                {projects.map((p) => (
                    <li
                        key={p.id}
                        tabIndex={0}
                        onClick={() => setActiveId(p.id)}
                        onSelect={() => handleSelect(p.id)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                handleSelect(p.id);
                            }
                        }}
                        className={`cursor-pointer transition-colors ${
                            activeId === p.id
                                ? "text-blue-400 font-semibold"
                                : "hover:text-white"
                        }`}
                    >
                        {activeId === p.id ? "— " : ""} {p.title}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default PortfolioaltList;
