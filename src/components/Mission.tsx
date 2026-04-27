import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { SectionTitle } from './ui/SectionTitle';
import Stat from './ui/StatCard';

export default function Mission() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const img1Y = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const img2Y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section ref={containerRef} className="w-full bg-black py-24 md:py-32 px-6 lg:px-16 flex flex-col md:flex-row relative z-10">
      
      {/* Left Side */}
      <div className="w-full md:w-1/2 flex flex-col pt-12 pr-0 md:pr-12 lg:pr-24 z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6 }}
          className="font-mono text-white text-[10px] tracking-widest mb-12 uppercase"
        >
          [ THE VELIONER MISSION ]
        </motion.div>

        <div className="font-cinzel text-white text-[28px] md:text-[36px] tracking-widest leading-[1.3] mb-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >We don't sell</motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >motivation.</motion.div>
          <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, margin: "-10%" }}
             transition={{ duration: 0.6, delay: 0.3 }}
             className="text-white"
          >We sell</motion.div>
          <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, margin: "-10%" }}
             transition={{ duration: 0.6, delay: 0.4 }}
             className="text-white"
          >transformation.</motion.div>
        </div>

        <div className="flex flex-col gap-6 text-white/70 font-inter text-[13px] md:text-[14px] leading-[1.8] max-w-[480px]">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Most platforms sell you dopamine. Likes. Views. Validation. We sell you something harder to find — results.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            VELIONER is built for people who are tired of knowing what to do and not doing it. For people who are done watching others win.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            We combine elite mindset training, real financial education, and a community of people who actually execute — not just talk.
          </motion.p>
        </div>

        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: 80 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.8 }}
          className="h-px bg-white my-10"
        />

        <div className="grid grid-cols-2 gap-y-10 gap-x-8">
          <Stat end={50000} suffix="+" label="Members worldwide" />
          <Stat end={2.4} isFloat prefix="$" suffix="M" label="Community net worth tracked" duration={2.5} />
          <Stat end={3} suffix=" Years" label="Platform running" />
          <Stat end={91} suffix="%" label="Report life improvement" duration={2.2} />
        </div>

      </div>

      {/* Right Side (Images) */}
      <div className="w-full md:w-1/2 mt-16 md:mt-0 flex flex-row items-center justify-center gap-4 px-4 md:px-0">
        
        <motion.div 
          style={{ y: img1Y }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-1/2 overflow-hidden border border-white/20 relative group transform-gpu"
        >
           <div className="absolute inset-0 bg-black/35 z-10 group-hover:bg-black/25 transition-colors duration-500" />
           <img 
              loading="lazy"
              src="https://i.pinimg.com/736x/19/18/cf/1918cfb20836d8244b2f0efcd8ab47ed.jpg" 
              alt="Velioner Mission" 
              className="w-full h-auto aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-700 ease-out block will-change-transform"
           />
        </motion.div>

        <motion.div 
          style={{ y: img2Y }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="w-1/2 overflow-hidden border border-white/20 relative group card-glow transform-gpu"
        >
           <div className="absolute inset-0 bg-black/35 z-10 group-hover:bg-black/25 transition-colors duration-500" />
           <img 
              loading="lazy"
              src="https://i.pinimg.com/1200x/8a/50/23/8a5023cc3bae6508daf3e94a9caad757.jpg" 
              alt="Velioner Vision" 
              className="w-full h-auto aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-700 ease-out block will-change-transform"
           />
        </motion.div>

      </div>

    </section>
  );
}
