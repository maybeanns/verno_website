import { useEffect, useRef, useState } from 'react';

interface Feature {
  title: string;
  description: string;
  align: 'left' | 'right';
  mockup: React.ReactNode;
}

const CodeMockup = () => (
  <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
    <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b border-gray-100">
      <div className="flex gap-1.5">
        <div className="w-3 h-3 rounded-full bg-red-400" />
        <div className="w-3 h-3 rounded-full bg-yellow-400" />
        <div className="w-3 h-3 rounded-full bg-green-400" />
      </div>
      <div className="flex-1 text-center">
        <span className="text-xs text-gray-400">LoginButton.tsx</span>
      </div>
    </div>
    <div className="p-4 font-mono text-sm">
      <div className="flex">
        <div className="text-gray-300 text-right pr-4 select-none">
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <div className="flex-1">
          <div><span className="text-purple-600">import</span> <span className="text-blue-600">Link</span> <span className="text-purple-600">from</span> <span className="text-green-600">&apos;next/link&apos;</span>;</div>
          <div className="h-4" />
          <div><span className="text-purple-600">export default function</span> <span className="text-yellow-600">LoginButton</span>() {'{'}</div>
          <div className="pl-4"><span className="text-purple-600">return</span> (</div>
          <div className="pl-8">
            <span className="text-gray-400">&lt;</span><span className="text-blue-600">Link</span>
          </div>
          <div className="pl-12">
            <span className="text-purple-600">href</span>=<span className="text-green-600">&quot;/api/auth/strava/login&quot;</span>
          </div>
          <div className="pl-12">
            <span className="text-purple-600">className</span>=<span className="text-green-600">&quot;rounded-md bg-orange-500 px-4 py-2&quot;</span>
          </div>
          <div className="pl-8">
            <span className="text-gray-400">&gt;</span>
          </div>
          <div className="pl-12 text-gray-600">Login with Strava</div>
          <div className="pl-8">
            <span className="text-gray-400">&lt;/</span><span className="text-blue-600">Link</span><span className="text-gray-400">&gt;</span>
          </div>
          <div className="pl-4">);</div>
          <div>{'}'}</div>
        </div>
      </div>
    </div>
  </div>
);

const ChatMockup = () => (
  <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
    <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50">
      <div className="bg-white rounded-xl p-4 shadow-sm mb-3">
        <p className="text-sm text-gray-700">Build a Next.js dashboard with an activity graph using Recharts and a Prism</p>
      </div>
      <div className="flex items-center gap-2 bg-gray-50 rounded-full px-4 py-2">
        <span className="text-gray-400 text-sm">Ask anything, @ for context</span>
      </div>
    </div>
    <div className="px-4 py-3 bg-white border-t border-gray-100 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
          <span className="text-gray-500 text-xs">+</span>
        </button>
        <span className="text-sm text-gray-600 flex items-center gap-1">
          Planning <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>
        </span>
        <span className="text-sm text-gray-600 flex items-center gap-1">
          Gemini model <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>
        </span>
      </div>
      <button className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
        <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  </div>
);

const InboxMockup = () => (
  <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
    <div className="p-4">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-sm font-medium text-gray-700">Inbox</span>
        <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
      </div>

      <div className="space-y-3">
        <div className="p-4 rounded-xl bg-gradient-to-r from-green-50 to-blue-50 border border-green-100">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-800">Design different mockups for a logo for my app</p>
              <p className="text-xs text-gray-500 mt-1">flight-tracker</p>
            </div>
            <span className="text-xs text-green-600">now</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-100">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-800">Aviation Stack API Research</p>
              <p className="text-xs text-gray-500 mt-1">flight-tracker</p>
            </div>
            <span className="text-xs text-gray-400">57 secs ago</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-100">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-800">Flight Lookup Next.js App</p>
              <p className="text-xs text-gray-500 mt-1">flight-tracker</p>
            </div>
            <span className="text-xs text-gray-400">4 min ago</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const AgentMockup = () => (
  <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
    <div className="p-4 bg-gray-900">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-3 h-3 rounded-full bg-red-400" />
        <div className="w-3 h-3 rounded-full bg-yellow-400" />
        <div className="w-3 h-3 rounded-full bg-green-400" />
        <span className="ml-4 text-xs text-gray-400">Mission Control</span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-800/50">
          <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
            <svg className="w-4 h-4 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-sm text-white">Code Review Agent</p>
            <p className="text-xs text-gray-400">Analyzing pull request #234</p>
          </div>
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        </div>

        <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-800/50">
          <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
            <svg className="w-4 h-4 text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-sm text-white">Documentation Agent</p>
            <p className="text-xs text-gray-400">Generating API docs</p>
          </div>
          <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
        </div>

        <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-800/50">
          <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
            <svg className="w-4 h-4 text-green-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-sm text-white">Testing Agent</p>
            <p className="text-xs text-gray-400">Running unit tests</p>
          </div>
          <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
        </div>
      </div>
    </div>
  </div>
);

const Features = () => {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const features: Feature[] = [
    {
      title: 'An AI IDE Core',
      description: 'Verno\'s Editor view offers tab autocompletion, natural language code commands, and a configurable, and context-aware configurable agent.',
      align: 'left',
      mockup: <CodeMockup />,
    },
    {
      title: 'Higher-level Abstractions',
      description: 'A more intuitive task-based approach to monitoring agent activity, presenting you with essential artifacts and verification results to build trust.',
      align: 'right',
      mockup: <ChatMockup />,
    },
    {
      title: 'Cross-surface Agents',
      description: 'Synchronized agentic control across your editor, terminal, and browser for powerful development workflows.',
      align: 'left',
      mockup: <InboxMockup />,
    },
    {
      title: 'User Feedback',
      description: 'Intuitively integrate feedback across surfaces and artifacts to guide and refine the agent\'s work.',
      align: 'right',
      mockup: <AgentMockup />,
    },
  ];

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    itemRefs.current.forEach((ref, index) => {
      if (!ref) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set([...prev, index]));
            observer.disconnect();
          }
        },
        { threshold: 0.2 }
      );

      observer.observe(ref);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      {/* Manifesto heading */}
      <div className="max-w-4xl mx-auto text-center mb-24">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-gray-900 leading-tight">
          Verno brings voice-controlled AI-powered coding agents to your editor.
        </h2>
      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto space-y-32">
        {features.map((feature, index) => (
          <div
            key={feature.title}
            ref={(el) => { itemRefs.current[index] = el; }}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${feature.align === 'right' ? 'lg:flex-row-reverse' : ''
              }`}
          >
            {/* Text content */}
            <div
              className={`${feature.align === 'right' ? 'lg:order-2' : 'lg:order-1'} transition-all duration-1000 ${visibleItems.has(index)
                ? 'opacity-100 translate-x-0'
                : `opacity-0 ${feature.align === 'left' ? '-translate-x-12' : 'translate-x-12'}`
                }`}
            >
              <h3 className="text-2xl sm:text-3xl font-medium text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>

            {/* Mockup */}
            <div
              className={`${feature.align === 'right' ? 'lg:order-1' : 'lg:order-2'} transition-all duration-1000 delay-200 ${visibleItems.has(index)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-12'
                }`}
            >
              <div className="tilt-card hover:scale-[1.02] transition-transform duration-500">
                {feature.mockup}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Agent-First Experience */}
      <div className="max-w-6xl mx-auto mt-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h3 className="text-2xl sm:text-3xl font-medium text-gray-900 mb-4">
              An Agent-First Experience
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Manage multiple agents at the same time, across any workspace, from one central mission control view.
            </p>
            <a
              href="#product"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
            >
              Explore Product
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
          <div>
            <AgentMockup />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
