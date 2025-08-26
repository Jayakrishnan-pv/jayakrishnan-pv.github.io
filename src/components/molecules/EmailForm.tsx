"use client";
import React from "react";
import type { EmailFormProps } from "@/constants/commonTypes";
import EmailInput from "@/components/atoms/EmailInput";
import SubmitButton from "@/components/atoms/SubmitButton";

const EmailForm: React.FC<EmailFormProps> = ({ email, setEmail, onSubmit, isSubmitted, errorMessage }) => (
  <div className="mt-8 w-full">
    <p className="mb-2">{" >"} Enter email to join waitlist:</p>
    <div className="flex flex-col sm:flex-row items-center gap-3">
      <span className="hidden sm:inline-block text-green-400">$</span>
      <EmailInput
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onEnterPress={onSubmit}
        placeholder="your-email@domain.com"
      />
      <div onClick={onSubmit}>
        <SubmitButton>git commit -m "Join"</SubmitButton>
      </div>
    </div>
    {isSubmitted && (
      <p className="mt-2 text-cyan-400">{" >"} SUCCESS: Email added to the repository watchlist.</p>
    )}
    {errorMessage && <p className="mt-2 text-red-500">{" >"} {errorMessage}</p>}
  </div>
);

export default EmailForm;
