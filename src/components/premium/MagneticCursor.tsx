import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const interactiveSelector = 'a, button, [data-cursor="magnetic"], [data-cursor="interactive"]';

const MagneticCursor = () => {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 540, damping: 42, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 540, damping: 42, mass: 0.4 });
  const magneticTarget = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      return undefined;
    }

    const handleMove = (event: MouseEvent) => {
      setVisible(true);
      cursorX.set(event.clientX - 9);
      cursorY.set(event.clientY - 9);

      if (!magneticTarget.current) return;
      const box = magneticTarget.current.getBoundingClientRect();
      const x = event.clientX - (box.left + box.width / 2);
      const y = event.clientY - (box.top + box.height / 2);
      magneticTarget.current.style.transform = `translate3d(${x * 0.16}px, ${y * 0.16}px, 0)`;
    };

    const handleOver = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest(interactiveSelector) as HTMLElement | null;
      if (!target) return;
      setHovered(true);
      magneticTarget.current = target.dataset.cursor === 'magnetic' ? target : null;
    };

    const handleOut = () => {
      setHovered(false);
      if (magneticTarget.current) {
        magneticTarget.current.style.transform = 'translate3d(0, 0, 0)';
        magneticTarget.current = null;
      }
    };

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseover', handleOver);
    document.addEventListener('mouseout', handleOut);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseout', handleOut);
    };
  }, [cursorX, cursorY]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[300] hidden rounded-full border border-cyan-200/60 mix-blend-screen md:block"
      animate={{
        opacity: visible ? 1 : 0,
        width: hovered ? 58 : 18,
        height: hovered ? 58 : 18,
        marginLeft: hovered ? -20 : 0,
        marginTop: hovered ? -20 : 0,
        backgroundColor: hovered ? 'rgba(94, 234, 212, 0.11)' : 'rgba(94, 234, 212, 0.28)',
        boxShadow: hovered
          ? '0 0 60px rgba(34, 211, 238, 0.35)'
          : '0 0 28px rgba(94, 234, 212, 0.38)',
      }}
      style={{ x: springX, y: springY }}
      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
    />
  );
};

export default MagneticCursor;
