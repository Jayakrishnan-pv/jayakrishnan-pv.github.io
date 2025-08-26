import MatrixRain from "@/components/molecules/MatrixRain";
import TerminalWindow from "@/components/organisms/TerminalWindow";

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0a0a0a] font-mono text-green-400 p-4">
      <MatrixRain />
      <TerminalWindow />
    </div>
  );
}

