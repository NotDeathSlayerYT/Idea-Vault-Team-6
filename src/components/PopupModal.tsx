import { ReactNode, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';

export interface PopupData {
  kicker?: string;
  title: string;
  accent?: 'maya' | 'jordan' | 'slate';
  body: ReactNode;
  buttonLabel?: string;
}

interface PopupModalProps {
  popup: PopupData | null;
  onClose: () => void;
}

export function PopupModal({ popup, onClose }: PopupModalProps) {
  useEffect(() => {
    if (!popup) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [popup, onClose]);

  const accentText =
    popup?.accent === 'maya'
      ? 'text-yellow-400'
      : popup?.accent === 'jordan'
        ? 'text-orange-400'
        : 'text-yellow-300';

  const borderClass =
    popup?.accent === 'jordan'
      ? 'border-orange-400/50 shadow-[0_0_45px_-10px_rgba(251,146,60,0.45)]'
      : 'border-yellow-400/50 shadow-[0_0_45px_-10px_rgba(250,204,21,0.45)]';

  return (
    <AnimatePresence>
      {popup && (
        <motion.div
          key="popup-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={popup.title}
        >
          <motion.div
            key="popup-card"
            initial={{ opacity: 0, scale: 0.88, y: 22, rotate: -0.6 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={{ type: 'spring', stiffness: 420, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-lg overflow-hidden rounded-3xl border bg-[#111116] p-6 sm:p-8 ${borderClass}`}
          >
            {/* Subtle top glow shimmer line */}
            <div
              className={`absolute inset-x-0 top-0 h-1 ${
                popup.accent === 'jordan'
                  ? 'bg-gradient-to-r from-transparent via-orange-400 to-transparent'
                  : 'bg-gradient-to-r from-transparent via-yellow-400 to-transparent'
              }`}
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close popup"
              className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-zinc-800/80 text-zinc-300 transition-all hover:scale-105 hover:bg-yellow-400 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
            >
              <X className="h-5 w-5" />
            </button>

            {popup.kicker && (
              <p className={`mb-1.5 text-xs font-bold tracking-wide ${accentText}`}>
                {popup.kicker}
              </p>
            )}
            <h3 className="pr-10 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {popup.title}
            </h3>
            <div className="mt-5 text-[15px] leading-relaxed text-zinc-200">
              {popup.body}
            </div>
            <div className="mt-7 flex justify-end border-t border-zinc-800 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-xl bg-yellow-400 px-6 py-2.5 text-sm font-bold text-black transition-all hover:bg-yellow-300 active:scale-95 gold-glow whitespace-nowrap"
              >
                {popup.buttonLabel ?? 'Nice! Close'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
