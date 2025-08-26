import React, { useEffect, useState } from "react";
import type { BootingScreenProps } from "@/constants/commonTypes";
import TypingEffect from "@/components/molecules/TypingEffect";
import ProgressBar from "@/components/atoms/ProgressBar";

const BootingScreen: React.FC<BootingScreenProps> = ({ progress, onComplete }) => {
  const [typingDone, setTypingDone] = useState(false);

  // Only notify parent when both typing is done and progress hits 100
  useEffect(() => {
    if (typingDone && progress >= 100) {
      onComplete?.();
    }
  }, [typingDone, progress, onComplete]);

  return (
    <>
      <p className="text-sm md:text-base">
        {">"} <TypingEffect text="Booting up system... Initializing core modules..." onComplete={() => setTypingDone(true)} />
      </p>
      <p className="text-sm md:text-base">
        {">"} System status: <span className="text-yellow-400">PENDING</span>
      </p>
      <ProgressBar progress={progress} />
      <p className="text-sm md:text-base">{">"} Deployment progress: {Math.round(progress)}%</p>
    </>
  );
};

export default BootingScreen;
