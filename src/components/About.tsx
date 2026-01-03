import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const ASSET_PATH = '/assets';

const About: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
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
        <section
            ref={sectionRef}
            id="about"
            className="py-24 bg-white overflow-visible relative"
        >
            <div className="max-w-[1440px] mx-auto px-5 w-full flex flex-col lg:flex-row items-center gap-16">
                {/* Image Section with Window Layout */}
                <div className={`flex-1 relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
                    {/* Vector 1 - directly on top of big window */}
                    <img
                        src={`${ASSET_PATH}/Vector1.svg`}
                        alt=""
                        className="absolute -top-8 left-[80px] w-10 z-10 animate-pulse"
                    />

                    {/* Window Layout Container - no hover animation on main container */}
                    <div
                        className="relative"
                        style={{ width: '654px', height: '436px' }}
                    >
                        {/* Background image - full size behind windows - NO scale on hover */}
                        <img
                            src={`${ASSET_PATH}/About.png`}
                            alt="About Queen's Mart"
                            className="absolute top-0 left-0 w-full h-full object-cover"
                            style={{ zIndex: 0 }}
                        />

                        {/* White mask layer with window cutouts */}
                        <svg
                            className="absolute top-0 left-0 w-full h-full"
                            style={{ zIndex: 1 }}
                            viewBox="0 0 654 436"
                            preserveAspectRatio="none"
                        >
                            <defs>
                                <mask id="windowMask">
                                    {/* White = visible, Black = hidden */}
                                    <rect width="654" height="436" fill="white" />
                                    {/* Left big window - centered vertically */}
                                    <rect x="0" y="51" width="321" height="333" rx="12" fill="black" />
                                    {/* Right top window */}
                                    <rect x="333" y="0" width="321" height="292" rx="12" fill="black" />
                                    {/* Right bottom window */}
                                    <rect x="333" y="304" width="321" height="132" rx="12" fill="black" />
                                </mask>
                            </defs>
                            {/* White overlay with mask - hides parts of image */}
                            <rect width="654" height="436" fill="white" mask="url(#windowMask)" />
                        </svg>
                    </div>

                    {/* Vector 3 - below image, 45 degrees */}
                    <img
                        src={`${ASSET_PATH}/Vector3.svg`}
                        alt=""
                        className="absolute -bottom-8 -left-4 w-20 z-10"
                        style={{ transform: 'rotate(45deg)' }}
                    />
                </div>

                {/* Content Section */}
                <div className={`flex-1 relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
                    {/* Vector 2 - above heading */}
                    <img
                        src={`${ASSET_PATH}/Vector2.svg`}
                        alt=""
                        className="absolute -top-16 -left-16 w-8"
                    />

                    {/* Vector 4 - has its own space, not overlapping content */}
                    <div className="mb-8">
                        <img
                            src={`${ASSET_PATH}/vector 4.svg`}
                            alt=""
                            className="w-40 ml-auto float"
                        />
                    </div>

                    <span className="inline-block px-4 py-2 bg-[#d71aca]/10 text-[#d71aca] rounded-full text-sm font-medium mb-4">
                        Who We Are
                    </span>

                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        About <span className="text-[#d71aca]">Queen's Mart</span>
                    </h2>

                    <p className="text-gray-600 text-lg leading-relaxed mb-6">
                        Queens Mart is your one-stop destination for convenience, style, and
                        quality. Combining a supermarket, boutique, café, and spare parts shop,
                        we offer exceptional service and premium products in a welcoming
                        atmosphere.
                    </p>

                    <p className="text-gray-600 text-lg leading-relaxed mb-8">
                        Whether shopping for essentials, updating your wardrobe,
                        enjoying a meal, or finding reliable spare parts, Queens Mart is here to
                        serve you with excellence.
                    </p>

                    <Link
                        to="/about"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-[#d71aca] text-white rounded-full font-semibold hover:bg-[#c018b6] hover:scale-105 transition-all duration-300 shadow-lg shadow-[#d71aca]/30"
                    >
                        Learn More About Us
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default About;
