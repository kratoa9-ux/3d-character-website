import { useEffect, useState } from 'react';
import type { HeroPromptAction } from './HeroSection';
import type { NavDestination } from './Navbar';

export type PanelTopic = NavDestination | HeroPromptAction;

interface AgencyPanelProps {
  topic: PanelTopic | null;
  onClose: () => void;
  onSwitchTopic: (topic: PanelTopic) => void;
}

interface EditorialSectionContent {
  title: string;
  subtitle: string;
  items: { heading: string; detail: string }[];
  ctaLabel: string;
  ctaTarget: PanelTopic;
}

const EDITORIAL_CONTENT: Partial<Record<PanelTopic, EditorialSectionContent>> = {
  Labs: {
    title: 'Mainframe Labs',
    subtitle: 'Applied R&D at the intersection of spatial interfaces, motion systems, and adaptive agents.',
    items: [
      {
        heading: '01. Adaptive Interfaces',
        detail: 'Real-time generative layouts and kinetic typography systems built for web and spatial surfaces.',
      },
      {
        heading: '02. Interactive Film & Scrubbing',
        detail: 'Frame-accurate video choreography driven by cursor, scroll, and sensor telemetry.',
      },
      {
        heading: '03. Prototyping Sprints',
        detail: 'Two-week technical explorations turning ambitious concepts into shippable interactive artifacts.',
      },
    ],
    ctaLabel: 'Pitch a lab experiment',
    ctaTarget: 'Pitch us an idea',
  },
  Studio: {
    title: 'Mainframe Studio',
    subtitle: 'Independent creative direction, brand architecture, and digital flagship engineering.',
    items: [
      {
        heading: '01. Brand Systems',
        detail: 'Distinctive typographic identities, editorial design languages, and motion guidelines.',
      },
      {
        heading: '02. Flagship Experiences',
        detail: 'High-craft web platforms built with strict performance budgets and tactile interactions.',
      },
      {
        heading: '03. Creative Technology',
        detail: 'Custom shaders, WebGL scenes, and bespoke front-end architecture crafted in-house.',
      },
    ],
    ctaLabel: 'Start a studio project',
    ctaTarget: 'Pitch us an idea',
  },
  Openings: {
    title: 'Openings',
    subtitle: 'We keep our team small, senior, and deeply hands-on.',
    items: [
      {
        heading: 'Design Engineer',
        detail: 'Full-time · Remote / London — Motion systems, React, TypeScript, and precision CSS.',
      },
      {
        heading: 'Creative Technologist',
        detail: 'Full-time · Remote / New York — Interactive video, shaders, and rapid prototyping.',
      },
      {
        heading: 'Senior Brand Designer',
        detail: 'Contract / Full-time — Editorial systems, typography, and art direction.',
      },
    ],
    ctaLabel: 'Apply to Mainframe',
    ctaTarget: 'Come work here',
  },
  Shop: {
    title: 'Mainframe Shop',
    subtitle: 'Limited-run objects, type specimens, and studio editions.',
    items: [
      {
        heading: 'Edition 01 · Mainframe Monograph',
        detail: '192-page Swiss-bound archival print documenting recent interactive systems.',
      },
      {
        heading: 'Edition 02 · A.R.I.A. Field Notes',
        detail: 'Riso-printed booklet on adaptive interface design patterns.',
      },
      {
        heading: 'Edition 03 · Heavyweight Studio Tee',
        detail: '420gsm organic cotton, discharge-printed in black and bone.',
      },
    ],
    ctaLabel: 'Inquire about editions',
    ctaTarget: 'Send a brief hello',
  },
  'See how we operate': {
    title: 'How We Operate',
    subtitle: 'Direct senior collaboration without account-layer friction.',
    items: [
      {
        heading: '01. Tight Feedback Loops',
        detail: 'You work directly with the designers and engineers building your product from day one.',
      },
      {
        heading: '02. Working Prototypes Early',
        detail: 'We validate motion, typography, and responsiveness in live browsers within the first week.',
      },
      {
        heading: '03. Built to Last',
        detail: 'Clean modular codebases, accessible semantics, and zero throwaway templates.',
      },
    ],
    ctaLabel: 'Pitch us an idea',
    ctaTarget: 'Pitch us an idea',
  },
};

const FORM_PROMPTS: Partial<
  Record<PanelTopic, { title: string; subtitle: string; placeholder: string }>
> = {
  'Pitch us an idea': {
    title: 'Pitch us an idea',
    subtitle: 'Share what you are building, your timeline, and where Mainframe can make the biggest impact.',
    placeholder: 'Tell us about the project, goals, and target launch...',
  },
  'Come work here': {
    title: 'Come work here',
    subtitle: 'Send a link to your work and a short note on what you want to build next.',
    placeholder: 'Portfolio URL, role of interest, and a few lines about your craft...',
  },
  'Send a brief hello': {
    title: 'Send a brief hello',
    subtitle: 'No deck required. Drop a note and we will reply directly from hello@mainframe.co.',
    placeholder: 'What is on your mind?',
  },
  Contact: {
    title: 'Get in touch',
    subtitle: 'Direct inquiries reach our studio partners at hello@mainframe.co.',
    placeholder: 'How can we help?',
  },
};

export function AgencyPanel({
  topic,
  onClose,
  onSwitchTopic,
}: AgencyPanelProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setError('');
    setSubmitted(false);
  }, [topic]);

  useEffect(() => {
    if (!topic) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [topic, onClose]);

  if (!topic) {
    return null;
  }

  const editorial = EDITORIAL_CONTENT[topic];
  const formPrompt = FORM_PROMPTS[topic];

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!trimmedMessage) {
      setError('Please include a brief note before sending.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="agency-panel-title"
      className="fixed inset-0 z-30 flex items-center justify-center bg-black/75 backdrop-blur-md p-5 sm:p-8"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-xl bg-neutral-950/95 text-white border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h2
              id="agency-panel-title"
              className="font-[family-name:var(--font-heading)] text-[24px] sm:text-[28px] tracking-tight text-white"
            >
              {editorial?.title ?? formPrompt?.title}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-white/70">
              {editorial?.subtitle ?? formPrompt?.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer shrink-0"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M2 2L12 12M12 2L2 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {editorial && (
          <div className="space-y-4">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {editorial.items.map((item) => (
                <div key={item.heading} className="py-4">
                  <h3 className="text-[16px] font-medium text-white">
                    {item.heading}
                  </h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-white/70">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center px-5 py-2 rounded-full border border-white/25 text-white text-[14px] hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer"
              >
                Back to A.R.I.A.
              </button>
              <button
                type="button"
                onClick={() => onSwitchTopic(editorial.ctaTarget)}
                className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-white text-black text-[14px] hover:bg-white/85 transition-colors duration-200 cursor-pointer"
              >
                {editorial.ctaLabel}
              </button>
            </div>
          </div>
        )}

        {formPrompt && (
          <div>
            {submitted ? (
              <div className="py-6 space-y-4">
                <p className="text-[18px] text-white">
                  Received. A.R.I.A. has routed your note to the Mainframe studio team.
                </p>
                <p className="text-[14px] text-white/70">
                  We typically respond within one business day at {email}.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-white text-black text-[14px] hover:bg-white/85 transition-colors duration-200 cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="mainframe-name"
                      className="block text-[13px] text-white/70 mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="mainframe-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="w-full rounded-lg bg-white/5 border border-white/20 px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/35 focus:outline-none focus:border-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="mainframe-email"
                      className="block text-[13px] text-white/70 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="mainframe-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@studio.co"
                      className="w-full rounded-lg bg-white/5 border border-white/20 px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/35 focus:outline-none focus:border-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="mainframe-message"
                    className="block text-[13px] text-white/70 mb-1.5"
                  >
                    Note
                  </label>
                  <textarea
                    id="mainframe-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={formPrompt.placeholder}
                    className="w-full rounded-lg bg-white/5 border border-white/20 px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/35 focus:outline-none focus:border-white resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-[13px] text-red-400">
                    {error}
                  </p>
                )}

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center justify-center px-5 py-2 rounded-full border border-white/25 text-white text-[14px] hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-white text-black text-[14px] hover:bg-white/85 transition-colors duration-200 cursor-pointer"
                  >
                    Send note
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
