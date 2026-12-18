import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

interface WordRevealProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  delay?: number;
  immediate?: boolean;
}

export function WordReveal({
  text,
  className = '',
  as = 'h2',
  delay = 0,
  immediate = false,
}: WordRevealProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');
  const Tag = as;

  if (prefersReduced) {
    return (
      <Tag className={className} style={{ textWrap: 'balance' }}>
        {text}
      </Tag>
    );
  }

  return (
    <Tag className={className} style={{ textWrap: 'balance' }}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-top mr-[0.26em] last:mr-0"
        >
          <motion.span
            className="inline-block"
            initial={{ y: '105%', opacity: 0 }}
            animate={immediate ? { y: '0%', opacity: 1 } : undefined}
            whileInView={immediate ? undefined : { y: '0%', opacity: 1 }}
            viewport={immediate ? undefined : { once: true, amount: 0.2 }}
            transition={{
              duration: 0.62,
              delay: delay + index * 0.045,
              ease: EASE_OUT,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
}

export function RevealBlock({
  children,
  className = '',
  delay = 0,
  y = 22,
  immediate = false,
}: RevealBlockProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={immediate ? { opacity: 1, y: 0 } : undefined}
      whileInView={immediate ? undefined : { opacity: 1, y: 0 }}
      viewport={immediate ? undefined : { once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

interface PhotoRevealProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  curtainColor?: string;
  priority?: boolean;
}

export function PhotoReveal({
  src,
  alt,
  width,
  height,
  className = '',
  curtainColor = '#0F2A22',
  priority = false,
}: PhotoRevealProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasError, setHasError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Gentle scroll-linked vertical parallax (transform only)
  const driftY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-[24px] bg-[#173A30] aspect-[3/2] ${className}`}
    >
      {!hasError ? (
        <motion.img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          style={prefersReduced ? undefined : { y: driftY, scale: 1.07 }}
          className="h-full w-full object-cover will-change-transform"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#173A30] p-6 text-center text-[#F4F2EC]/80">
          <span className="font-display text-base font-medium">{alt}</span>
        </div>
      )}

      {/* Soft wipe curtain using transform + opacity only */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 origin-right"
          style={{ backgroundColor: curtainColor }}
          initial={{ scaleX: 1, opacity: 1 }}
          whileInView={{ scaleX: 0, opacity: 0.92 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.78, ease: EASE_OUT }}
        />
      )}
    </div>
  );
}

interface CountUpNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
  className?: string;
}

export function CountUpNumber({
  value,
  prefix = '',
  suffix = '',
  locale = 'en-IN',
  className = '',
}: CountUpNumberProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [displayValue, setDisplayValue] = useState(value);
  const prevValueRef = useRef(value);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(value);
      prevValueRef.current = value;
      return;
    }

    const from = inView ? prevValueRef.current : 0;
    const controls = animate(from, value, {
      duration: 0.55,
      ease: EASE_OUT,
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });
    prevValueRef.current = value;

    return () => controls.stop();
  }, [value, inView, prefersReduced]);

  const formatted = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
  }).format(prefersReduced ? value : displayValue);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
