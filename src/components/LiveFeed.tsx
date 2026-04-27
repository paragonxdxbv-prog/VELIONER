import { SectionTitle } from './ui/SectionTitle';

export default function LiveFeed() {
  const cards = [
    { txt: " Alex from Dubai just completed Crypto Week 4", time: "2m ago" },
    { txt: " Maria from London posted +$12,400 portfolio gain", time: "5m ago" },
    { txt: " James from NY just launched his agency", time: "12m ago" },
    { txt: " Sofia from Romania hit financial freedom milestone", time: "18m ago" },
    { txt: " Ahmed from UAE portfolio crossed $100K", time: "22m ago" },
    { txt: "️ Chris from Canada is now a digital nomad", time: "28m ago" },
    { txt: " Elena from Spain closed her first $5k client", time: "34m ago" },
    { txt: " David from AUS upgraded to ULTRA", time: "41m ago" },
  ];

  return (
    <section className="w-full bg-[#050400] py-16 flex flex-col items-center relative z-10 border-t border-white/10 overflow-hidden">
      
      <div className="flex items-center gap-4 mb-4">
        <div className="font-mono text-white text-[10px] tracking-widest uppercase">
          [ LIVE COMMUNITY ACTIVITY ]
        </div>
        <div className="flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded-[2px]">
           <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
           <span className="font-mono text-[9px] text-white/80">LIVE</span>
        </div>
      </div>

      <SectionTitle className="mb-12 text-center text-[24px] md:text-[32px]">
        People joining right now.
      </SectionTitle>

      <div className="w-full overflow-hidden flex flex-col gap-4 hover:[&>div]:!animate-play-state-paused cursor-default">
         <div className="flex w-max animate-marquee-left" style={{ animationDuration: '40s' }}>
            <div className="flex px-4 gap-4">
              {cards.map((c, i) => <FeedCard key={i} {...c} />)}
            </div>
            <div className="flex px-4 gap-4">
              {cards.map((c, i) => <FeedCard key={`clone-${i}`} {...c} />)}
            </div>
         </div>
         <div className="flex w-max animate-marquee-right opacity-70" style={{ animationDuration: '45s' }}>
            <div className="flex px-4 gap-4">
              {cards.map((c, i) => <FeedCard key={`right-${i}`} {...c} />)}
            </div>
            <div className="flex px-4 gap-4">
              {cards.map((c, i) => <FeedCard key={`right-clone-${i}`} {...c} />)}
            </div>
         </div>
      </div>

      <div className="mt-8 font-mono text-[#444] text-[9px]">// CONNECT TO REAL COMMUNITY DATA</div>

    </section>
  );
}

function FeedCard({ txt, time }: any) {
  return (
    <div className="bg-black border border-white/5 border-l-2 border-l-white p-4 flex flex-col justify-start min-w-[300px] hover:border-white/20 transition-colors">
       <span className="font-inter text-white/90 text-sm mb-2 leading-relaxed">{txt}</span>
       <span className="font-mono text-[#666] text-[10px] mt-auto">{time}</span>
    </div>
  );
}
