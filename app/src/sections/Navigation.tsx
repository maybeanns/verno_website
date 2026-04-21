import { useState, useEffect } from 'react';
import { ChevronDown, Download } from 'lucide-react';
import { useOS } from '../hooks/useOS';

interface NavigationProps {
  scrollY: number;
}

const Navigation = ({ scrollY }: NavigationProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const os = useOS();
  const downloadLabel = os === 'Other' ? 'Download' : `Download for ${os}`;

  useEffect(() => {
    setIsVisible(scrollY > 100);
  }, [scrollY]);

  const navItems = [
    { label: 'Product', href: '#product' },
    {
      label: 'Use Cases',
      href: '#use-cases',
      dropdown: ['Frontend Developer', 'Fullstack Developer', 'Enterprise Developer']
    },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Blog', href: '#blog' },
    {
      label: 'Resources',
      href: '#resources',
      dropdown: ['Documentation', 'Changelog', 'Press Kit', 'Releases']
    },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isVisible
        ? 'glass border-b border-gray-100/50 shadow-sm'
        : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group">
            <div className="relative w-6 h-6">
              <img src="/logo.png" alt="Verno Logo" className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110" />
            </div>
            <span className={`font-medium text-sm transition-colors ${isVisible ? 'text-gray-900' : 'text-gray-900'}`}>
              Verno
            </span>
          </a>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a
                  href={item.href}
                  className={`flex items-center gap-1 px-3 py-2 text-sm rounded-lg transition-all duration-200 ${isVisible
                    ? 'text-gray-700 hover:text-gray-900 hover:bg-gray-100/50'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100/50'
                    }`}
                >
                  {item.label}
                  {item.dropdown && (
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === item.label ? 'rotate-180' : ''}`} />
                  )}
                </a>

                {/* Dropdown */}
                {item.dropdown && activeDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2 animate-scale-in">
                    {item.dropdown.map((subItem) => (
                      <a
                        key={subItem}
                        href={`#${subItem.toLowerCase().replace(' ', '-')}`}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                      >
                        {subItem}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Download Button */}
          <a
            href="#download"
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-full hover:bg-gray-800 transition-all duration-200 hover:scale-105 hover:shadow-lg"
          >
            <Download className="w-4 h-4" />
            {downloadLabel}
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
