import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { HOW_IT_WORKS_STEPS } from '../data/site';
import { RevealBlock, WordReveal } from './MotionPrimitives';

export function HowItWorks() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 78%', 'end 52%'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="bg-[#0F2A22] text-[#F4F2EC] py-20 sm:py-28 px-5 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl mb-14 sm:mb-20">
          <WordReveal
            as="h2"
            text="How you get started with us"
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08]"
          />
          <RevealBlock delay={0.1}>
            <p className="mt-4 text-base sm:text-lg text-[#F4F2EC]/75 leading-relaxed">
              Three plain steps from your first call to live WhatsApp replies you have reviewed yourself.
            </p>
          </RevealBlock>
        </div>

        <div className="relative">
          {/* Desktop horizontal connecting highlight line */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-7 left-7 right-7 h-1 rounded-full bg-[#F4F2EC]/14 overflow-hidden"
          >
            <motion.div
              className="h-full w-full origin-left bg-[#C8F26B]"
              style={prefersReduced ? { scaleX: 1 } : { scaleX: lineScale }}
            />
          </div>

          {/* Mobile vertical connecting highlight line */}
          <div
            aria-hidden="true"
            className="md:hidden absolute top-7 bottom-7 left-[27px] w-1 rounded-full bg-[#F4F2EC]/14 overflow-hidden"
          >
            <motion.div
              className="h-full w-full origin-top bg-[#C8F26B]"
              style={prefersReduced ? { scaleY: 1 } : { scaleY: lineScale }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 relative">
            {HOW_IT_WORKS_STEPS.map((item, idx) => (
              <RevealBlock
                key={item.step}
                delay={idx * 0.12}
                className="flex md:flex-col items-start gap-5 md:gap-6"
              >
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#C8F26B] font-display text-lg font-bold text-[#0F2A22] ring-8 ring-[#0F2A22]">
                  {item.step}
                </div>
                <div className="pt-1 md:pt-0">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#F4F2EC]/75 leading-relaxed max-w-sm">
                    {item.body}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
