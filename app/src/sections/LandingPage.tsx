import { useEffect, useState } from 'react';
import Navigation from './Navigation';
import Hero from './Hero';
import VideoSection from './VideoSection';
import Features from './Features';
import DeveloperCarousel from './DeveloperCarousel';
import Pricing from './Pricing';
import Blog from './Blog';
import DownloadCTA from './DownloadCTA';
import Footer from './Footer';

const LandingPage = () => {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <Navigation scrollY={scrollY} />
            <main>
                <Hero />
                <VideoSection />
                <Features />
                <DeveloperCarousel />
                <Pricing />
                <Blog />
                <DownloadCTA />
            </main>
            <Footer />
        </>
    );
};

export default LandingPage;
