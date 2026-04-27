import { motion } from 'motion/react';
import { SectionTitle } from './ui/SectionTitle';

const mentors = [
  { img: "https://i.pinimg.com/736x/62/5f/df/625fdfb0e5ea6b1f43dda1b77720a38a.jpg", name: "// REAL MENTOR NEEDED", title: "Chief of Wealth Access", spec: "CRYPTO & TRADING" },
  { img: "https://i.pinimg.com/1200x/ed/82/e7/ed82e7a7892a1987a0fadd4c036f8d9f.jpg", name: "// REAL MENTOR NEEDED", title: "Head of Human Performance", spec: "MINDSET & PERFORMANCE" },
  { img: "https://i.pinimg.com/736x/97/1f/28/971f28f77f2475dc094930f6a54150eb.jpg", name: "// REAL MENTOR NEEDED", title: "Director of Property Strategy", spec: "REAL ESTATE & INVESTING" },
  { img: "https://i.pinimg.com/736x/19/18/cf/1918cfb20836d8244b2f0efcd8ab47ed.jpg", name: "// REAL MENTOR NEEDED", title: "Founder / Entrepreneur", spec: "BUSINESS & AGENCY BUILDING" },
];

export default function Mentors() {
  return (
    <section className="w-full bg-black py-24 px-6 lg:px-16 flex flex-col items-center relative z-10 overflow-hidden">
      
      <div className="font-mono text-white text-[10px] tracking-widest uppercase mb-6 text-center">
        [ YOUR MENTORS ]
      </div>

      <SectionTitle className="text-center mb-16">
        Learn from those who did it.
      </SectionTitle>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-[1200px]">
        {mentors.map((m, i) => (
          <MentorCard key={i} m={m} delay={i * 0.15} />
        ))}
      </div>

    </section>
  );
}

function MentorCard({ m, delay }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, delay }}
      className="relative w-full aspect-[9/16] border-transparent hover:border-white transition-all duration-500 overflow-hidden group cursor-pointer card-glow"
    >
      <div className="absolute inset-0 bg-black/60 z-10 transition-colors duration-500 group-hover:bg-black/30" />
      <img loading="lazy" src={m.img} alt={m.name} className="absolute inset-0 w-full h-full object-cover  transition-transform duration-700 ease-out group-hover:scale-105" />
      
      <div className="absolute bottom-0 left-0 w-full p-8 z-20 flex flex-col items-start translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <h3 className="font-cinzel text-white text-2xl font-bold tracking-wider mb-1">{m.name}</h3>
        <p className="font-inter text-white/70 text-sm mb-4">{m.title}</p>
        
        <div className="bg-black border border-white/40 px-3 py-1.5 rounded-[2px] mb-4">
           <span className="font-mono text-white text-[10px] tracking-widest">{m.spec}</span>
        </div>
        
        <div className="flex items-center justify-between w-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
           <span className="font-mono text-[#888] text-[10px]">Member since 2021</span>
           <div className="flex gap-4">
             <div className="w-5 h-5 text-white hover:text-white transition-colors">
               <svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 4.56v.03a10 10 0 0 1-2.83.77 4.93 4.93 0 0 0 2.16-2.72 9.86 9.86 0 0 1-3.13 1.2 4.93 4.93 0 0 0-8.38 4.48A14 14 0 0 1 1.67 3.15 4.93 4.93 0 0 0 3.2 9.73a4.9 4.9 0 0 1-2.23-.62v.06a4.93 4.93 0 0 0 3.95 4.83 4.96 4.96 0 0 1-2.22.08 4.93 4.93 0 0 0 4.6 3.42 9.87 9.87 0 0 1-6.1 2.1 10 10 0 0 1-1.18-.07 13.94 13.94 0 0 0 7.55 2.21c9.05 0 14-7.5 14-14v-.64A10 10 0 0 0 24 4.56z"/></svg>
             </div>
             <div className="w-5 h-5 text-white hover:text-white transition-colors">
               <svg viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
             </div>
           </div>
        </div>
      </div>
      <div className="absolute top-0 right-0 w-[40px] h-[40px] border-t border-r border-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 m-4" />
      <div className="absolute bottom-0 left-0 w-[40px] h-[40px] border-b border-l border-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 m-4" />
    </motion.div>
  );
}
