import React from "react";

const SubmitButton: React.FC<React.PropsWithChildren> = ({ children }) => (
  <button className="w-full sm:w-auto px-6 py-2 bg-green-600/20 border border-green-500 text-green-400 font-bold rounded-md hover:bg-green-500 hover:text-black focus:outline-none focus:ring-2 focus:ring-green-400 transform hover:scale-105 transition-all duration-300 whitespace-nowrap">
    {children}
  </button>
);

export default SubmitButton;
