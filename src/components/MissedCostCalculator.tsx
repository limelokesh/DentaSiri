import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SITE } from '../data/site';
import { CountUpNumber, RevealBlock, WordReveal } from './MotionPrimitives';

export function MissedCostCalculator() {
  const prefersReduced = useReducedMotion();
  const [patientsPerMonth, setPatientsPerMonth] = useState(200);
  const [missedShare, setMissedShare] = useState(15);
  const [averageBill, setAverageBill] = useState(1500);

  const missedCount = Math.round((patientsPerMonth * missedShare) / 100);
  const lostPerMonth = missedCount * averageBill;
  const lostPerYear = lostPerMonth * 12;

  return (
    <section
      id="calculator"
      className="bg-[#F4F2EC] py-20 sm:py-28 px-5 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl mb-10 sm:mb-14">
          <WordReveal
            as="h2"
            text="What missed appointments cost you"
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0F2A22] leading-[1.08]"
          />
          <RevealBlock delay={0.12}>
            <p className="mt-4 text-base sm:text-lg text-[#0F2A22]/75 leading-relaxed">
              Move the sliders to match your clinic and see what unanswered or missed visits add up to.
            </p>
          </RevealBlock>
        </div>

        <RevealBlock delay={0.16}>
          <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-[24px] bg-white shadow-sm shadow-[#0F2A22]/6 border border-[#0F2A22]/8">
            {/* Left: sliders */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#0F2A22] mb-6">
                Your numbers
              </p>

              <div className="space-y-8">
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-3">
                    <label
                      htmlFor="patients-slider"
                      className="text-sm sm:text-base font-medium text-[#0F2A22]"
                    >
                      Patients a month
                    </label>
                    <span className="font-display text-xl sm:text-2xl font-bold text-[#0F2A22] tabular-nums">
                      {patientsPerMonth}
                    </span>
                  </div>
                  <input
                    id="patients-slider"
                    type="range"
                    min={40}
                    max={600}
                    step={10}
                    value={patientsPerMonth}
                    onChange={(e) => setPatientsPerMonth(Number(e.target.value))}
                    className="brand-slider"
                  />
                  <div className="mt-1.5 flex justify-between text-xs text-[#0F2A22]/55 tabular-nums">
                    <span>40</span>
                    <span>600</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-3">
                    <label
                      htmlFor="missed-slider"
                      className="text-sm sm:text-base font-medium text-[#0F2A22]"
                    >
                      Share who miss their appointment
                    </label>
                    <span className="font-display text-xl sm:text-2xl font-bold text-[#0F2A22] tabular-nums">
                      {missedShare}%
                    </span>
                  </div>
                  <input
                    id="missed-slider"
                    type="range"
                    min={5}
                    max={40}
                    step={1}
                    value={missedShare}
                    onChange={(e) => setMissedShare(Number(e.target.value))}
                    className="brand-slider"
                  />
                  <div className="mt-1.5 flex justify-between text-xs text-[#0F2A22]/55 tabular-nums">
                    <span>5%</span>
                    <span>40%</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-3">
                    <label
                      htmlFor="bill-slider"
                      className="text-sm sm:text-base font-medium text-[#0F2A22]"
                    >
                      Average bill
                    </label>
                    <span className="font-display text-xl sm:text-2xl font-bold text-[#0F2A22] tabular-nums">
                      ₹{new Intl.NumberFormat('en-IN').format(averageBill)}
                    </span>
                  </div>
                  <input
                    id="bill-slider"
                    type="range"
                    min={500}
                    max={10000}
                    step={100}
                    value={averageBill}
                    onChange={(e) => setAverageBill(Number(e.target.value))}
                    className="brand-slider"
                  />
                  <div className="mt-1.5 flex justify-between text-xs text-[#0F2A22]/55 tabular-nums">
                    <span>₹500</span>
                    <span>₹10,000</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: results on deep green surface */}
            <div className="lg:col-span-5 bg-[#0F2A22] text-[#F4F2EC] p-6 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-medium text-[#F4F2EC]/70">
                    Lost every month
                  </p>
                  <p className="mt-1 font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
                    <CountUpNumber value={lostPerMonth} prefix="₹" />
                  </p>
                  <p className="mt-1 text-xs text-[#F4F2EC]/60 tabular-nums">
                    About {missedCount} missed appointments each month
                  </p>
                </div>

                <div className="h-px w-full bg-[#F4F2EC]/12" />

                <div>
                  <p className="text-sm font-medium text-[#F4F2EC]/70">
                    Lost every year
                  </p>
                  <p className="mt-1 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#C8F26B]">
                    <CountUpNumber value={lostPerYear} prefix="₹" />
                  </p>
                </div>
              </div>

              <div>
                <p className="text-sm text-[#F4F2EC]/75 mb-5">
                  Your estimate. We go through it on the free audit call.
                </p>
                <motion.a
                  href={SITE.bookingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  className="inline-flex w-full min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#C8F26B] px-6 py-3.5 text-sm sm:text-base font-bold text-[#0F2A22] transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F26B]"
                >
                  <span>Book a free audit call</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </motion.a>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
