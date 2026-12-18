import { useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from 'motion/react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  FileCheck2,
  MapPin,
  MessageCircle,
  PhoneMissed,
} from 'lucide-react';
import {
  AUDIT_CALL_OUTCOMES,
  FAQ_ITEMS,
  SERVICES,
  SITE,
  type ServiceIconId,
} from './data/site';
import { Logo, LogoMark } from './components/Logo';
import { HeroPhoneChat } from './components/HeroPhoneChat';
import { Marquee } from './components/Marquee';
import { MissedCostCalculator } from './components/MissedCostCalculator';
import { HowItWorks } from './components/HowItWorks';
import {
  PhotoReveal,
  RevealBlock,
  WordReveal,
} from './components/MotionPrimitives';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

function ServiceIcon({ id }: { id: ServiceIconId }) {
  const props = { className: 'h-7 w-7 text-[#0F2A22]', strokeWidth: 2, 'aria-hidden': true as const };
  switch (id) {
    case 'phone-missed':
      return <PhoneMissed {...props} />;
    case 'message-circle':
      return <MessageCircle {...props} />;
    case 'file-check':
      return <FileCheck2 {...props} />;
  }
}

interface PrimaryButtonProps {
  label?: string;
  className?: string;
}

function PrimaryButton({
  label = 'Book a free audit call',
  className = '',
}: PrimaryButtonProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.a
      href={SITE.bookingLink}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={prefersReduced ? undefined : { y: -2 }}
      whileTap={prefersReduced ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.18, ease: EASE_OUT }}
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#C8F26B] px-7 py-3.5 text-sm sm:text-base font-bold text-[#0F2A22] whitespace-nowrap shrink-0 transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F26B] ${className}`}
    >
      <span>{label}</span>
      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
    </motion.a>
  );
}

function ClosingSection() {
  const prefersReduced = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#0F2A22] px-5 sm:px-8 py-24 sm:py-32">
      {!imgError && (
        <img
          src="/place.jpg"
          alt="A calm, sunlit dental clinic waiting lounge in Tirupati"
          width={1200}
          height={800}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#0F2A22]/82"
      />
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <WordReveal
          as="h2"
          text="Ready to answer every missed call on WhatsApp?"
          className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06] mx-auto"
        />
        <RevealBlock delay={0.14}>
          <p className="mt-5 text-base sm:text-lg text-[#F4F2EC]/80 max-w-xl mx-auto leading-relaxed">
            Book your free 1:1 call and leave with a plain plan built around your clinic timings.
          </p>
          <div className="mt-8 flex justify-center">
            <motion.a
              href={SITE.bookingLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#C8F26B] px-8 py-4 text-base font-bold text-[#0F2A22] whitespace-nowrap transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F26B]"
            >
              <span>Book a free audit call</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </motion.a>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

export default function App() {
  const prefersReduced = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-clip bg-[#F4F2EC] text-[#0F2A22]">
        {/* 1. Top bar */}
        <header className="sticky top-0 z-40 h-16 bg-[#0F2A22]/95 backdrop-blur-md border-b border-[#F4F2EC]/10">
          <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 sm:gap-8 px-5 sm:px-8">
            <a
              href="#top"
              className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8F26B] rounded-lg"
              aria-label="DentaSiri home"
            >
              <Logo tone="dark" />
            </a>

            <nav
              aria-label="Primary"
              className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#F4F2EC]/80"
            >
              <a
                href="#what-changes"
                className="hover:text-[#F4F2EC] transition-colors whitespace-nowrap shrink-0"
              >
                What changes
              </a>
              <a
                href="#sample-builds"
                className="hover:text-[#F4F2EC] transition-colors whitespace-nowrap shrink-0"
              >
                Sample builds
              </a>
              <a
                href="#calculator"
                className="hover:text-[#F4F2EC] transition-colors whitespace-nowrap shrink-0"
              >
                Calculator
              </a>
              <a
                href="#how-it-works"
                className="hover:text-[#F4F2EC] transition-colors whitespace-nowrap shrink-0"
              >
                How it works
              </a>
              <a
                href="#questions"
                className="hover:text-[#F4F2EC] transition-colors whitespace-nowrap shrink-0"
              >
                Questions
              </a>
            </nav>

            <motion.a
              href={SITE.bookingLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReduced ? undefined : { y: -1 }}
              whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#C8F26B] px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold text-[#0F2A22] whitespace-nowrap shrink-0 transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F26B]"
            >
              Free audit call
            </motion.a>
          </div>
        </header>

        <main id="top">
          {/* 2. Hero on dark green */}
          <section className="relative overflow-hidden bg-[#0F2A22] text-[#F4F2EC] pt-12 pb-16 sm:pt-16 sm:pb-24 px-5 sm:px-8">
            {/* Soft drifting lime glow behind the hero */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 right-0 h-[440px] w-[440px] sm:h-[580px] sm:w-[580px] rounded-full bg-[#C8F26B] opacity-[0.14] blur-[95px]"
              animate={
                prefersReduced
                  ? undefined
                  : {
                      x: [0, -34, 18, 0],
                      y: [0, 26, -16, 0],
                      scale: [1, 1.08, 0.96, 1],
                    }
              }
              transition={
                prefersReduced
                  ? undefined
                  : {
                      duration: 18,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
              }
            />

            <div className="relative z-10 mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              <div className="lg:col-span-7 flex flex-col items-start">
                <RevealBlock immediate y={12}>
                  <span className="inline-flex items-center rounded-full bg-[#173A30] px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#C8F26B] border border-[#C8F26B]/25">
                    For {SITE.whoWeHelp} in {SITE.city}
                  </span>
                </RevealBlock>

                <WordReveal
                  as="h1"
                  immediate
                  delay={0.05}
                  text="Stop losing patients when your clinic misses a call"
                  className="mt-6 font-display text-[38px] sm:text-6xl lg:text-[64px] font-bold tracking-[-0.03em] leading-[1.03] text-white"
                />

                <RevealBlock immediate delay={0.22}>
                  <p className="mt-6 text-base sm:text-xl text-[#F4F2EC]/80 max-w-xl leading-relaxed">
                    When a patient calls and no one picks up, WhatsApp messages them with your timings and asks what tooth hurts, so they get an answer before they open Google.
                  </p>
                </RevealBlock>

                <RevealBlock immediate delay={0.32} className="mt-8 w-full sm:w-auto">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <PrimaryButton className="w-full sm:w-auto" />
                  </div>
                  <p className="mt-3.5 text-xs sm:text-sm text-[#F4F2EC]/65 leading-relaxed">
                    Free 1:1 call. You leave with a plan to grow your {SITE.businessWord} with AI.
                  </p>
                </RevealBlock>
              </div>

              <div className="lg:col-span-5">
                <RevealBlock immediate delay={0.2} y={24}>
                  <HeroPhoneChat />
                </RevealBlock>
              </div>
            </div>
          </section>

          {/* 3. Marquee */}
          <Marquee />

          {/* 4. What changes for you */}
          <section
            id="what-changes"
            className="bg-[#F4F2EC] py-20 sm:py-28 px-5 sm:px-8"
          >
            <div className="mx-auto max-w-6xl">
              <div className="max-w-2xl mb-12 sm:mb-16">
                <WordReveal
                  as="h2"
                  text="What changes for your clinic"
                  className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0F2A22] leading-[1.08]"
                />
                <RevealBlock delay={0.1}>
                  <p className="mt-4 text-base sm:text-lg text-[#0F2A22]/75 leading-relaxed">
                    Three practical pieces we put in place so your front desk stays calm and your callers feel heard.
                  </p>
                </RevealBlock>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {SERVICES.map((service, idx) => (
                  <RevealBlock key={service.id} delay={idx * 0.1} className="h-full">
                    <motion.article
                      whileHover={prefersReduced ? undefined : { y: -4 }}
                      whileTap={prefersReduced ? undefined : { scale: 0.99 }}
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                      className="flex h-full flex-col rounded-[24px] bg-white p-7 sm:p-8 border border-[#0F2A22]/7 shadow-sm shadow-[#0F2A22]/4"
                    >
                      <div className="flex h-16 w-16 items-center justify-center rounded-[18px] bg-[#C8F26B]">
                        <ServiceIcon id={service.icon} />
                      </div>
                      <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#0F2A22] leading-snug">
                        {service.changeHeading}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-[#0F2A22]/75 leading-relaxed">
                        {service.changeBody}
                      </p>
                    </motion.article>
                  </RevealBlock>
                ))}
              </div>
            </div>
          </section>

          {/* 5. Sample builds */}
          <section
            id="sample-builds"
            className="bg-[#F4F2EC] pb-20 sm:pb-28 px-5 sm:px-8"
          >
            <div className="mx-auto max-w-6xl">
              <div className="max-w-2xl mb-14 sm:mb-20 border-t border-[#0F2A22]/10 pt-16 sm:pt-20">
                <WordReveal
                  as="h2"
                  text="See what we build for you"
                  className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0F2A22] leading-[1.08]"
                />
                <RevealBlock delay={0.1}>
                  <p className="mt-4 text-base sm:text-lg text-[#0F2A22]/75 leading-relaxed">
                    Every reply runs on your clinic WhatsApp using words you check first.
                  </p>
                </RevealBlock>
              </div>

              <div className="space-y-20 sm:space-y-28">
                {SERVICES.map((service, idx) => {
                  const isPhotoRight = idx % 2 === 1;
                  return (
                    <div
                      key={service.id}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
                    >
                      {/* Photo column with overlapping coded notification bubble */}
                      <div
                        className={`lg:col-span-6 relative pb-8 sm:pb-6 ${
                          isPhotoRight ? 'lg:order-2' : 'lg:order-1'
                        }`}
                      >
                        <PhotoReveal
                          src={service.image}
                          alt={service.imageAlt}
                          width={1200}
                          height={800}
                          curtainColor="#0F2A22"
                        />

                        <RevealBlock
                          delay={0.18}
                          y={16}
                          className={`absolute bottom-0 z-10 w-[86%] sm:w-[76%] max-w-[340px] ${
                            isPhotoRight ? 'left-3 sm:-left-4' : 'right-3 sm:-right-4'
                          }`}
                        >
                          <div className="rounded-[20px] bg-[#0F2A22] p-4 text-[#F4F2EC] shadow-xl shadow-[#0F2A22]/25 border border-[#F4F2EC]/12">
                            <p className="text-[11px] font-semibold text-[#C8F26B]">
                              {service.overlayNote.label}
                            </p>
                            <p className="mt-1.5 text-xs sm:text-[13px] leading-snug text-white">
                              {service.overlayNote.message}
                            </p>
                            <p className="mt-2 text-[11px] text-[#F4F2EC]/60">
                              {service.overlayNote.replyHint}
                            </p>
                          </div>
                        </RevealBlock>
                      </div>

                      {/* Text column */}
                      <div
                        className={`lg:col-span-6 ${
                          isPhotoRight ? 'lg:order-1' : 'lg:order-2'
                        }`}
                      >
                        <RevealBlock delay={0.08}>
                          <p className="text-sm font-semibold text-[#0F2A22]/65">
                            Sample build
                          </p>
                          <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2A22] leading-[1.1]">
                            {service.sampleTitle}
                          </h3>

                          <div className="mt-7 space-y-6">
                            <div>
                              <h4 className="font-display text-base font-bold text-[#0F2A22]">
                                What you get
                              </h4>
                              <p className="mt-1.5 text-sm sm:text-base text-[#0F2A22]/75 leading-relaxed">
                                {service.whatYouGet}
                              </p>
                            </div>

                            <div className="h-px w-full bg-[#0F2A22]/10" />

                            <div>
                              <h4 className="font-display text-base font-bold text-[#0F2A22]">
                                What changes for you
                              </h4>
                              <p className="mt-1.5 text-sm sm:text-base text-[#0F2A22]/75 leading-relaxed">
                                {service.whatChanges}
                              </p>
                            </div>
                          </div>
                        </RevealBlock>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 6. Proof: Calculator */}
          <MissedCostCalculator />

          {/* 7. How it works */}
          <HowItWorks />

          {/* 8. Founder */}
          <section className="bg-[#F4F2EC] py-20 sm:py-28 px-5 sm:px-8">
            <div className="mx-auto max-w-6xl">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="md:col-span-5">
                  <RevealBlock>
                    <div className="aspect-[4/5] w-full max-w-[380px] mx-auto md:mx-0 rounded-[24px] bg-[#C8F26B] flex items-center justify-center p-10 shadow-sm shadow-[#0F2A22]/10">
                      <LogoMark
                        className="w-full max-w-[200px] h-auto"
                        bgColor="#0F2A22"
                        fgColor="#C8F26B"
                        dotColor="#F4F2EC"
                      />
                    </div>
                  </RevealBlock>
                </div>

                <div className="md:col-span-7">
                  <WordReveal
                    as="h2"
                    text={SITE.founderName}
                    className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0F2A22] leading-[1.05]"
                  />
                  <RevealBlock delay={0.12}>
                    <p className="mt-3 text-base sm:text-lg font-semibold text-[#0F2A22]/70">
                      Founder, {SITE.businessName}
                    </p>
                    <p className="mt-5 text-base sm:text-lg text-[#0F2A22]/80 max-w-xl leading-relaxed">
                      {SITE.aboutFounder}
                    </p>
                    <div className="mt-8">
                      <PrimaryButton
                        label={`Book a free call with ${SITE.founderFirstName}`}
                      />
                    </div>
                  </RevealBlock>
                </div>
              </div>
            </div>
          </section>

          {/* 9. Free audit call panel */}
          <section className="bg-[#F4F2EC] pb-20 sm:pb-28 px-5 sm:px-8">
            <div className="mx-auto max-w-6xl">
              <RevealBlock>
                <div className="rounded-[24px] bg-[#0F2A22] text-[#F4F2EC] p-7 sm:p-12 lg:p-16">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                    <div className="lg:col-span-6">
                      <WordReveal
                        as="h2"
                        text="Get your AI growth plan in a free 1:1 call"
                        className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08]"
                      />
                      <p className="mt-5 text-base sm:text-lg text-[#F4F2EC]/75 leading-relaxed max-w-lg">
                        We walk through your clinic phone flow together and leave you with three clear answers you can use right away.
                      </p>
                      <div className="mt-8">
                        <PrimaryButton />
                      </div>
                    </div>

                    <div className="lg:col-span-6 grid grid-cols-1 gap-4">
                      {AUDIT_CALL_OUTCOMES.map((outcome, idx) => (
                        <RevealBlock key={outcome.title} delay={idx * 0.08}>
                          <div className="flex items-start gap-4 rounded-[20px] bg-[#173A30] p-5 border border-[#F4F2EC]/10">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#C8F26B] text-[#0F2A22]">
                              <Check className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
                            </span>
                            <div>
                              <h3 className="font-display text-lg font-bold text-white leading-snug">
                                {outcome.title}
                              </h3>
                              <p className="mt-1 text-sm text-[#F4F2EC]/75 leading-relaxed">
                                {outcome.body}
                              </p>
                            </div>
                          </div>
                        </RevealBlock>
                      ))}
                    </div>
                  </div>
                </div>
              </RevealBlock>
            </div>
          </section>

          {/* 10. Questions */}
          <section
            id="questions"
            className="bg-[#F4F2EC] pb-20 sm:pb-28 px-5 sm:px-8"
          >
            <div className="mx-auto max-w-4xl">
              <div className="mb-10 sm:mb-14">
                <WordReveal
                  as="h2"
                  text="Questions you may have"
                  className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0F2A22] leading-[1.08]"
                />
              </div>

              <div className="space-y-4">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <RevealBlock key={item.question} delay={idx * 0.06}>
                      <div className="rounded-[24px] bg-white border border-[#0F2A22]/8 overflow-hidden">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`faq-panel-${idx}`}
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          className="flex w-full min-h-[64px] items-center justify-between gap-4 px-6 sm:px-8 py-5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#0F2A22]"
                        >
                          <span className="font-display text-lg sm:text-xl font-bold text-[#0F2A22] leading-snug">
                            {item.question}
                          </span>
                          <motion.span
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.22, ease: EASE_OUT }}
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4F2EC] text-[#0F2A22]"
                          >
                            <ChevronDown className="h-5 w-5" aria-hidden="true" />
                          </motion.span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={`faq-panel-${idx}`}
                              role="region"
                              initial={
                                prefersReduced
                                  ? false
                                  : { opacity: 0, y: -6 }
                              }
                              animate={{ opacity: 1, y: 0 }}
                              exit={
                                prefersReduced
                                  ? undefined
                                  : { opacity: 0, y: -4 }
                              }
                              transition={{ duration: 0.22, ease: EASE_OUT }}
                              className="px-6 sm:px-8 pb-6"
                            >
                              <p className="text-sm sm:text-base text-[#0F2A22]/75 leading-relaxed max-w-2xl">
                                {item.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </RevealBlock>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 11. Closing */}
          <ClosingSection />
        </main>

        {/* Footer */}
        <footer className="bg-[#091B15] text-[#F4F2EC] px-5 sm:px-8 pt-10 pb-28 md:pb-10 border-t border-[#F4F2EC]/8">
          <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <Logo tone="dark" />
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#F4F2EC]/70">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#C8F26B]" aria-hidden="true" />
                <span>{SITE.city}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>© 2026 {SITE.businessName}</span>
            </div>
          </div>
        </footer>

        {/* Sticky mobile bottom CTA bar */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0F2A22]/95 backdrop-blur-md border-t border-[#F4F2EC]/12 px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
          <a
            href={SITE.bookingLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#C8F26B] px-5 py-3 text-sm font-bold text-[#0F2A22] active:scale-[0.98] transition-transform"
          >
            <span>Book a free audit call</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </MotionConfig>
  );
}
