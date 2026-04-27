export default function Footer() {
  return (
    <footer className="w-full bg-black pt-24 pb-8 px-6 lg:px-16 flex flex-col relative z-10 overflow-hidden">
      
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent opacity-40" />

      <div className="max-w-[1920px] mx-auto w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8 mb-20 relative z-10">
        
        {/* Column 1 */}
        <div className="flex flex-col items-start gap-4 pr-8">
           <div className="flex items-center gap-4 mb-2">
            <img loading="lazy" src="https://i.pinimg.com/736x/84/d9/de/84d9deb98d4e47bbe3e310db88842c87.jpg" alt="VELIONER Logo" className="w-12 h-12 object-contain rounded-full shadow-white-glow" />
            <span className="font-cinzel text-white text-2xl tracking-wider font-bold">VELIONER</span>
           </div>
           
           <span className="font-mono text-white text-[9px] tracking-widest mb-4">EST. 2026</span>
           
           <p className="font-inter text-[#666] text-sm leading-[1.8] mb-6">
             The world belongs to those who take it.
           </p>

           <div className="flex gap-4 mb-8">
             <div className="w-8 h-8 rounded-full border border-white/40 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer text-xs">IG</div>
             <div className="w-8 h-8 rounded-full border border-white/40 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer text-xs">X</div>
             <div className="w-8 h-8 rounded-full border border-white/40 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer text-xs">YT</div>
             <div className="w-8 h-8 rounded-full border border-white/40 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer text-xs">TG</div>
             <div className="w-8 h-8 rounded-full border border-white/40 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer text-xs">DC</div>
           </div>

           <div className="flex items-center gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
             <span className="font-mono text-white text-[10px] tracking-widest">12,847 JOINED THIS WEEK</span>
           </div>
        </div>

        {/* Column 2 */}
        <div className="flex flex-col gap-6">
           <h4 className="font-cinzel text-white text-[12px] tracking-[0.2em]">PLATFORM</h4>
           <div className="flex flex-col gap-3 font-inter text-sm text-[#666]">
             <a href="#" className="hover:text-white transition-colors">The Program</a>
             <a href="#" className="hover:text-white transition-colors">Mindset</a>
             <a href="#" className="hover:text-white transition-colors">Crypto & Wealth</a>
             <a href="#" className="hover:text-white transition-colors">Business Launch</a>
             <a href="#" className="hover:text-white transition-colors">Real Estate</a>
             <a href="#" className="hover:text-white transition-colors">Lifestyle</a>
             <a href="#" className="hover:text-white transition-colors">Community</a>
             <a href="#" className="hover:text-white transition-colors">Live Events</a>
             <a href="#" className="hover:text-white transition-colors">Leaderboard</a>
           </div>
        </div>

        {/* Column 3 */}
        <div className="flex flex-col gap-6">
           <h4 className="font-cinzel text-white text-[12px] tracking-[0.2em]">RESOURCES</h4>
           <div className="flex flex-col gap-3 font-inter text-sm text-[#666]">
             <a href="#" className="hover:text-white transition-colors">Blog</a>
             <a href="#" className="hover:text-white transition-colors">Podcast</a>
             <a href="#" className="hover:text-white transition-colors">YouTube</a>
             <a href="#" className="hover:text-white transition-colors">Free Training</a>
             <a href="#" className="hover:text-white transition-colors">Crypto Calculator</a>
             <a href="#" className="hover:text-white transition-colors">Wealth Tracker</a>
             <a href="#" className="hover:text-white transition-colors">Reading List</a>
             <a href="#" className="hover:text-white transition-colors">Success Stories</a>
             <a href="#" className="hover:text-white transition-colors">Affiliate Program</a>
           </div>
        </div>

        {/* Column 4 */}
        <div className="flex flex-col gap-6">
           <h4 className="font-cinzel text-white text-[12px] tracking-[0.2em]">COMPANY</h4>
           <div className="flex flex-col gap-3 font-inter text-sm text-[#666]">
             <a href="#" className="hover:text-white transition-colors">About VELIONER</a>
             <a href="#" className="hover:text-white transition-colors">Meet the Mentors</a>
             <a href="#" className="hover:text-white transition-colors">Press</a>
             <a href="#" className="hover:text-white transition-colors">Careers</a>
             <a href="#" className="hover:text-white transition-colors">Partner With Us</a>
             <a href="#" className="hover:text-white transition-colors mt-4">Terms of Service</a>
             <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
           </div>
        </div>

      </div>

      <div className="max-w-[1920px] mx-auto w-full pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
         <span className="font-inter text-[#666] text-xs">© 2026 VELIONER. All rights reserved.</span>
         <span className="font-cinzel text-white text-[10px] tracking-[0.2em] uppercase text-center">Built for winners. By winners.</span>
         <div className="flex gap-4 opacity-50">
           <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V6h16v12zM4 10h16v2H4z"/></svg>
           <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor"><circle cx="8" cy="12" r="6"/><circle cx="16" cy="12" r="6" fillOpacity="0.5"/></svg>
           <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z"/></svg> 
         </div>
      </div>

    </footer>
  );
}
