export default function Ticker() {
  const row1Content = "EXCELLENCE IS A HABIT /// NO EXCUSES ACCEPTED /// EXECUTE IN SILENCE /// FINANCIAL DOMINANCE /// THE WORLD REWARDS DISCIPLINE /// TAKE CONTROL /// ";
  const row2Content = "VELIONER /// OUTWORK /// OUTLEARN /// OUTLAST /// OUTPERFORM /// EST. 2026 /// THE TOP 1% /// MENTAL ARCHITECTURE /// VELIONER /// ";

  const parseContent = (content: string) => {
    return content.split('///').map((part, index, array) => (
      <span key={index} className="flex items-center whitespace-nowrap">
        <span>{part}</span>
        {index < array.length - 1 && <span className="text-white mx-2">///</span>}
        {index === array.length - 1 && <span className="text-white mx-2">///</span>}
      </span>
    ));
  };

  return (
    <section className="w-full flex flex-col relative z-20">
      
      {/* Row 1: Left to Right  Wait, left to right is slide-right */}
      <div className="w-full h-[36px] bg-neutral-900 overflow-hidden flex items-center hover:[&>div]:!animate-play-state-paused cursor-default">
        <div className="flex w-[200%] animate-marquee-right">
          <div className="flex items-center w-1/2 justify-around font-mono text-white text-[12px] uppercase">
            {parseContent(row1Content)}
          </div>
          <div className="flex items-center w-1/2 justify-around font-mono text-white text-[12px] uppercase">
            {parseContent(row1Content)}
          </div>
        </div>
      </div>

      {/* Row 2: Right to Left (slide-left) */}
      <div className="w-full h-[36px] bg-black overflow-hidden flex items-center hover:[&>div]:!animate-play-state-paused cursor-default opacity-60">
        <div className="flex w-[200%] animate-marquee-left" style={{ animationDuration: '35s' }}>
          <div className="flex items-center w-1/2 justify-around font-mono text-white text-[10px] uppercase">
            {parseContent(row2Content)}
          </div>
          <div className="flex items-center w-1/2 justify-around font-mono text-white text-[10px] uppercase">
            {parseContent(row2Content)}
          </div>
        </div>
      </div>

    </section>
  );
}
