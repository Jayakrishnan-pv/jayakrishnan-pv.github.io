"use client";
import React, { useEffect, useRef, useState } from "react";
import type { WindowState } from "@/constants/commonTypes";
import WindowControls from "@/components/molecules/WindowControls";
import TerminatedScreen from "@/components/molecules/TerminatedScreen";
import BootingScreen from "@/components/molecules/BootingScreen";
import MainContent from "@/components/molecules/MainContent";

const TerminalWindow: React.FC = () => {
  const [isBooting, setIsBooting] = useState(true);
  const [progress, setProgress] = useState(0);
  const [windowState, setWindowState] = useState<WindowState>({
    isMinimized: false,
    isMaximized: false,
    isTerminated: false,
  });

  const progressIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startProgressAnimation = () => {
    setProgress(0);
    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    progressIntervalRef.current = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) {
          if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
          return 100;
        }
        const diff = Math.random() * 10;
        return Math.min(oldProgress + diff, 100);
      });
    }, 500);
  };

  useEffect(() => {
    startProgressAnimation();
    return () => {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, []);

  const handleWindowState = (action: "minimize" | "maximize" | "close") => {
    switch (action) {
      case "minimize":
        setWindowState((prev) => ({ ...prev, isMinimized: !prev.isMinimized }));
        break;
      case "maximize":
        if (windowState.isTerminated) {
          setWindowState({ isMinimized: false, isMaximized: false, isTerminated: false });
          setIsBooting(true);
          startProgressAnimation();
        } else {
          setWindowState((prev) => ({ ...prev, isMaximized: !prev.isMaximized }));
        }
        break;
      case "close":
        setWindowState((prev) => ({ ...prev, isTerminated: true }));
        if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
        break;
      default:
        break;
    }
  };

  const mainClasses = `relative z-10 bg-black/70 backdrop-blur-sm border border-green-500/30 rounded-lg shadow-2xl shadow-green-500/10 p-6 md:p-8 transition-all duration-300 ease-in-out ${
    windowState.isMaximized ? "w-[95vw] h-[90vh]" : "w-full max-w-4xl"
  } ${windowState.isMinimized ? "h-12 overflow-hidden" : "h-auto"}`;

  return (
    <main className={mainClasses}>
      <WindowControls onWindowState={handleWindowState} isTerminated={windowState.isTerminated} />

      <div className={`mt-6 transition-opacity duration-300 ${windowState.isMinimized ? "opacity-0" : "opacity-100"}`}>
        {windowState.isTerminated ? (
          <TerminatedScreen />)
          : (<>
            {isBooting && <BootingScreen progress={progress} onComplete={() => setIsBooting(false)} />}
            <MainContent isBooting={isBooting} />
          </>)}
      </div>
    </main>
  );
};

export default TerminalWindow;
