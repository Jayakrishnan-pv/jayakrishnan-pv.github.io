"use client";
import React, { useState } from "react";
import type { MainContentProps } from "@/constants/commonTypes";
import EmailForm from "@/components/molecules/EmailForm";
import SocialLinks from "@/components/molecules/SocialLinks";

const MainContent: React.FC<MainContentProps> = ({ isBooting }) => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = () => {
    if (email && /\S+@\S+\.\S+/.test(email)) {
      // eslint-disable-next-line no-console
      console.log("Email submitted:", email);
      setIsSubmitted(true);
      setErrorMessage("");
      setEmail("");
      setTimeout(() => setIsSubmitted(false), 4000);
    } else {
      setErrorMessage("ERROR: Invalid email format.");
      setTimeout(() => setErrorMessage(""), 3000);
    }
  };

  return (
    <div className={`transition-opacity duration-1000 ${isBooting ? "opacity-0 h-0 overflow-hidden" : "opacity-100"}`}>
      <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white">A New Project is Compiling</h1>
      <p className="mt-2 text-base md:text-lg text-white/70">
        We're in the final stages of development. Join the waitlist to get early access and release notifications.
      </p>

      <EmailForm
        email={email}
        setEmail={setEmail}
        onSubmit={handleSubmit}
        isSubmitted={isSubmitted}
        errorMessage={errorMessage}
      />

      <SocialLinks />
    </div>
  );
};

export default MainContent;
