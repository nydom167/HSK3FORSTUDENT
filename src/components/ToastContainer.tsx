import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { ToastItem } from '../types/hsk';

interface ToastContainerProps {
  toasts: ToastItem[];
}

const TONE_CLASSES: Record<ToastItem['tone'], string> = {
  slate: 'bg-[#2C2118] dark:bg-slate-800 text-white border border-[#4D3B2C] dark:border-slate-600',
  emerald: 'bg-jade-700 dark:bg-emerald-800 text-white border border-jade-500/40 dark:border-emerald-500/40',
  crimson: 'bg-crimson-600 text-white border border-crimson-500/40',
  amber: 'bg-bronze-600 dark:bg-amber-700 text-white border border-bronze-400/40 dark:border-amber-500/40',
};

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts }) => {
  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 end-5 z-50 flex flex-col gap-2 pointer-events-none"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className={`${TONE_CLASSES[toast.tone]} px-4 py-2.5 rounded-xl shadow-lg text-xs sm:text-sm font-medium pointer-events-auto`}
          >
            {toast.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
