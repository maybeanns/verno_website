import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  date: string;
  category: string;
  image: string;
  color: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 'gemini-3-flash',
    title: 'Gemini 3 Flash in Verno',
    date: 'Dec 18, 2025',
    category: 'Product',
    image: 'gemini',
    color: 'from-blue-400 to-cyan-400',
  },
  {
    id: 'nano-banana',
    title: 'Ollama in Verno',
    date: 'Nov 21, 2025',
    category: 'Product',
    image: 'ollama',
    color: 'from-yellow-400 to-orange-400',
  },
  {
    id: 'introducing',
    title: 'Introducing Verno',
    date: 'Nov 19, 2025',
    category: 'Product',
    image: 'intro',
    color: 'from-purple-400 to-pink-400',
  },
];

const BlogCard = ({ post, index }: { post: BlogPost; index: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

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

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const renderImage = () => {
    switch (post.image) {
      case 'gemini':
        return (
          <div className="absolute inset-0 bg-black flex items-center justify-center overflow-hidden">
            {/* Particle waves */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300">
              {Array.from({ length: 20 }).map((_, i) => (
                <ellipse
                  key={i}
                  cx="200"
                  cy="150"
                  rx={100 + i * 15}
                  ry={60 + i * 10}
                  fill="none"
                  stroke="rgba(66, 133, 244, 0.3)"
                  strokeWidth="1"
                  strokeDasharray="5 5"
                  style={{
                    animation: `drift ${8 + i * 0.5}s ease-in-out infinite`,
                    animationDelay: `${i * 0.2}s`,
                  }}
                />
              ))}
            </svg>
            <div className="relative z-10 flex items-center gap-2">
              <svg className="w-6 h-6" viewBox="0 0 24 24">
                <defs>
                  <linearGradient id="geminiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4285F4" />
                    <stop offset="100%" stopColor="#34A853" />
                  </linearGradient>
                </defs>
                <path d="M12 2L2 12l10 10 10-10L12 2z" fill="url(#geminiGrad)" />
              </svg>
              <span className="text-white text-lg font-medium">Gemini 3 Flash</span>
            </div>
          </div>
        );
      case 'ollama':
        return (
          <div className="absolute inset-0 bg-black flex items-center justify-center overflow-hidden">
            {/* Particle field */}
            <div className="absolute inset-0">
              {Array.from({ length: 30 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-white/40 rounded-full animate-pulse-glow"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`,
                  }}
                />
              ))}
            </div>
            {/* Ollama Icon */}
            <div className="relative z-10 text-6xl animate-float">
              🦙
            </div>
            <div className="absolute bottom-4 text-white font-medium tracking-wide">
              OLLAMA
            </div>
          </div>
        );
      case 'intro':
        return (
          <div className="absolute inset-0 bg-black flex items-center justify-center overflow-hidden">
            {/* Radial particles */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300">
              {Array.from({ length: 50 }).map((_, i) => {
                const angle = (i / 50) * Math.PI * 2;
                const x1 = 200 + Math.cos(angle) * 50;
                const y1 = 150 + Math.sin(angle) * 50;
                const x2 = 200 + Math.cos(angle) * 180;
                const y2 = 150 + Math.sin(angle) * 120;
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="rgba(66, 133, 244, 0.4)"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                );
              })}
            </svg>
            <div className="relative z-10 text-center">
              <p className="text-white text-lg font-medium">Experience liftoff</p>
              <div className="flex justify-center gap-2 mt-2">
                <ChevronLeft className="w-5 h-5 text-white/60" />
                <ChevronRight className="w-5 h-5 text-white/60" />
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div
      ref={cardRef}
      className={`flex-shrink-0 w-80 snap-start transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <a href={`#${post.id}`} className="block group">
        {/* Image */}
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4">
          {renderImage()}
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
        </div>

        {/* Content */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 group-hover:text-gray-700 transition-colors line-clamp-2">
            {post.title}
          </h3>
          <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.category}</span>
          </div>
          <div className="flex items-center gap-1 mt-3 text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
            Read blog
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </a>
    </div>
  );
};

const Blog = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 340;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section ref={sectionRef} id="blog" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div
          className={`flex items-center justify-between mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <h2 className="text-2xl sm:text-3xl font-medium text-gray-900">
            Latest Blogs
          </h2>
          <a
            href="#all-blogs"
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
          >
            View blog
          </a>
        </div>

        {/* Blog cards */}
        <div className="relative">
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {blogPosts.map((post, index) => (
              <BlogCard key={post.id} post={post} index={index} />
            ))}
          </div>

          {/* Navigation arrows */}
          <div className="flex justify-end gap-2 mt-6">
            <button
              onClick={() => scroll('left')}
              className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;
