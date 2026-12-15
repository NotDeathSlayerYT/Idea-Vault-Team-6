import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, LayoutGrid } from 'lucide-react';
import { SLIDES } from './data/assets';
import { PopupData, PopupModal } from './components/PopupModal';
import { FloatingBills } from './components/FloatingBills';
import { SlideStart } from './slides/SlideStart';
import { SlideCharacters } from './slides/SlideCharacters';
import { SlideMayaJourney } from './slides/SlideMayaJourney';
import { SlideJordanJourney } from './slides/SlideJordanJourney';
import { SlideRealityCheck } from './slides/SlideRealityCheck';
import { SlideEstimates } from './slides/SlideEstimates';
import { SlideDebate } from './slides/SlideDebate';
import { SlideWinner } from './slides/SlideWinner';
import { SlideWhy } from './slides/SlideWhy';
import { SlideThankYou } from './slides/SlideThankYou';

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 48 : -48,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
};

interface TransitionBill {
  id: number;
  label: '$100' | '₹500';
  fromX: string;
  fromY: string;
}

export default function App() {
  const [[slideIndex, direction], setSlideState] = useState<[number, number]>([0, 1]);
  const [popup, setPopup] = useState<PopupData | null>(null);
  const [flyingBill, setFlyingBill] = useState<TransitionBill | null>(null);
  const swapTimerRef = useRef<number | null>(null);
  const clearTimerRef = useRef<number | null>(null);

  const totalSlides = SLIDES.length;

  useEffect(() => {
    return () => {
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
      if (clearTimerRef.current) window.clearTimeout(clearTimerRef.current);
    };
  }, []);

  const goToSlide = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, index));
      if (clamped === slideIndex) return;

      const isForward = clamped > slideIndex;
      const billId = Date.now();
      const label: '$100' | '₹500' = clamped % 2 === 0 ? '₹500' : '$100';

      setPopup(null);
      setFlyingBill({
        id: billId,
        label,
        fromX: isForward ? '38vw' : '-38vw',
        fromY: clamped % 3 === 0 ? '-28vh' : '26vh',
      });

      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
      if (clearTimerRef.current) window.clearTimeout(clearTimerRef.current);

      // Change slide smoothly as the smaller flying bill drifts through center
      swapTimerRef.current = window.setTimeout(() => {
        setSlideState([clamped, isForward ? 1 : -1]);
      }, 460);

      clearTimerRef.current = window.setTimeout(() => {
        setFlyingBill(null);
      }, 1100);
    },
    [slideIndex, totalSlides]
  );

  const goNext = useCallback(() => goToSlide(slideIndex + 1), [goToSlide, slideIndex]);
  const goPrev = useCallback(() => goToSlide(slideIndex - 1), [goToSlide, slideIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (popup) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, popup]);

  const openSlideSwitcher = () => {
    setPopup({
      kicker: 'Slide Menu',
      title: 'Jump straight to a slide',
      accent: 'maya',
      buttonLabel: 'Stay here',
      body: (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {SLIDES.map((s, idx) => {
            const active = idx === slideIndex;
            return (
              <motion.button
                key={s.id}
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => goToSlide(idx)}
                className={`cursor-pointer rounded-xl border px-3.5 py-3 text-left transition-colors ${
                  active
                    ? 'border-yellow-400 bg-yellow-400 text-black gold-glow'
                    : 'border-zinc-800 bg-zinc-900/90 text-zinc-200 hover:border-yellow-400/60 hover:text-white'
                }`}
              >
                <div
                  className={`font-mono text-[11px] font-semibold ${
                    active ? 'text-black/70' : 'text-yellow-400'
                  }`}
                >
                  {s.label}
                </div>
                <div className="mt-0.5 text-sm font-bold">{s.shortTitle}</div>
              </motion.button>
            );
          })}
        </div>
      ),
    });
  };

  const renderSlide = () => {
    switch (slideIndex) {
      case 0:
        return <SlideStart onNext={goNext} onOpenPopup={setPopup} />;
      case 1:
        return (
          <SlideCharacters
            onNext={goNext}
            onJumpToSlide={goToSlide}
            onOpenPopup={setPopup}
          />
        );
      case 2:
        return <SlideMayaJourney onNext={goNext} onOpenPopup={setPopup} />;
      case 3:
        return <SlideJordanJourney onNext={goNext} onOpenPopup={setPopup} />;
      case 4:
        return <SlideRealityCheck onNext={goNext} onOpenPopup={setPopup} />;
      case 5:
        return <SlideEstimates onNext={goNext} onOpenPopup={setPopup} />;
      case 6:
        return <SlideDebate onNext={goNext} onOpenPopup={setPopup} />;
      case 7:
        return <SlideWinner onNext={goNext} onOpenPopup={setPopup} />;
      case 8:
        return <SlideWhy onNext={goNext} onOpenPopup={setPopup} />;
      case 9:
        return <SlideThankYou onRestart={() => goToSlide(0)} onOpenPopup={setPopup} />;
      default:
        return <SlideStart onNext={goNext} onOpenPopup={setPopup} />;
    }
  };

  const progressPct = ((slideIndex + 1) / totalSlides) * 100;

  return (
    <div className="stage-bg relative flex min-h-screen flex-col text-white">
      <FloatingBills />

      {/* Top 3-zone header bar */}
      <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-[#070709]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
          {/* Zone 1: Brand wordmark */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => goToSlide(0)}
            className="cursor-pointer font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            Money <span className="text-yellow-400 gold-text-glow">vs.</span> Time
          </motion.button>

          {/* Zone 2: Clean single-line chapter links with sliding gold underline */}
          <nav className="hidden items-center gap-6 text-sm font-semibold text-zinc-400 md:flex">
            {[
              { label: 'Characters', idx: 1 },
              { label: 'Micah', idx: 2 },
              { label: 'Liam', idx: 3 },
              { label: 'Reality Check', idx: 4 },
              { label: 'Debate', idx: 6 },
              { label: 'Winner', idx: 7 },
            ].map((item) => {
              const isActive = slideIndex === item.idx;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => goToSlide(item.idx)}
                  className={`relative cursor-pointer whitespace-nowrap shrink-0 py-1 transition-colors ${
                    isActive ? 'text-yellow-400' : 'hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-gold-underline"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-x-0 -bottom-[2px] h-0.5 rounded-full bg-yellow-400 shadow-[0_0_10px_#FACC15]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Slide overview button */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={openSlideSwitcher}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-yellow-400/40 bg-zinc-900 px-3.5 py-2 font-mono text-xs font-bold text-yellow-400 transition-colors hover:border-yellow-400 hover:bg-yellow-400/10 whitespace-nowrap shrink-0 tabular-nums"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            {slideIndex + 1} / {totalSlides}
          </motion.button>
        </div>

        {/* Continuous glowing gold progress beam along header bottom */}
        <div className="h-[2px] w-full bg-zinc-900">
          <motion.div
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="h-full bg-gradient-to-r from-yellow-500 via-yellow-300 to-yellow-400 shadow-[0_0_12px_#FACC15]"
          />
        </div>
      </header>

      {/* Main Slide Canvas with 3D directional slide transitions */}
      <main
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center overflow-x-clip px-5 py-8 sm:px-8 sm:py-10"
        style={{ perspective: 1200 }}
      >
        {/* Golden light sweep triggered on every slide change */}
        <motion.div
          key={`sweep-${slideIndex}`}
          initial={{ x: direction >= 0 ? '-100%' : '100%', opacity: 0.45 }}
          animate={{ x: direction >= 0 ? '100%' : '-100%', opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed inset-y-0 left-0 z-20 w-1/3 bg-gradient-to-r from-transparent via-yellow-400/12 to-transparent"
          aria-hidden="true"
        />

        <LayoutGroup>
          <motion.div
            key={slideIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            transition={{
              duration: 0.42,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="w-full"
          >
            {renderSlide()}
          </motion.div>
        </LayoutGroup>
      </main>

      {/* Bottom Slide Control Bar */}
      <footer className="relative z-20 border-t border-zinc-800/80 bg-[#070709]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <motion.button
            type="button"
            whileHover={{ scale: slideIndex === 0 ? 1 : 1.04, x: slideIndex === 0 ? 0 : -2 }}
            whileTap={{ scale: slideIndex === 0 ? 1 : 0.95 }}
            onClick={goPrev}
            disabled={slideIndex === 0}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-white disabled:cursor-not-allowed disabled:opacity-30 whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="h-4 w-4" />
            Back
          </motion.button>

          {/* Animated progress pills */}
          <div
            className="hidden flex-1 items-center justify-center gap-1.5 sm:flex"
            aria-label="Slide progress"
          >
            {SLIDES.map((s, idx) => (
              <motion.button
                key={s.id}
                type="button"
                layout
                whileHover={{ scale: 1.25 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => goToSlide(idx)}
                title={`Slide ${s.id}: ${s.shortTitle}`}
                aria-label={`Go to slide ${s.id}: ${s.shortTitle}`}
                className={`h-2 cursor-pointer rounded-full transition-colors ${
                  idx === slideIndex
                    ? 'w-9 bg-yellow-400 shadow-[0_0_12px_rgba(250,204,21,0.85)]'
                    : idx < slideIndex
                      ? 'w-4 bg-yellow-400/45 hover:bg-yellow-400/75'
                      : 'w-4 bg-zinc-800 hover:bg-zinc-600'
                }`}
              />
            ))}
          </div>

          <motion.button
            type="button"
            whileHover={{
              scale: slideIndex === totalSlides - 1 ? 1 : 1.04,
              x: slideIndex === totalSlides - 1 ? 0 : 2,
            }}
            whileTap={{ scale: slideIndex === totalSlides - 1 ? 1 : 0.95 }}
            onClick={goNext}
            disabled={slideIndex === totalSlides - 1}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-yellow-400 px-5 py-2 text-sm font-bold text-black transition-colors hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-30 gold-glow whitespace-nowrap shrink-0"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </motion.button>
        </div>
      </footer>

      {/* Flying ₹500 / $100 transition banknote with synchronized fade-to-black veil */}
      <AnimatePresence>
        {flyingBill && (
          <motion.div
            key={flyingBill.id}
            className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center overflow-hidden"
            style={{ perspective: 1000 }}
            aria-hidden="true"
          >
            {/* Fade-to-black curtain synced with bill passing through center */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.96, 0.96, 0] }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 1.05,
                times: [0, 0.36, 0.56, 1],
                ease: 'easeInOut',
              }}
              className="absolute inset-0 bg-[#050507]"
            />

            <motion.div
              initial={{
                x: flyingBill.fromX,
                y: flyingBill.fromY,
                scale: 0.3,
                rotate: -18,
                rotateY: -30,
                opacity: 0,
              }}
              animate={{
                x: [flyingBill.fromX, '0vw', '0vw'],
                y: [flyingBill.fromY, '0vh', '-14vh'],
                scale: [0.3, 1.45, 0.25],
                rotate: [-18, 0, 12],
                rotateY: [-30, 0, 26],
                opacity: [0, 1, 0],
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 1.05,
                times: [0, 0.44, 1],
                ease: 'easeInOut',
              }}
              className="relative z-10 flex h-14 w-28 items-center justify-center rounded-lg border-2 border-yellow-300 bg-gradient-to-br from-[#1C1808] via-[#111116] to-[#261E06] shadow-[0_0_38px_rgba(250,204,21,0.85),0_0_18px_rgba(250,204,21,0.6)]"
            >
              <div className="flex h-[78%] w-[86%] items-center justify-center rounded-md border border-dashed border-yellow-400/75">
                <span className="font-mono text-base font-bold tracking-tight text-yellow-300 drop-shadow-[0_0_8px_#FACC15]">
                  {flyingBill.label}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <PopupModal popup={popup} onClose={() => setPopup(null)} />
    </div>
  );
}
