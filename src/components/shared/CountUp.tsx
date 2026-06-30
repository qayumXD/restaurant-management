"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

interface CountUpProps {
  value: number;
  duration?: number;
  formatValue?: (val: number) => string;
  className?: string;
}

export function CountUp({ value, duration = 1.5, formatValue, className }: CountUpProps) {
  const [hasMounted, setHasMounted] = useState(false);
  const springValue = useSpring(0, {
    duration: duration * 1000,
    bounce: 0,
  });

  useEffect(() => {
    setHasMounted(true);
    springValue.set(value);
  }, [value, springValue]);

  const displayValue = useTransform(springValue, (current) => {
    if (formatValue) {
      return formatValue(current);
    }
    return Math.round(current).toString();
  });

  if (!hasMounted) return <span className={className}>{formatValue ? formatValue(0) : 0}</span>;

  return <motion.span className={className}>{displayValue}</motion.span>;
}
