import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { formatTemplate } from '../i18n/translations';
import { useI18n } from '../hooks/useI18n';

interface ConfirmResetModalProps {
  isOpen: boolean;
  lessonCount?: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ConfirmResetModal: React.FC<ConfirmResetModalProps> = ({
  isOpen,
  lessonCount = 18,
  onCancel,
  onConfirm,
}) => {
  const { t } = useI18n();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-xs p-4"
          onClick={onCancel}
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FCF8F0] dark:bg-[#161B24] rounded-2xl max-w-sm w-full p-6 shadow-xl border border-[#DFD2BC] dark:border-[#2B3544]"
          >
            <h3 id="reset-modal-title" className="hanzi-serif text-lg font-bold text-[#231A14] dark:text-slate-100">
              {t.resetModalTitle}
            </h3>
            <p className="text-sm text-[#5E4E40] dark:text-slate-300 mt-2 leading-relaxed">
              {formatTemplate(t.resetModalDesc, { count: lessonCount })}
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <motion.button
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={onCancel}
                className="px-4 py-2 rounded-xl text-sm font-medium text-[#5E4E40] dark:text-slate-300 hover:bg-[#EFE6D5] dark:hover:bg-[#232D3D] transition-colors cursor-pointer"
              >
                {t.cancel}
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={onConfirm}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-crimson-600 text-white hover:bg-crimson-700 transition-colors cursor-pointer"
              >
                {t.confirmReset}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
