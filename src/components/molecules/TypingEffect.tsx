"use client";
import React, { useEffect, useRef, useState } from "react";
import type { TypingEffectProps } from "@/constants/commonTypes";

const TypingEffect: React.FC<TypingEffectProps> = ({ text, speed = 100, onComplete }) => {
  const [displayedText, setDisplayedText] = useState("");
  const onCompleteRef = useRef<TypingEffectProps["onComplete"]>();
  const intervalRef = useRef<number | null>(null);
  const indexRef = useRef(0);

  // Keep a stable ref to the latest onComplete without retriggering the typing effect
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    // Clear any existing interval before starting a new one
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    setDisplayedText("");
    indexRef.current = 0;

    intervalRef.current = window.setInterval(() => {
      const i = indexRef.current;
      if (i < text.length) {
        setDisplayedText((prev) => prev + text.charAt(i));
        indexRef.current = i + 1;
      } else {
        if (intervalRef.current !== null) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        if (onCompleteRef.current) onCompleteRef.current();
      }
    }, speed);

    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [text, speed]);

  return <>{displayedText}</>;
};

export default TypingEffect;
