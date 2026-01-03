import React, { useEffect, useRef, useState } from 'react';
import { Header, Footer } from '../components';
import { Target, Eye, Heart, Award } from 'lucide-react';

const ASSET_PATH = '/assets';

// Animated Counter Component
const AnimatedCounter: React.FC<{ target: number; suffix?: string; duration?: number }> = ({
    target,
    suffix = '',
    duration = 2000
}) => {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const counterRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.5 }
        );

        if (counterRef.current) {
            observer.observe(counterRef.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        let startTime: number;
        let animationFrame: number;

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);

            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            setCount(Math.floor(easeOutQuart * target));

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            }
        };

        animationFrame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrame);
    }, [isVisible, target, duration]);

    return <div ref={counterRef}>{count}{suffix}</div>;
};

const AboutPage: React.FC = () => {
    return (
        <div className="min-h-screen">
            <Header />
            <main>
                {/* Hero Section */}
                <section className="pt-32 pb-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
                    <img
                        src={`${ASSET_PATH}/Vector3.svg`}
                        alt=""
                        className="absolute bottom-0 left-0 w-64 opacity-10"
                    />
                    <div className="max-w-[1440px] mx-auto px-5">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">
                            About <span className="text-[#d71aca]">Queen's Mart</span>
                        </h1>
                        <p className="text-xl text-gray-400 max-w-3xl">
                            Your one-stop destination for convenience, style, and quality. We've been serving our community with excellence since day one.
                        </p>
                    </div>
                </section>

                {/* Story Section */}
                <section className="py-20 bg-white">
                    <div className="max-w-[1440px] mx-auto px-5">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-4xl font-bold text-[#d71aca] mb-6">Our Story</h2>
                                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                                    Queen's Mart began with a simple vision: to create a shopping destination that truly serves the community. What started as a single supermarket has grown into a multi-faceted retail experience.
                                </p>
                                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                                    Today, we proudly operate four distinct outlets - a budget-friendly supermarket, a trendy boutique, a cozy café, and a reliable spare parts shop. Each outlet maintains our core values of quality, affordability, and exceptional customer service.
                                </p>
                                <p className="text-gray-600 text-lg leading-relaxed">
                                    Our 24/7 operation ensures that we're always here when you need us, making everyday shopping convenient and hassle-free.
                                </p>
                            </div>
                            <div className="relative">
                                <img
                                    src={`${ASSET_PATH}/About.png`}
                                    alt="About Queen's Mart"
                                    className="rounded-3xl shadow-2xl"
                                />
                                <img
                                    src={`${ASSET_PATH}/vector 4.svg`}
                                    alt=""
                                    className="absolute -top-10 -right-10 w-32 opacity-50"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Values Section */}
                <section className="py-20 bg-gray-50">
                    <div className="max-w-[1440px] mx-auto px-5">
                        <h2 className="text-4xl font-bold text-center mb-16">Our Values</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[
                                { icon: Target, title: 'Mission', desc: 'To provide accessible, quality products and services to everyone in our community.' },
                                { icon: Eye, title: 'Vision', desc: 'To be the leading retail destination known for convenience and customer satisfaction.' },
                                { icon: Heart, title: 'Customer First', desc: 'Every decision we make puts our customers\' needs at the center.' },
                                { icon: Award, title: 'Excellence', desc: 'We strive for excellence in everything we do, from products to service.' },
                            ].map((item, index) => (
                                <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                                    <div className="w-14 h-14 rounded-xl bg-[#d71aca]/10 flex items-center justify-center mb-6">
                                        <item.icon className="w-7 h-7 text-[#d71aca]" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                                    <p className="text-gray-600">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Stats Section with Animated Counters */}
                <section className="py-20 bg-gradient-to-r from-[#d71aca] to-purple-600 text-white">
                    <div className="max-w-[1440px] mx-auto px-5">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
                            <div>
                                <div className="text-5xl md:text-6xl font-bold mb-2">
                                    <AnimatedCounter target={4} />
                                </div>
                                <div className="text-lg opacity-90">Outlets</div>
                            </div>
                            <div>
                                <div className="text-5xl md:text-6xl font-bold mb-2">24/7</div>
                                <div className="text-lg opacity-90">Always Open</div>
                            </div>
                            <div>
                                <div className="text-5xl md:text-6xl font-bold mb-2">
                                    <AnimatedCounter target={1000} suffix="+" />
                                </div>
                                <div className="text-lg opacity-90">Happy Customers</div>
                            </div>
                            <div>
                                <div className="text-5xl md:text-6xl font-bold mb-2">
                                    <AnimatedCounter target={5} suffix="+" />
                                </div>
                                <div className="text-lg opacity-90">Years of Service</div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default AboutPage;
