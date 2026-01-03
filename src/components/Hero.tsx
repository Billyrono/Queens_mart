import React, { useState, useEffect, useCallback } from 'react';

const ASSET_PATH = '/assets';

interface CarouselSlide {
    image: string;
    title: string;
    subtitle: string;
}

const Hero: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [animationPhase, setAnimationPhase] = useState<'image' | 'overlay' | 'typing' | 'deleting' | 'waiting'>('image');
    const [displayedText, setDisplayedText] = useState('');
    const [showOverlay, setShowOverlay] = useState(false);
    const [showGraphics, setShowGraphics] = useState(false);
    const [bottomTextVisible, setBottomTextVisible] = useState(true);

    const slides: CarouselSlide[] = [
        {
            image: `${ASSET_PATH}/Hero Background.png`,
            title: "Queen's Mart",
            subtitle: "Supermarket"
        },
        {
            image: `${ASSET_PATH}/Queens Botique.png`,
            title: "Queen's Mart",
            subtitle: "Boutique"
        },
        {
            image: `${ASSET_PATH}/Queens Cafe.png`,
            title: "Queen's Mart",
            subtitle: "Cafe"
        },
        {
            image: `${ASSET_PATH}/Queens Spares.png`,
            title: "Queen's Mart",
            subtitle: "Spare Parts"
        },
    ];

    const fullText = `${slides[currentSlide].title} ${slides[currentSlide].subtitle}`;
    const bottomText = `${slides[currentSlide].title} ${slides[currentSlide].subtitle}`;

    // Typewriter effect
    const typeText = useCallback(() => {
        let charIndex = 0;
        const typingInterval = setInterval(() => {
            if (charIndex <= fullText.length) {
                setDisplayedText(fullText.slice(0, charIndex));
                charIndex++;
            } else {
                clearInterval(typingInterval);
                setAnimationPhase('waiting');
                setTimeout(() => {
                    setAnimationPhase('deleting');
                }, 1500);
            }
        }, 80);
        return typingInterval;
    }, [fullText]);

    // Delete text effect
    const deleteText = useCallback(() => {
        let charIndex = fullText.length;
        const deletingInterval = setInterval(() => {
            if (charIndex >= 0) {
                setDisplayedText(fullText.slice(0, charIndex));
                charIndex--;
            } else {
                clearInterval(deletingInterval);
                // Fade out bottom text
                setBottomTextVisible(false);

                setTimeout(() => {
                    setShowOverlay(false);
                    setShowGraphics(false);

                    setTimeout(() => {
                        setCurrentSlide((prev) => (prev + 1) % slides.length);
                        setAnimationPhase('image');
                        setBottomTextVisible(true);
                    }, 500);
                }, 300);
            }
        }, 40);
        return deletingInterval;
    }, [fullText, slides.length]);

    // Animation sequence
    useEffect(() => {
        let timeout: ReturnType<typeof setTimeout>;

        if (animationPhase === 'image') {
            timeout = setTimeout(() => {
                setShowOverlay(true);
                setShowGraphics(true);
                setAnimationPhase('overlay');
            }, 800);
        } else if (animationPhase === 'overlay') {
            timeout = setTimeout(() => {
                setAnimationPhase('typing');
            }, 600);
        }

        return () => clearTimeout(timeout);
    }, [animationPhase, currentSlide]);

    useEffect(() => {
        let interval: ReturnType<typeof setInterval>;

        if (animationPhase === 'typing') {
            interval = typeText();
        } else if (animationPhase === 'deleting') {
            interval = deleteText();
        }

        return () => {
            if (interval) clearInterval(interval);
        };
    }, [animationPhase, typeText, deleteText]);

    return (
        <section id="hero" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-visible">
            {/* Background Image */}
            <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden">
                <img
                    src={slides[currentSlide].image}
                    alt={`${slides[currentSlide].title} ${slides[currentSlide].subtitle}`}
                    className="w-full h-full object-cover"
                />
                <div className="absolute top-0 left-0 w-full h-full bg-black/30"></div>
            </div>

            {/* Hero Graphics SVG */}
            <div
                className={`absolute top-0 left-0 w-full h-full z-[1] overflow-hidden pointer-events-none transition-all duration-1000 ${showGraphics ? 'opacity-100' : 'opacity-0'
                    }`}
            >
                <img
                    src={`${ASSET_PATH}/hero graphics.svg`}
                    alt=""
                    className={`absolute top-0 left-0 w-screen h-screen object-cover transition-all duration-1000 ${showGraphics ? 'scale-100 rotate-0' : 'scale-110 rotate-3'
                        }`}
                    style={{ transformOrigin: 'center center' }}
                />
            </div>

            {/* Dark Cover */}
            <div
                className={`absolute top-0 left-0 w-1/2 h-full z-[2] bg-black pointer-events-none transition-opacity duration-700 ${showOverlay ? 'opacity-75' : 'opacity-0'
                    }`}
                style={{ borderTopRightRadius: '50px' }}
            ></div>

            {/* Typewriter Text */}
            <div className={`absolute top-0 left-0 w-1/2 h-full z-[4] flex items-center justify-center transition-opacity duration-500 ${showOverlay ? 'opacity-100' : 'opacity-0'
                }`}>
                <div className="text-center px-5">
                    <h1
                        className="font-extrabold text-[64px] md:text-[64px] text-[40px] text-white leading-[1.1] drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        {displayedText}
                        <span className="animate-pulse">|</span>
                    </h1>
                </div>
            </div>

            {/* Carousel Indicators */}
            <div className="absolute bottom-32 left-1/4 transform -translate-x-1/2 z-[4] flex gap-3">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => {
                            setShowOverlay(false);
                            setShowGraphics(false);
                            setDisplayedText('');
                            setBottomTextVisible(false);
                            setTimeout(() => {
                                setCurrentSlide(index);
                                setAnimationPhase('image');
                                setBottomTextVisible(true);
                            }, 300);
                        }}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide
                            ? 'bg-[#d71aca] w-8'
                            : 'bg-white/50 hover:bg-white/80'
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>

            {/* Union Section - Simple fade and slide animation */}
            <div className="absolute bottom-0 left-0 right-0 z-[5]">
                <div className="relative w-full">
                    <img
                        src={`${ASSET_PATH}/Union.svg`}
                        alt=""
                        className="w-full h-auto"
                    />
                    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                        <h2
                            className={`text-black drop-shadow-[0_2px_10px_rgba(255,255,255,0.3)] whitespace-nowrap transition-all duration-500 ${bottomTextVisible
                                ? 'opacity-100 translate-y-0'
                                : 'opacity-0 -translate-y-8'
                                }`}
                            style={{
                                fontFamily: "'Parisienne', cursive",
                                fontSize: '70px',
                            }}
                        >
                            {bottomText}
                        </h2>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
