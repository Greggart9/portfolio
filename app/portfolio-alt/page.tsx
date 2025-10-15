"use client";
import React, { useState } from "react";
import PortfolioaltList from "../components/portfolioaltList";
import PortfolioaltPreview from "../components/portfolioaltPreview";
import portfolioAltData from "../data/portfolioData";

const PortfolioAltPage = () => {
  const [activeId, setActiveId] = useState(1);

  return (
    <main className="flex bg-[#0a0f1c] text-white">
      <PortfolioaltList
        projects={portfolioAltData}
        activeId={activeId}
        setActiveId={setActiveId}
      />
      <PortfolioaltPreview
        projects={portfolioAltData}
        activeId={activeId}
        setActiveId={setActiveId}
      />
    </main>
  );
};

export default PortfolioAltPage;
