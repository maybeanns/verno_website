import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';

const VideoSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div 
        className={`max-w-6xl mx-auto transition-all duration-1000 ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        <div 
          className="relative aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl"
          style={{
            transform: isVisible ? 'scale(1)' : 'scale(0.95)',
            transition: 'transform 1s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Video placeholder / poster */}
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Particle effect background */}
            <div className="absolute inset-0 opacity-30">
              {Array.from({ length: 50 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-white rounded-full animate-pulse-glow"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 3}s`,
                  }}
                />
              ))}
            </div>

            {/* Logo */}
            <div className="relative z-10">
              <svg viewBox="0 0 120 80" className="w-32 h-24">
                <defs>
                  <linearGradient id="videoLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4285F4" />
                    <stop offset="25%" stopColor="#34A853" />
                    <stop offset="50%" stopColor="#FBBC04" />
                    <stop offset="75%" stopColor="#EA4335" />
                    <stop offset="100%" stopColor="#4285F4" />
                  </linearGradient>
                </defs>
                <path 
                  d="M60 10 C40 10, 25 25, 25 45 C25 65, 40 75, 60 75 C80 75, 95 65, 95 45 C95 25, 80 10, 60 10 Z M60 20 C75 20, 85 30, 85 45 C85 60, 75 65, 60 65 C45 65, 35 60, 35 45 C35 30, 45 20, 60 20 Z" 
                  fill="url(#videoLogoGradient)"
                  className="animate-pulse-glow"
                />
                <path 
                  d="M55 35 L55 55 L70 45 Z" 
                  fill="white"
                  opacity="0.9"
                />
              </svg>
            </div>
          </div>

          {/* Play button */}
          {!isPlaying && (
            <button
              onClick={() => setIsPlaying(true)}
              className="absolute top-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-5 py-2.5 bg-white text-gray-900 rounded-full font-medium text-sm hover:scale-105 transition-transform duration-300 shadow-lg group"
            >
              <Play className="w-4 h-4 fill-current transition-transform group-hover:scale-110" />
              Play intro
            </button>
          )}

          {/* Simulated video player */}
          {isPlaying && (
            <div className="absolute inset-0 bg-black flex items-center justify-center animate-fade-in">
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin mb-4" />
                <p className="text-white/60 text-sm">Loading video...</p>
              </div>
            </div>
          )}

          {/* Corner decorations - code icons */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Top left icons */}
            <div className="absolute top-6 left-6 flex flex-col gap-3 opacity-40">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </div>
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
            </div>

            {/* Top right icons */}
            <div className="absolute top-6 right-6 flex flex-col gap-3 opacity-40">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 1v6m0 6v6m4.22-10.22l4.24-4.24M6.34 17.66l-4.24 4.24M23 12h-6m-6 0H1m20.24 4.24l-4.24-4.24M6.34 6.34L2.1 2.1" />
                </svg>
              </div>
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18" />
                  <path d="M9 21V9" />
                </svg>
              </div>
            </div>

            {/* Bottom left icons */}
            <div className="absolute bottom-6 left-6 flex gap-3 opacity-40">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="4 17 10 11 4 5" />
                  <line x1="12" y1="19" x2="20" y2="19" />
                </svg>
              </div>
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
              </div>
            </div>

            {/* Bottom right icons */}
            <div className="absolute bottom-6 right-6 flex gap-3 opacity-40">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </div>
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
