import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';

interface DeveloperCase {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  color: string;
}

const developerCases: DeveloperCase[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'developer',
    description: 'Streamline UX development by leveraging browser-in-the-loop agents to automate repetitive tasks.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop&crop=face',
    color: 'from-blue-500/20 to-purple-500/20',
  },
  {
    id: 'fullstack',
    title: 'Fullstack',
    subtitle: 'developer',
    description: 'Build end-to-end applications with agents that understand your entire codebase and infrastructure.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&h=600&fit=crop&crop=face',
    color: 'from-green-500/20 to-teal-500/20',
  },
  {
    id: 'enterprise',
    title: 'Enterprise',
    subtitle: 'developer',
    description: 'Scale development across large teams with agents that maintain consistency and best practices.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&h=600&fit=crop&crop=face',
    color: 'from-orange-500/20 to-red-500/20',
  },
];

const DeveloperCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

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

  const goToSlide = (index: number) => {
    setActiveIndex(index);
    if (carouselRef.current) {
      const slideWidth = carouselRef.current.offsetWidth;
      carouselRef.current.scrollTo({
        left: slideWidth * index,
        behavior: 'smooth',
      });
    }
  };

  const goToPrev = () => {
    const newIndex = activeIndex === 0 ? developerCases.length - 1 : activeIndex - 1;
    goToSlide(newIndex);
  };

  const goToNext = () => {
    const newIndex = activeIndex === developerCases.length - 1 ? 0 : activeIndex + 1;
    goToSlide(newIndex);
  };

  return (
    <section ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-gray-900 leading-tight">
              Built for developers<br />
              <span className="text-gray-500">for the agent-first era</span>
            </h2>
          </div>
          <div className="flex items-end">
            <p className="text-lg text-gray-600">
              Verno is built for user trust, whether you&apos;re a professional developer working in a large enterprise codebase, a hobbyist vibe-coding in their spare time, or anyone in between.
            </p>
          </div>
        </div>

        {/* Carousel */}
        <div
          className={`relative transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <div
            ref={carouselRef}
            className="flex overflow-x-hidden snap-x snap-mandatory"
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {developerCases.map((devCase) => (
              <div
                key={devCase.id}
                className="w-full flex-shrink-0 snap-center px-2"
              >
                <div className="relative aspect-[16/9] rounded-3xl overflow-hidden group cursor-pointer">
                  {/* Background image */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url(${devCase.image})` }}
                  />

                  {/* Overlay gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${devCase.color} opacity-60`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Content */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-between">
                    {/* Title */}
                    <div>
                      <h3 className="text-4xl sm:text-5xl md:text-6xl font-medium text-white">
                        {devCase.title}
                      </h3>
                      <p className="text-4xl sm:text-5xl md:text-6xl font-medium text-white/80">
                        {devCase.subtitle}
                      </p>
                    </div>

                    {/* Watch case button */}
                    <div className="flex justify-center">
                      <button className="flex items-center gap-2 px-5 py-2.5 bg-white text-gray-900 rounded-full font-medium text-sm hover:scale-105 transition-transform shadow-lg">
                        <Play className="w-4 h-4 fill-current" />
                        Watch case
                      </button>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="mt-6 flex items-start justify-between">
                  <div>
                    <h4 className="text-lg font-medium text-gray-900">
                      {devCase.title} {devCase.subtitle}
                    </h4>
                    <p className="text-gray-600 mt-1 max-w-md">
                      {devCase.description}
                    </p>
                  </div>
                  <a
                    href={`#${devCase.id}`}
                    className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
                  >
                    View case
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation arrows */}
          <div className="flex justify-end gap-2 mt-6">
            <button
              onClick={goToPrev}
              className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={goToNext}
              className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-4">
            {developerCases.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${index === activeIndex ? 'bg-gray-900 w-6' : 'bg-gray-300'
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeveloperCarousel;
