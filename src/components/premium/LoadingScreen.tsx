import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { loaderMarquee } from '../../data/premiumPortfolio';

type LoadingScreenProps = {
  onComplete: () => void;
};

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);
  const particles = useMemo(
    () =>
      Array.from({ length: 28 }, (_, index) => ({
        id: index,
        left: (index * 37) % 100,
        top: (index * 53) % 100,
        delay: (index % 9) * 0.18,
        size: 2 + (index % 4),
      })),
    [],
  );

  useEffect(() => {
    const started = performance.now();
    let frame = 0;

    const tick = (time: number) => {
      const elapsed = time - started;
      const next = Math.min(100, Math.round((elapsed / 1750) * 100));
      setProgress(next);

      if (next >= 100) {
        window.setTimeout(onComplete, 420);
        return;
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[250] flex items-center justify-center overflow-hidden bg-[#0a0e17]"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, filter: 'blur(18px)' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="absolute inset-0 loader-grid opacity-70" />
        <div className="absolute inset-0 premium-noise opacity-40" />
        <div className="absolute inset-x-0 top-1/3 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-1/3 h-px bg-gradient-to-r from-transparent via-fuchsia-300/30 to-transparent" />

        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            className="absolute rounded-full bg-cyan-200"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              width: particle.size,
              height: particle.size,
            }}
            animate={{
              y: [-12, 18, -12],
              opacity: [0.12, 0.9, 0.12],
              scale: [0.8, 1.8, 0.8],
            }}
            transition={{ duration: 3.2, repeat: Infinity, delay: particle.delay, ease: 'easeInOut' }}
          />
        ))}

        <motion.div
          className="relative w-[min(88vw,720px)] text-center"
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-10 overflow-hidden border-y border-white/10 py-3">
            <motion.div
              className="flex min-w-max gap-8 text-xs font-semibold uppercase text-cyan-100/70"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            >
              {[...loaderMarquee, ...loaderMarquee, ...loaderMarquee, ...loaderMarquee].map((item, index) => (
                <span key={`${item}-${index}`} className="whitespace-nowrap">
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          <p className="mb-4 text-xs font-semibold uppercase text-teal-200/70">Initializing mobile systems</p>
          <div className="font-display text-7xl font-black text-white md:text-9xl">{progress}%</div>
          <div className="mx-auto mt-8 h-1 max-w-xl overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-teal-300 via-cyan-300 to-fuchsia-300"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.22 }}
            />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LoadingScreen;
