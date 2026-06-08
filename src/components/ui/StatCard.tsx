import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { cn } from '../../lib/utils';
interface StatCardProps {
  value: number;
  label: string;
  suffix?: string;
  prefix?: string;
  icon?: React.ReactNode;
  className?: string;
}
export function StatCard({
  value,
  label,
  suffix = '',
  prefix = '',
  icon,
  className
}: StatCardProps) {
  const [count, setCount] = useState(0);
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.5
  });
  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = value;
      const duration = 2000; // 2 seconds
      const incrementTime = duration / end * 10;
      // Simple counter animation
      const timer = setInterval(() => {
        start += Math.ceil(end / 50);
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, incrementTime);
      return () => clearInterval(timer);
    }
  }, [inView, value]);
  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={
      inView ?
      {
        opacity: 1,
        y: 0
      } :
      {
        opacity: 0,
        y: 20
      }
      }
      className={cn(
        'bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl flex flex-col items-center text-center',
        className
      )}>
      
      {icon && <div className="text-accent mb-3">{icon}</div>}
      <div className="text-3xl md:text-4xl font-display font-bold text-white mb-1">
        {prefix}
        {count.toLocaleString('fr-FR')}
        {suffix}
      </div>
      <div className="text-sm font-medium text-white/80 uppercase tracking-wider">
        {label}
      </div>
    </motion.div>);

}