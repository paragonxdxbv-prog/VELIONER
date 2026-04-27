import { useCountUp } from '../../hooks/useCountUp';

interface StatProps {
  end: number;
  suffix?: string;
  prefix?: string;
  label: string;
  duration?: number;
  isFloat?: boolean;
}

export default function Stat({ end, suffix = "", prefix = "", label, duration = 2, isFloat = false }: StatProps) {
  // Use scale factor for floats
  const scaledEnd = isFloat ? end * 10 : end;
  const { count, ref } = useCountUp(scaledEnd, duration);
  
  const displayCount = isFloat ? (count / 10).toFixed(1) : (end >= 1000 ? count.toLocaleString() : count);

  return (
    <div ref={ref} className="flex flex-col gap-1">
      <div className="font-mono text-white text-3xl sm:text-4xl">
        {prefix}{displayCount}{suffix}
      </div>
      <div className="font-inter text-[#666] text-sm uppercase tracking-wide">
        {label}
      </div>
    </div>
  );
}
