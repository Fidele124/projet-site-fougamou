import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  maxWidth?: string;
}
export function Modal({
  open,
  onClose,
  title,
  children,
  maxWidth = 'max-w-2xl'
}: ModalProps) {
  return (
    <AnimatePresence>
      {open &&
      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        exit={{
          opacity: 0
        }}
        className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-ink/50 backdrop-blur-sm p-4 py-10"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={title}>
        
          <motion.div
          initial={{
            opacity: 0,
            scale: 0.96,
            y: 12
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            scale: 0.96,
            y: 12
          }}
          transition={{
            duration: 0.2
          }}
          className={`w-full ${maxWidth} bg-white rounded-2xl shadow-2xl`}
          onClick={(e) => e.stopPropagation()}>
          
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h2 className="text-lg font-display font-bold text-ink">
                {title}
              </h2>
              <button
              onClick={onClose}
              className="p-2 rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
              aria-label="Fermer">
              
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">{children}</div>
          </motion.div>
        </motion.div>
      }
    </AnimatePresence>);

}