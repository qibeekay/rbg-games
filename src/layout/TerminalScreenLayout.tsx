interface TerminalScreenProps {
  children: React.ReactNode;
}
export default function TerminalScreenLayout({
  children,
}: TerminalScreenProps) {
  return (
    <div className="w-full h-screen bg-black p-4 md:p-8 flex items-center justify-center overflow-hidden">
      {/* TODO: Outer screen to look like a monitor */}
      <div className="crt-container max-w-5xl w-full h-full border-2 border-[#332200] rounded-lg relative shadow-[0_0_20px_rgba(255,176,0,0.1)]">
        {/* visual effects layers */}
        <div className="scanlines"></div>
        <div className="vignette"></div>
        <div className="crt-screen flicker">{children}</div>
      </div>
    </div>
  );
}
