import React from 'react';
import { motion } from 'framer-motion';
import { Breadcrumbs } from './Breadcrumbs';
interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs: {
    label: string;
    path?: string;
  }[];
  imageUrl?: string;
}
export function PageHeader({
  title,
  subtitle,
  breadcrumbs,
  imageUrl = 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=2572&auto=format&fit=crop'
}: PageHeaderProps) {
  return (
    <div className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      {/* Background Image & Gradient */}
      <div className="absolute inset-0 z-0">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover" />
        
        <div className="absolute inset-0 bg-gradient-to-r from-primary-950/95 via-primary-900/90 to-primary-800/80"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.5
          }}
          className="max-w-3xl">
          
          <Breadcrumbs items={breadcrumbs} light className="mb-6" />
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-4 leading-tight">
            {title}
          </h1>
          {subtitle &&
          <p className="text-lg md:text-xl text-primary-100 max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          }
        </motion.div>
      </div>
    </div>);

}