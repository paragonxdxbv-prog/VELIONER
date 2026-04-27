import { motion } from 'motion/react';

export default function FinalAscension() {
  return (
    <section className="relative w-full bg-black py-40 flex flex-col items-center justify-center overflow-hidden border-t border-white/5">
      
      {/* Background Graphic */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-20 grayscale">
        <img src="https://i.pinimg.com/1200x/23/38/95/233895ee00b48c8d2962d1b3428f555a.jpg" className="w-[120%] h-[120%] object-cover object-center" alt="Ascension" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
        <div className="absolute inset-0 bg-gradient-to-br from-black via-transparent to-black" />
      </div>

      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 w-full flex flex-col items-center relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="glass-panel border border-white/10 bg-black/80 p-12 md:p-24 rounded-sm flex flex-col items-center text-center max-w-5xl w-full relative overflow-hidden gpu-accel"
        >
          {/* Decorative Corner Borders */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-white/30" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-white/30" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-white/30" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-white/30" />

          <span className="font-mono text-white/50 text-[10px] tracking-[0.5em] uppercase mb-8">
            [ INITIALIZE PROTOCOL ]
          </span>

          <h2 className="font-cinzel font-bold text-white text-4xl md:text-6xl lg:text-8xl tracking-widest leading-[1] mb-8 drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
            BECOME<br />
            UNTOUCHABLE.
          </h2>

          <p className="font-inter text-white/60 text-sm md:text-base max-w-2xl mb-12">
            The masses watch. The elite execute. 
            Secure your access. Claim your empire. 
            There are no refunds for wasted time.
          </p>

          <form className="w-full max-w-md flex flex-col gap-4" onSubmit={e => e.preventDefault()}>
             <input 
               type="email" 
               placeholder="ENTER YOUR DEPLOYMENT EMAIL"
               className="w-full bg-white/5 border border-white/20 text-center font-mono text-xs tracking-widest text-white px-6 py-4 outline-none focus:border-white transition-colors uppercase"
             />
             <button type="submit" className="w-full relative group overflow-hidden bg-white text-black font-cinzel font-bold px-8 py-4 text-sm tracking-widest hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-300">
               <span className="relative z-10">ENTER THE VELIONER MATRIX</span>
               <div className="absolute inset-0 bg-neutral-200 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-0" />
             </button>
             <span className="font-mono text-[#666] text-[9px] tracking-widest mt-2 uppercase">NO SPAM. ONLY HIGH-SIGNAL DIRECTIVES.</span>
          </form>

        </motion.div>

      </div>
    </section>
  );
}
