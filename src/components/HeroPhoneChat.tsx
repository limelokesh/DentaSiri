import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CheckCheck, PhoneMissed } from 'lucide-react';
import { SERVICES, SITE } from '../data/site';
import { LogoMark } from './Logo';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function HeroPhoneChat() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [visibleCount, setVisibleCount] = useState(
    prefersReduced ? SERVICES[0].chatMessages.length : 1
  );

  const activeService = SERVICES[activeIndex];
  const totalMessages = activeService.chatMessages.length;

  useEffect(() => {
    if (prefersReduced) {
      setVisibleCount(totalMessages);
      return;
    }

    setVisibleCount(1);
    const timers: number[] = [];

    for (let i = 1; i < totalMessages; i += 1) {
      const id = window.setTimeout(() => {
        setVisibleCount(i + 1);
      }, i * 1150);
      timers.push(id);
    }

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [activeIndex, totalMessages, prefersReduced]);

  useEffect(() => {
    if (prefersReduced || !autoAdvance) {
      return;
    }

    const switchTimer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % SERVICES.length);
    }, 6400);

    return () => window.clearTimeout(switchTimer);
  }, [activeIndex, autoAdvance, prefersReduced]);

  const handleSelectTab = (index: number) => {
    setAutoAdvance(false);
    setActiveIndex(index);
  };

  return (
    <div className="flex flex-col items-center lg:items-end w-full">
      {/* Interactive phone frame */}
      <div className="w-full max-w-[360px] rounded-[34px] bg-[#091B15] p-3 border border-[#F4F2EC]/12 shadow-2xl shadow-black/35">
        {/* Tabs: one per setup item */}
        <div
          role="tablist"
          aria-label="Example conversations"
          className="grid grid-cols-3 gap-1.5 mb-3 rounded-[20px] bg-[#173A30] p-1.5"
        >
          {SERVICES.map((service, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={service.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleSelectTab(index)}
                className={`min-h-[40px] rounded-[14px] px-2 py-2 text-[11px] font-semibold leading-tight transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F26B] ${
                  isActive
                    ? 'bg-[#C8F26B] text-[#0F2A22]'
                    : 'text-[#F4F2EC]/75 hover:text-[#F4F2EC]'
                }`}
              >
                {service.shortTab}
              </button>
            );
          })}
        </div>

        {/* WhatsApp chat screen */}
        <div className="overflow-hidden rounded-[24px] bg-[#EAE6DC]">
          {/* Chat top bar */}
          <div className="flex items-center justify-between gap-3 bg-[#0F2A22] px-4 py-3.5 text-[#F4F2EC]">
            <div className="flex items-center gap-2.5 min-w-0">
              <LogoMark
                className="h-9 w-9 shrink-0"
                bgColor="#C8F26B"
                fgColor="#0F2A22"
                dotColor="#0F2A22"
              />
              <div className="min-w-0">
                <p className="font-display text-sm font-bold leading-tight truncate">
                  Your Clinic
                </p>
                <p className="text-[11px] text-[#F4F2EC]/70 truncate">
                  WhatsApp inbox
                </p>
              </div>
            </div>
            <span className="shrink-0 text-[11px] font-medium text-[#C8F26B]">
              {SITE.city}
            </span>
          </div>

          {/* Messages canvas */}
          <div className="min-h-[300px] sm:min-h-[320px] p-4 flex flex-col justify-start gap-2.5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
                className="flex flex-col gap-2.5"
              >
                {activeService.chatMessages
                  .slice(0, visibleCount)
                  .map((msg, msgIdx) => {
                    if (msg.from === 'system') {
                      return (
                        <motion.div
                          key={`${activeService.id}-sys-${msgIdx}`}
                          initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, ease: EASE_OUT }}
                          className="mx-auto my-0.5 inline-flex items-center gap-1.5 rounded-full bg-[#0F2A22]/8 px-3 py-1 text-[11px] font-medium text-[#0F2A22]/80"
                        >
                          <PhoneMissed className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span>{msg.text}</span>
                        </motion.div>
                      );
                    }

                    const isClinic = msg.from === 'clinic';
                    return (
                      <motion.div
                        key={`${activeService.id}-msg-${msgIdx}`}
                        initial={
                          prefersReduced
                            ? false
                            : { opacity: 0, y: 12, scale: 0.97 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.38, ease: EASE_OUT }}
                        className={`max-w-[88%] rounded-[18px] px-3.5 py-2.5 text-[13px] leading-snug ${
                          isClinic
                            ? 'self-end rounded-tr-[6px] bg-[#0F2A22] text-[#F4F2EC]'
                            : 'self-start rounded-tl-[6px] bg-white text-[#0F2A22] shadow-sm shadow-black/5'
                        }`}
                      >
                        <p>{msg.text}</p>
                        {isClinic && (
                          <div className="mt-1 flex justify-end">
                            <CheckCheck
                              className="h-3.5 w-3.5 text-[#C8F26B]"
                              aria-hidden="true"
                            />
                          </div>
                        )}
                      </motion.div>
                    );
                  })}

                {!prefersReduced && visibleCount < totalMessages && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-medium ${
                      activeService.chatMessages[visibleCount]?.from === 'clinic'
                        ? 'self-end bg-[#0F2A22]/10 text-[#0F2A22]/75'
                        : 'self-start bg-white text-[#0F2A22]/70'
                    }`}
                    aria-hidden="true"
                  >
                    <motion.span
                      className="h-1.5 w-1.5 rounded-full bg-[#0F2A22]/55"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: 0 }}
                    />
                    <motion.span
                      className="h-1.5 w-1.5 rounded-full bg-[#0F2A22]/55"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: 0.18 }}
                    />
                    <motion.span
                      className="h-1.5 w-1.5 rounded-full bg-[#0F2A22]/55"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: 0.36 }}
                    />
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Required caption */}
      <p className="mt-3 text-xs font-medium tracking-wide text-[#F4F2EC]/65 text-center w-full max-w-[360px]">
        Example chat
      </p>
    </div>
  );
}
