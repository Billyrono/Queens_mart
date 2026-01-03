import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const ASSET_PATH = '/assets';

interface OutletCardProps {
    image: string;
    title: string;
    subtitle: string;
    vector: string;
    link: string;
    isHovered: boolean;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
    delay: number;
    isVisible: boolean;
}

const OutletCard: React.FC<OutletCardProps> = ({
    image,
    title,
    subtitle,
    vector,
    link,
    isHovered,
    onMouseEnter,
    onMouseLeave,
    delay,
    isVisible
}) => {
    return (
        <Link
            to={link}
            className={`relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 block group ${isHovered ? 'scale-[1.02] shadow-2xl' : 'shadow-lg'
                } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            style={{ transitionDelay: `${delay}ms` }}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            {/* Image Section with Fading Overlay */}
            <div className="h-[300px] relative overflow-hidden">
                <img
                    src={image}
                    alt={`${title} ${subtitle}`}
                    className={`w-full h-full object-cover transition-transform duration-700 ${isHovered ? 'scale-110' : 'scale-100'
                        }`}
                />
                {/* Gradient Overlay */}
                <div
                    className="absolute inset-0 transition-all duration-500"
                    style={{
                        background: isHovered
                            ? 'linear-gradient(to bottom, transparent 30%, rgba(215, 26, 202, 0.9))'
                            : 'linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.7))'
                    }}
                />

                {/* Content overlay on image */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                    {/* Title */}
                    <h3 className="text-white text-2xl font-bold mb-1">
                        {subtitle}
                    </h3>
                    <p className={`text-sm mb-4 transition-colors duration-300 ${isHovered ? 'text-white/90' : 'text-white/70'
                        }`}>
                        {title}
                    </p>

                    {/* Arrow Button */}
                    <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${isHovered
                            ? 'bg-white text-[#d71aca] translate-x-2'
                            : 'bg-white/20 text-white'
                            }`}
                    >
                        <ArrowRight className="w-5 h-5" />
                    </div>
                </div>
            </div>

            {/* Decorative Vector */}
            <img
                src={vector}
                alt=""
                className={`absolute top-4 right-4 w-20 h-auto transition-all duration-500 pointer-events-none ${isHovered ? 'opacity-100 rotate-12' : 'opacity-30 rotate-0'
                    }`}
                style={{
                    filter: isHovered
                        ? 'invert(100%) brightness(100%)'
                        : 'invert(100%) brightness(50%)'
                }}
            />
        </Link>
    );
};

const Outlets: React.FC = () => {
    const [hoveredIndex, setHoveredIndex] = useState<number>(0);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const outlets = [
        {
            image: `${ASSET_PATH}/outlet1.png`,
            title: 'The Queens Mart',
            subtitle: 'Supermarket',
            vector: `${ASSET_PATH}/Outlet Vector 1.svg`,
            link: '/supermarket'
        },
        {
            image: `${ASSET_PATH}/outlet2.png`,
            title: 'The Queens Mart',
            subtitle: 'Cafe',
            vector: `${ASSET_PATH}/outlet Vector 2.svg`,
            link: '/cafe'
        },
        {
            image: `${ASSET_PATH}/outlet3.png`,
            title: 'The Queens Mart',
            subtitle: 'Boutique',
            vector: `${ASSET_PATH}/outlet Vector 3.svg`,
            link: '/boutique'
        },
        {
            image: `${ASSET_PATH}/outlet4.png`,
            title: 'The Queens Mart',
            subtitle: 'Spare Parts',
            vector: `${ASSET_PATH}/outlet Vector 4.svg`,
            link: '/spare-parts'
        },
    ];

    return (
        <section
            ref={sectionRef}
            id="outlets"
            className="py-24 bg-gray-50 relative overflow-hidden"
        >
            {/* Background decoration */}
            <div className="absolute top-20 right-0 w-96 h-96 bg-[#d71aca]/5 rounded-full blur-3xl" />
            <div className="absolute bottom-20 left-0 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl" />

            <div className="max-w-[1440px] mx-auto px-5 w-full relative z-10">
                {/* Section Header - CENTERED */}
                <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <span className="inline-block px-4 py-2 bg-[#d71aca]/10 text-[#d71aca] rounded-full text-sm font-medium mb-4">
                        Explore
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                        Our <span className="text-[#d71aca]">Outlets</span>
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed" style={{ textAlign: 'center' }}>
                        Discover our diverse range of stores, each offering unique products and exceptional service.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {outlets.map((outlet, index) => (
                        <OutletCard
                            key={index}
                            image={outlet.image}
                            title={outlet.title}
                            subtitle={outlet.subtitle}
                            vector={outlet.vector}
                            link={outlet.link}
                            isHovered={hoveredIndex === index}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => { }}
                            delay={index * 100}
                            isVisible={isVisible}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Outlets;
