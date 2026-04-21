import { useEffect, useRef, useState } from 'react';
import { Download, Bell } from 'lucide-react';

const Pricing = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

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
    <section ref={sectionRef} id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-5xl mx-auto">
        <div 
          className={`grid grid-cols-1 md:grid-cols-2 gap-8 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* For Developers */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative p-8 bg-gray-50 rounded-3xl border border-gray-100 h-full">
              <div className="mb-6">
                <span className="text-sm text-gray-500">Available at no charge</span>
                <h3 className="text-2xl font-medium text-gray-900 mt-2">
                  For developers
                </h3>
                <p className="text-xl text-gray-500 mt-1">
                  Achieve new heights
                </p>
              </div>
              
              <a
                href="#download"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-gray-900 rounded-full hover:bg-gray-800 transition-all duration-300 hover:scale-105"
              >
                <Download className="w-4 h-4" />
                Download
              </a>
            </div>
          </div>

          {/* For Organizations */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-100 to-red-100 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative p-8 bg-gray-50 rounded-3xl border border-gray-100 h-full">
              <div className="mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-gray-600 bg-gray-200 rounded-full">
                  Coming soon
                </span>
                <h3 className="text-2xl font-medium text-gray-900 mt-4">
                  For organizations
                </h3>
                <p className="text-xl text-gray-500 mt-1">
                  Level up your entire team
                </p>
              </div>
              
              <button
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition-all duration-300 hover:scale-105"
              >
                <Bell className="w-4 h-4" />
                Notify me
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
