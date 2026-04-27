import { motion } from 'motion/react';
import { useRef, useEffect, useState, ReactNode } from 'react';
import { useInView } from 'motion/react';

export function SectionTitle({ children, className = "" }: { children: ReactNode, className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (isInView) setActive(true);
  }, [isInView]);

  return (
    <h2 
      ref={ref}
      data-text={typeof children === 'string' ? children : ""}
      className={`font-cinzel text-white text-[28px] md:text-[36px] tracking-widest ${typeof children === 'string' ? 'reveal-wipe' : ''} ${active ? 'active' : ''} ${className}`}
    >
      {typeof children === 'string' ? children : (
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={active ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {children}
        </motion.span>
      )}
    </h2>
  );
}
