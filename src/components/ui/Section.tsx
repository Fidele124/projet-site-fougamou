import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';
interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  align?: 'left' | 'center';
  containerClass?: string;
  bgClass?: string;
}
export function Section({
  id,
  className,
  children,
  title,
  subtitle,
  eyebrow,
  align = 'center',
  containerClass,
  bgClass = 'bg-background'
}: SectionProps) {
  return (
    <section id={id} className={cn('py-20 md:py-28', bgClass, className)}>
      <div className={cn('container mx-auto px-4 md:px-6', containerClass)}>
        {(title || subtitle || eyebrow) &&
        <div
          className={cn(
            'mb-12 md:mb-16 max-w-3xl',
            align === 'center' ? 'mx-auto text-center' : 'text-left'
          )}>
          
            {eyebrow &&
          <motion.span
            initial={{
              opacity: 0,
              y: 10
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            className="inline-block text-accent font-semibold tracking-wider uppercase text-sm mb-3">
            
                {eyebrow}
              </motion.span>
          }
            {title &&
          <motion.h2
            initial={{
              opacity: 0,
              y: 10
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: 0.1
            }}
            className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary mb-4">
            
                {title}
              </motion.h2>
          }
            {subtitle &&
          <motion.p
            initial={{
              opacity: 0,
              y: 10
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: 0.2
            }}
            className="text-lg text-slate-600">
            
                {subtitle}
              </motion.p>
          }
          </div>
        }
        {children}
      </div>
    </section>);

}