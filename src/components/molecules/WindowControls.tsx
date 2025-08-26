"use client";
import React from "react";
import type { WindowControlsProps } from "@/constants/commonTypes";
import WindowButton from "@/components/atoms/WindowButton";

const WindowControls: React.FC<WindowControlsProps> = ({ onWindowState, isTerminated }) => (
  <div className="absolute top-3 left-4 flex space-x-2">
    <WindowButton color="red" symbol="×" onClick={() => onWindowState("close")} />
    <WindowButton color="yellow" symbol="−" onClick={() => onWindowState("minimize")} />
    <WindowButton color="green" symbol="+" onClick={() => onWindowState("maximize")} isTerminated={isTerminated} />
  </div>
);

export default WindowControls;
