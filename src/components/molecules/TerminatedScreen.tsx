import React from "react";

const TerminatedScreen: React.FC = () => (
  <div className="text-center py-10">
    <p className="text-red-500 text-lg">[SESSION TERMINATED]</p>
    <p className="text-white/70 mt-2">Click the green button to reboot.</p>
  </div>
);

export default TerminatedScreen;
