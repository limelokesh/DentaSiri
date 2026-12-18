export const SITE = {
  businessName: 'DentaSiri',
  founderName: 'Lokeashhwaara',
  founderFirstName: 'Lokeashhwaara',
  whoWeHelp: 'Dental clinics',
  businessWord: 'clinic',
  city: 'Tirupati',
  bookingLink: 'https://wa.me/919940021446',
  aboutFounder:
    'We help dental clinics in Tirupati answer missed calls on WhatsApp, using reply lines you check and approve before they go live.',
} as const;

export type ServiceIconId = 'phone-missed' | 'message-circle' | 'file-check';

export interface ServiceItem {
  id: string;
  shortTab: string;
  name: string;
  icon: ServiceIconId;
  changeHeading: string;
  changeBody: string;
  image: string;
  imageAlt: string;
  sampleTitle: string;
  whatYouGet: string;
  whatChanges: string;
  overlayNote: {
    label: string;
    message: string;
    replyHint: string;
  };
  chatMessages: Array<{
    from: 'patient' | 'clinic' | 'system';
    text: string;
  }>;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'lunch-callback-fix',
    shortTab: 'Lunch Callback',
    name: 'The Lunch Callback Fix',
    icon: 'phone-missed',
    changeHeading: 'You stop losing lunch-hour callers',
    changeBody:
      'When your front desk steps away and a patient calls, WhatsApp shares your clinic timings and asks which tooth hurts before they look elsewhere.',
    image: '/work-1.jpg',
    imageAlt:
      'A dental clinic receptionist in Tirupati sitting at a sunlit front desk smiling at her phone',
    sampleTitle: 'The Lunch Callback Fix',
    whatYouGet:
      'An automatic WhatsApp message triggered when a call goes unanswered during busy slots or lunch breaks. It shares your clinic timings and asks which tooth hurts.',
    whatChanges:
      'Your patients get a calm answer from your clinic instead of silence, and your desk sees the tooth issue ready when they call back.',
    overlayNote: {
      label: 'Missed call follow-up',
      message: 'Sorry we missed your call. Our clinic opens again after lunch. Which tooth is hurting today?',
      replyHint: 'Sent on your WhatsApp',
    },
    chatMessages: [
      { from: 'system', text: 'Missed call from patient' },
      {
        from: 'clinic',
        text: 'Namaskaram. Sorry we missed your call at the desk. Our clinic hours are open morning and evening. Which tooth is hurting right now?',
      },
      {
        from: 'patient',
        text: 'Lower back tooth on the right side since yesterday.',
      },
      {
        from: 'clinic',
        text: 'Thank you for sharing. We have noted this for the doctor and will confirm a slot with you shortly.',
      },
    ],
  },
  {
    id: 'missed-call-reply',
    shortTab: 'Missed Calls',
    name: 'The Missed-Call Reply',
    icon: 'message-circle',
    changeHeading: 'Your unanswered calls start a chat',
    changeBody:
      'Every patient who calls and gets no pickup receives a polite WhatsApp note from your clinic before they open Google to try another dentist.',
    image: '/work-2.jpg',
    imageAlt:
      'A dental clinic owner in Tirupati pausing by a sunlit window between patients to glance at his phone',
    sampleTitle: 'The Missed-Call Reply',
    whatYouGet:
      'A ready WhatsApp reply flow connected to your clinic number that greets unanswered callers with your timings and invites them to share why they called.',
    whatChanges:
      'You keep the conversation inside your own WhatsApp inbox, so you can step in between patients without chasing lost voicemails.',
    overlayNote: {
      label: 'Patient replied',
      message: 'Can I come in this evening for a check-up on my aching tooth?',
      replyHint: 'Ready in your inbox',
    },
    chatMessages: [
      { from: 'system', text: 'No answer at clinic phone' },
      {
        from: 'clinic',
        text: 'Hi, we are with a patient right now and missed your call. Message us here with your issue and we will share our next open timings.',
      },
      {
        from: 'patient',
        text: 'Need a check-up for sharp pain when I drink cold water.',
      },
      {
        from: 'clinic',
        text: 'Got it. Our team is checking the evening schedule and will reply with a slot that suits you.',
      },
    ],
  },
  {
    id: 'approved-reply-lines',
    shortTab: 'Reply Lines',
    name: 'Your Approved Reply Lines',
    icon: 'file-check',
    changeHeading: 'You approve every word before launch',
    changeBody:
      'We draft the reply lines with you in the warm, calm voice your patients expect, and nothing goes live until you read and approve it.',
    image: '/work-3.jpg',
    imageAlt:
      'A smiling dental patient leaving a bright clinic in Tirupati holding her phone in the afternoon light',
    sampleTitle: 'Your Approved Reply Lines',
    whatYouGet:
      'Clear, plain WhatsApp message drafts written together with your clinic team for timings, tooth pain prompts, and callback notes.',
    whatChanges:
      'You stay in full control of how your clinic speaks to patients, with no awkward wording or surprise replies going out.',
    overlayNote: {
      label: 'Ready for your review',
      message: 'Draft lines for timings and tooth pain questions are ready for your final check.',
      replyHint: 'Goes live after your okay',
    },
    chatMessages: [
      { from: 'system', text: 'Draft review with your clinic' },
      {
        from: 'clinic',
        text: 'Hello, here is your greeting line: "Sorry we missed your call. Share which tooth hurts and we will text you our open timings."',
      },
      {
        from: 'patient',
        text: 'Keep it warm like that, and add a line about evening hours.',
      },
      {
        from: 'clinic',
        text: 'Updated. Once you approve the final wording, we switch it on for your WhatsApp.',
      },
    ],
  },
];

export const MARQUEE_ROW_ONE = SERVICES.map((service) => service.name);

export const MARQUEE_ROW_TWO = [
  `For ${SITE.whoWeHelp}`,
  SITE.city,
  'Runs on your WhatsApp',
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Book your free audit call',
    body: 'Pick a time through our WhatsApp link for a direct 1:1 conversation about your clinic phone flow.',
  },
  {
    step: '02',
    title: 'Get your plan',
    body: 'We map where you lose callers, draft your reply lines with you, and share a clear price for your clinic.',
  },
  {
    step: '03',
    title: 'We set it up on your WhatsApp',
    body: 'Once you check and approve every line, we put your missed-call follow-up live on your clinic WhatsApp.',
  },
];

export const AUDIT_CALL_OUTCOMES = [
  {
    title: 'Where you lose patients today',
    body: 'A plain look at the missed calls and busy-hour gaps around your front desk.',
  },
  {
    title: 'What to automate first',
    body: 'The exact WhatsApp replies worth setting up for your clinic timings and patient questions.',
  },
  {
    title: 'A clear price for your clinic',
    body: 'Straight pricing matched to your setup so you know what it takes before you decide.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Is this for my clinic?',
    answer:
      'Yes, if you run a dental clinic in Tirupati and want unanswered patient calls to turn into helpful WhatsApp conversations instead of silent missed calls.',
  },
  {
    question: 'What does it cost?',
    answer:
      'It depends on your clinic. You get a clear plan and a price on your free audit call, with no pressure to start.',
  },
  {
    question: 'What do you set up?',
    answer:
      'We set up The Lunch Callback Fix and missed-call WhatsApp replies that share your timings and ask which tooth hurts. We also write the reply lines with you so you can check and approve them before they go live.',
  },
  {
    question: 'How do you start?',
    answer:
      'Tap any "Book a free audit call" button on this page to open WhatsApp and start your free 1:1 call with Lokeashhwaara.',
  },
];
