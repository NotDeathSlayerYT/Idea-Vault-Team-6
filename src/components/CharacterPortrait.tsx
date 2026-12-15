import { useState } from 'react';
import { motion } from 'motion/react';
import { User } from 'lucide-react';

interface CharacterPortraitProps {
  src: string;
  alt: string;
  name: string;
  accent?: 'maya' | 'jordan';
  className?: string;
}

export function CharacterPortrait({
  src,
  alt,
  name,
  accent = 'maya',
  className = '',
}: CharacterPortraitProps) {
  const [failed, setFailed] = useState(false);

  const frameClass =
    accent === 'maya'
      ? 'border-yellow-400/75 shadow-[0_0_26px_-6px_rgba(250,204,21,0.55)]'
      : 'border-orange-400/75 shadow-[0_0_26px_-6px_rgba(251,146,60,0.5)]';

  // Unique shared-element ID so Framer Motion flies & morphs each character smoothly across slides!
  const sharedId = `character-morph-${accent === 'maya' ? 'micah' : 'liam'}`;

  if (failed) {
    return (
      <motion.div
        layoutId={sharedId}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        className={`flex flex-col items-center justify-center rounded-2xl border-2 bg-zinc-900 ${frameClass} ${className}`}
      >
        <User className="h-12 w-12 text-yellow-400/70" />
        <span className="mt-2 font-display text-lg font-bold text-white">{name}</span>
      </motion.div>
    );
  }

  return (
    <motion.div
      layoutId={sharedId}
      transition={{ type: 'spring', stiffness: 250, damping: 28 }}
      className={`overflow-hidden rounded-2xl border-2 bg-black ${frameClass} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover object-top select-none"
      />
    </motion.div>
  );
}
