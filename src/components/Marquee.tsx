import { useRef, useState } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';
import { MARQUEE_ROW_ONE, MARQUEE_ROW_TWO } from '../data/site';

interface TrackProps {
  items: string[];
  direction: 1 | -1;
  baseSpeedPct: number;
  hovered: boolean;
  rowVariant: 'primary' | 'secondary';
}

function MarqueeTrack({
  items,
  direction,
  baseSpeedPct,
  hovered,
  rowVariant,
}: TrackProps) {
  const prefersReduced = useReducedMotion();
  const progress = useMotionValue(direction === -1 ? 0 : -50);
  const x = useTransform(progress, (v) => `${v}%`);
  const speedFactor = useRef(1);

  useAnimationFrame((_, delta) => {
    if (prefersReduced) {
      return;
    }

    const targetFactor = hovered ? 0.28 : 1;
    speedFactor.current += (targetFactor - speedFactor.current) * 0.08;

    const move = baseSpeedPct * (delta / 1000) * speedFactor.current * direction;
    let next = progress.get() + move;

    if (direction === -1 && next <= -50) {
      next += 50;
    } else if (direction === 1 && next >= 0) {
      next -= 50;
    }

    progress.set(next);
  });

  const repeatedGroup = [...items, ...items, ...items];
  const fullTrack = [...repeatedGroup, ...repeatedGroup];

  if (prefersReduced) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4">
        {items.map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center gap-6">
            <span
              className={
                rowVariant === 'primary'
                  ? 'font-display text-2xl sm:text-4xl font-bold tracking-tight text-white whitespace-nowrap'
                  : 'font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#F4F2EC]/60 whitespace-nowrap'
              }
            >
              {item}
            </span>
            {idx < items.length - 1 && (
              <span
                className="h-2 w-2 rounded-full bg-[#C8F26B] shrink-0"
                aria-hidden="true"
              />
            )}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden">
      <motion.div
        style={{ x }}
        className="flex w-max items-center will-change-transform"
      >
        {fullTrack.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center shrink-0"
          >
            <span
              className={
                rowVariant === 'primary'
                  ? 'font-display text-[26px] sm:text-4xl lg:text-[44px] font-bold tracking-tight text-white whitespace-nowrap px-5 sm:px-7'
                  : 'font-sans text-[13px] sm:text-[17px] lg:text-[20px] font-medium uppercase tracking-[0.22em] text-[#F4F2EC]/60 whitespace-nowrap px-5 sm:px-7'
              }
            >
              {item}
            </span>
            <span
              className={`rounded-full bg-[#C8F26B] shrink-0 ${
                rowVariant === 'primary' ? 'h-2.5 w-2.5' : 'h-1.5 w-1.5'
              }`}
              aria-hidden="true"
            />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function Marquee() {
  const [hovered, setHovered] = useState(false);

  return (
    <section
      aria-label="What we set up"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="w-full overflow-hidden bg-[#091B15] py-7 sm:py-9 border-y border-[#F4F2EC]/8"
    >
      <div className="flex flex-col gap-4 sm:gap-5">
        <MarqueeTrack
          items={MARQUEE_ROW_ONE}
          direction={-1}
          baseSpeedPct={2.6}
          hovered={hovered}
          rowVariant="primary"
        />
        <MarqueeTrack
          items={MARQUEE_ROW_TWO}
          direction={1}
          baseSpeedPct={2.0}
          hovered={hovered}
          rowVariant="secondary"
        />
      </div>
    </section>
  );
}
