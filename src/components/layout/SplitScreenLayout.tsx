import React from "react";
import { LeftPanel } from "./LeftPanel";
import "../../styles/splitScreenStyle.css";

interface SplitScreenLayoutProps {
  leftTitle: React.ReactNode;
  leftDesc: React.ReactNode;
  leftGemColor: "gold" | "emerald" | "blue";
  children: React.ReactNode;
}

export function SplitScreenLayout({
  leftTitle,
  leftDesc,
  leftGemColor,
  children,
}: SplitScreenLayoutProps) {
  return (
    <div className="split-layout">
      <div className="split-left">
        <LeftPanel
          title={leftTitle}
          desc={leftDesc}
          gemColor={leftGemColor}
        />
      </div>

      <div className="split-right">
        <div className="split-content">
          {children}
        </div>
      </div>
    </div>
  );
}