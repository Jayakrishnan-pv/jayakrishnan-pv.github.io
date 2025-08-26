"use client";
import React from "react";
import type { WindowButtonProps } from "@/constants/commonTypes";

const WindowButton: React.FC<WindowButtonProps> = ({ color, symbol, onClick, isTerminated }) => {
  const colorClass =
    color === "red" ? "bg-red-500" : color === "yellow" ? "bg-yellow-500" : "bg-green-500";

  return (
    <button
      onClick={onClick}
      className={`group w-3 h-3 ${colorClass} rounded-full flex items-center justify-center hover:brightness-125 transition-all`}
    >
      <span className="text-black text-xs font-bold opacity-0 group-hover:opacity-100">
        {isTerminated && color === "green" ? "⟳" : symbol}
      </span>
    </button>
  );
};

export default WindowButton;
