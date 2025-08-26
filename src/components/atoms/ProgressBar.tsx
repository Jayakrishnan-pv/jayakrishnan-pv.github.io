import React from "react";
import type { ProgressBarProps } from "@/constants/commonTypes";

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => (
  <div className="w-full bg-gray-700/50 rounded-full h-2.5 my-4 border border-green-500/20">
    <div
      className="bg-green-500 h-full rounded-full transition-all duration-500 ease-linear"
      style={{ width: `${progress}%` }}
    ></div>
  </div>
);

export default ProgressBar;
