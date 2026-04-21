import TextToCodeMarquee from '../components/TextToCodeMarquee';
import { useOS } from '../hooks/useOS';

const Footer = () => {
  const os = useOS();
  const downloadLabel = os === 'Other' ? 'Download' : `Download for ${os}`;

  const footerLinks = {
    product: [
      { label: downloadLabel, href: '#download' },
      { label: 'Product', href: '#product' },
      { label: 'Docs', href: '#docs' },
      { label: 'Changelog', href: '#changelog' },
      { label: 'Press', href: '#press' },
      { label: 'Releases', href: '#releases' },
    ],
    resources: [
      { label: 'Blog', href: '#blog' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Use Cases', href: '#use-cases' },
    ],
  };



  return (
    <footer className="bg-white pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Tagline */}
          <div>
            <p className="text-xl font-medium text-gray-900">
              Experience liftoff
            </p>
          </div>

          {/* Product links */}
          <div>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resource links */}
          <div>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Giant Text Marquee */}
        <div className="overflow-hidden mb-12">
          <TextToCodeMarquee backgroundColor="#ffffff" />
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-gray-100">
          {/* Google logo */}
          <div className="flex items-center gap-2">
            <span className="text-xl font-medium text-gray-700">Verno</span>
          </div>

          {/* Legal links */}
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="https://about.google" className="hover:text-gray-700 transition-colors">
              About
            </a>
            <a href="https://about.google/products" className="hover:text-gray-700 transition-colors">
              Products
            </a>
            <a href="https://policies.google.com/privacy" className="hover:text-gray-700 transition-colors">
              Privacy
            </a>
            <a href="#terms" className="hover:text-gray-700 transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
