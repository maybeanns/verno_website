import { useEffect, useRef, useState } from 'react';
import { Download, ArrowRight } from 'lucide-react';
import { useOS } from '../hooks/useOS';

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  speed: number;
  opacity: number;
}

interface Confetti {
  x: number;
  y: number;
  text: string;
  veloX: number;
  veloY: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  color: string;
  size: number;
}

const CODE_SNIPPETS = ['int main', 'tsx', '()', 'C++', 'hello world', 'const', '=>', '{}', 'return', '<div>'];
const COLORS = ['#4285F4', '#34A853', '#FBBC04', '#EA4335', '#8E24AA', '#1A73E8'];

const Hero = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ripplesRef = useRef<Ripple[]>([]);
  const confettiRef = useRef<Confetti[]>([]);
  const animationRef = useRef<number | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const os = useOS();
  const downloadLabel = os === 'Other' ? 'Download' : `Download for ${os}`;

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const spawnConfetti = (x: number, y: number) => {
    const count = 12;
    for (let i = 0; i < count; i++) {
      confettiRef.current.push({
        x,
        y,
        text: CODE_SNIPPETS[Math.floor(Math.random() * CODE_SNIPPETS.length)],
        veloX: (Math.random() - 0.5) * 12,
        veloY: (Math.random() - 0.5) * 12 - 4,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.2,
        opacity: 1,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: Math.random() * 12 + 14
      });
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Background Ripples - Sound Wave Effect
      if (Math.random() < 0.05) { // Spawn chance
        ripplesRef.current.push({
          x: canvas.width / 2,
          y: canvas.height / 2,
          radius: 0,
          maxRadius: Math.max(canvas.width, canvas.height) * 0.8,
          speed: 1,
          opacity: 0.1
        });
      }

      // Update and Draw Ripples
      ripplesRef.current = ripplesRef.current.filter(ripple => {
        ripple.radius += ripple.speed;
        ripple.opacity = 0.03 * (1 - ripple.radius / ripple.maxRadius);

        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(66, 133, 244, ${Math.max(0, ripple.opacity)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        return ripple.radius < ripple.maxRadius && ripple.opacity > 0;
      });

      // Update and Draw Confetti
      confettiRef.current = confettiRef.current.filter(particle => {
        particle.x += particle.veloX;
        particle.y += particle.veloY;
        particle.veloY += 0.3; // Gravity
        particle.rotation += particle.rotationSpeed;
        particle.opacity -= 0.015;

        ctx.save();
        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.rotation);
        ctx.font = `bold ${particle.size}px monospace`;
        ctx.fillStyle = particle.color;
        ctx.globalAlpha = Math.max(0, particle.opacity);
        ctx.fillText(particle.text, 0, 0);
        ctx.restore();

        return particle.opacity > 0;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      spawnConfetti(e.clientX - rect.left, e.clientY - rect.top);
    }
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white select-none"
      onClick={handleClick}
    >
      {/* Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 1 }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        {/* Logo */}
        <div
          className={`flex items-center justify-center gap-2 mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          style={{ transitionDelay: '0.2s' }}
        >
          <div className="relative w-8 h-8">
            <img src="/logo.png" alt="Verno Logo" className="w-full h-full object-contain" />
          </div>
          <span className="text-gray-600 text-lg">Verno: Your Own Agile Development Team</span>
        </div>

        {/* Heading */}
        <h1
          className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-gray-900 leading-tight mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          style={{ transitionDelay: '0.4s' }}
        >
          Experience liftoff with the{' '}
          <span className="relative">
            next-generation
            <svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 300 12"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="heroLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#660461ff" />
                  <stop offset="50%" stopColor="#281eb3ff" />
                  <stop offset="100%" stopColor="#04b5fbff" />
                </linearGradient>
              </defs>
              <path
                d="M0 6 Q75 0, 150 6 T300 6"
                stroke="url(#heroLogoGradient)"
                strokeWidth="3"
                fill="none"
                className="opacity-60"
              />
            </svg>
          </span>{' '}
          Tool
        </h1>

        {/* CTAs */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          style={{ transitionDelay: '0.6s' }}
        >
          <a
            href="#download"
            className="magnetic-btn group flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-gray-900 rounded-full hover:bg-gray-800 transition-all duration-300 hover:shadow-xl hover:shadow-gray-900/20"
            onClick={(e) => { e.stopPropagation(); handleClick(e); }}
          >
            <Download className="w-4 h-4 transition-transform group-hover:scale-110" />
            {downloadLabel}
          </a>
          <a
            href="#use-cases"
            className="magnetic-btn group flex items-center gap-2 px-6 py-3 text-sm font-medium text-gray-700 bg-gray-100 rounded-full hover:bg-gray-200 transition-all duration-300"
            onClick={(e) => { e.stopPropagation(); handleClick(e); }}
          >
            Explore use cases
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
};

export default Hero;
