import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { useRef, useState } from 'react';

const modules = [
  {
    num: "01",
    title: "MINDSET FOUNDATIONS",
    duration: "Week 1-2",
    topics: ["Rewiring limiting beliefs", "Dopamine detox protocol", "Focus architecture", "The 1% daily routine"],
    badge: "Included in all plans",
    badgeType: "standard"
  },
  {
    num: "02",
    title: "WEALTH BUILDING 101",
    duration: "Week 3-4",
    topics: ["Budgeting for leverage", "Investing fundamentals", "Crypto intro", "Risk management"],
    badge: null
  },
  {
    num: "03",
    title: "CRYPTO MASTERY",
    duration: "Week 5-8",
    topics: ["DeFi mechanics", "NFTs & utility", "Advanced trading strategies", "Portfolio allocation strategy"],
    badge: "MOST POPULAR",
    badgeType: "gold"
  },
  {
    num: "04",
    title: "BUSINESS LAUNCH",
    duration: "Week 9-12",
    topics: ["Digital business structuring", "Dropshipping mechanics", "Agency scale", "Lead generation"],
    badge: null
  },
  {
    num: "05",
    title: "REAL ESTATE FUNDAMENTALS",
    duration: "Week 13-16",
    topics: ["Buy, rent, flip", "Understanding leverage", "Dubai market deep dive", "Commercial basics"],
    badge: null
  },
  {
    num: "06",
    title: "ELITE LIFESTYLE DESIGN",
    duration: "Week 17-20",
    topics: ["Biohacking basics", "High-value networking", "Environment design", "Travel optimization"],
    badge: null
  },
  {
    num: "07",
    title: "FREEDOM ACHIEVEMENT",
    duration: "Week 21-24",
    topics: ["Business automation", "Hiring & delegation", "Exit planning", "Digital nomad blueprint"],
    badge: null
  },
  {
    num: "08",
    title: "ADVANCED WEALTH",
    duration: "Week 25+",
    topics: ["Business scaling & exits", "Angel investing", "Generational wealth setup", "Private equity"],
    badge: "MEMBERS ONLY",
    badgeType: "gold"
  }
];

export default function Program() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const img1Y = useTransform(scrollYProgress, [0, 1], [-20, 40]);
  const img2Y = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const img3Y = useTransform(scrollYProgress, [0, 1], [40, -100]);

  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);

  return (
    <section className="w-full bg-white text-black py-24 md:py-32 px-6 lg:px-16" ref={containerRef}>
      <div className="max-w-[1920px] mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
        
        {/* Left Side */}
        <div className="w-full lg:w-[55%] flex flex-col">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-black text-[10px] tracking-widest uppercase mb-8"
          >
            [ THE VELIONER PROGRAM ]
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-cinzel text-black text-3xl md:text-5xl mb-2"
          >
            Everything you need.
          </motion.h2>

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-inter text-black/70 italic text-[16px] mb-12"
          >
            Nothing you don't.
          </motion.h3>

          <div className="flex flex-col gap-[2px]">
            {modules.map((mod, i) => (
              <AccordionItem 
                key={mod.num} 
                mod={mod} 
                isActive={activeAccordion === mod.num}
                onClick={() => setActiveAccordion(activeAccordion === mod.num ? null : mod.num)}
                delay={0.1 * i}
              />
            ))}
          </div>

        </div>

        {/* Right Side */}
        <div className="w-full lg:w-[45%] relative hidden md:flex min-h-[800px] justify-center pt-20">
          
          <motion.div 
            style={{ y: img1Y, zIndex: 1 }}
            className="absolute top-[5%] left-[5%] w-[55%] aspect-[9/16] border-b-2 border-black/60 group"
          >
            <div className="absolute inset-0 bg-black/10 z-10" />
            <img loading="lazy" src="https://i.pinimg.com/736x/2f/9c/5b/2f9c5b27cc16bfe6d38a00f9873e0cfa.jpg" className="w-full h-full object-cover " alt="" />
          </motion.div>

          <motion.div 
            style={{ y: img2Y, zIndex: 2 }}
            className="absolute top-[25%] right-[5%] w-[50%] aspect-[9/16] border-b-2 border-black/60 group"
          >
            <div className="absolute inset-0 bg-black/10 z-10" />
            <img loading="lazy" src="https://i.pinimg.com/736x/9e/25/c6/9e25c693919a3b8be0eeba445d278d90.jpg" className="w-full h-full object-cover " alt="" />
          </motion.div>

          <motion.div 
            style={{ y: img3Y, zIndex: 3 }}
            className="absolute top-[55%] left-[20%] w-[60%] aspect-[9/16] border-b-2 border-black group shadow-2xl shadow-black"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
            <img loading="lazy" src="https://images.hdqwalls.com/wallpapers/chess-monochrome-fc.jpg" className="w-full h-full object-cover " alt="" />
          </motion.div>

        </div>

      </div>
    </section>
  );
}

function AccordionItem({ mod, isActive, onClick, delay }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.5, delay }}
      className={`w-full bg-[#f9f9f9] border-l-[3px] transition-colors duration-300 overflow-hidden cursor-pointer ${isActive ? 'border-black' : 'border-transparent hover:border-black/30'}`}
      onClick={onClick}
    >
      <div className="flex items-center justify-between p-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-4">
            <span className="font-cinzel text-black/40 text-sm">MODULE {mod.num}</span>
            <span className="font-mono text-black text-[10px] tracking-widest">{mod.duration}</span>
          </div>
          <h4 className={`font-cinzel text-lg transition-colors ${isActive ? 'text-black' : 'text-black/80'}`}>
            {mod.title}
          </h4>
        </div>
        <div className={`transform transition-transform duration-300 ${isActive ? 'rotate-90' : 'rotate-0'}`}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-black">
             <path d="m9 18 6-6-6-6" strokeWidth="2" strokeLinecap="square" />
          </svg>
        </div>
      </div>

      <AnimatePresence>
        {isActive && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div className="px-6 pb-6 pt-2">
              <ul className="flex flex-col gap-3 font-inter text-black/60 text-[14px]">
                {mod.topics.map((topic: string, index: number) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-1 h-1 bg-black/50 rounded-full" />
                    {topic}
                  </li>
                ))}
              </ul>
              
              {mod.badge && (
                <div className="mt-6 flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full bg-black`} />
                  <span className={`font-mono text-[10px] tracking-wider text-black/70`}>
                    {mod.badge}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
