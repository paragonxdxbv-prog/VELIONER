import { useRef, useEffect } from 'react';

export function useMagneticButton(strength: number = 0.5) {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = node.getBoundingClientRect();
      const h = rect.width / 2;
      const w = rect.height / 2;
      const x = e.clientX - rect.left - h;
      const y = e.clientY - rect.top - w;

      node.style.transform = `translate(${x * strength}px, ${y * strength}px) scale(1.03)`;
    };

    const handleMouseLeave = () => {
      node.style.transform = 'translate(0px, 0px) scale(1)';
    };

    node.addEventListener('mousemove', handleMouseMove);
    node.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      node.removeEventListener('mousemove', handleMouseMove);
      node.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength]);

  return ref;
}
