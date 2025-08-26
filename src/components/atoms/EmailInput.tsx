"use client";
import React from "react";
import type { EmailInputProps } from "@/constants/commonTypes";

const EmailInput: React.FC<EmailInputProps> = ({ value, onChange, placeholder, onEnterPress }) => (
  <input
    type="email"
    value={value}
    onChange={onChange}
    onKeyDown={(e) => e.key === "Enter" && onEnterPress && onEnterPress()}
    placeholder={placeholder}
    className="w-full flex-1 px-4 py-2 text-white bg-transparent border-b-2 border-green-500/50 focus:outline-none focus:border-green-500 transition-all duration-300 placeholder-white/30"
    required
  />
);

export default EmailInput;
