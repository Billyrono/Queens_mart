import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Header, Footer } from '../components';
import { ShoppingCart, Clock, Home, Truck, Shield, CreditCard, Headphones, Gift, ArrowRight, Phone } from 'lucide-react';

const ASSET_PATH = '/assets';

const ServicesPage: React.FC = () => {
    const [isHeroVisible, setIsHeroVisible] = useState(false);
    const [isGridVisible, setIsGridVisible] = useState(false);
    const [isCTAVisible, setIsCTAVisible] = useState(false);
    const heroRef = useRef<HTMLElement>(null);
    const gridRef = useRef<HTMLElement>(null);
    const ctaRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const createObserver = (setter: (val: boolean) => void) => {
            return new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) setter(true);
                },
                { threshold: 0.1 }
            );
        };

        const heroObserver = createObserver(setIsHeroVisible);
        const gridObserver = createObserver(setIsGridVisible);
        const ctaObserver = createObserver(setIsCTAVisible);

        if (heroRef.current) heroObserver.observe(heroRef.current);
        if (gridRef.current) gridObserver.observe(gridRef.current);
        if (ctaRef.current) ctaObserver.observe(ctaRef.current);

        return () => {
            heroObserver.disconnect();
            gridObserver.disconnect();
            ctaObserver.disconnect();
        };
    }, []);

    const services = [
        {
            icon: ShoppingCart,
            title: 'Budget Supermarket',
            description: 'Affordable essentials and everyday groceries at unbeatable prices.',
            features: ['Fresh produce daily', 'Weekly discounts', 'Quality brands', 'Bulk options'],
            color: 'from-green-500 to-emerald-600',
        },
        {
            icon: Clock,
            title: '24/7 Operations',
            description: 'Shop day or night with around-the-clock convenience.',
            features: ['Always open', 'Night staff available', 'Full service anytime', 'Emergency supplies'],
            color: 'from-blue-500 to-indigo-600',
        },
        {
            icon: Home,
            title: 'Home Products',
            description: 'Curated homeware and décor selection for your living space.',
            features: ['Quality homeware', 'Décor items', 'Kitchen essentials', 'Bedroom accessories'],
            color: 'from-orange-500 to-amber-600',
        },
        {
            icon: Truck,
            title: 'Fast Delivery',
            description: 'Get your orders delivered right to your doorstep.',
            features: ['Same-day delivery', 'Order tracking', 'Safe handling', 'Doorstep service'],
            color: 'from-purple-500 to-violet-600',
        },
        {
            icon: Shield,
            title: 'Quality Guarantee',
            description: "Every product meets our strict quality standards.",
            features: ['Quality checked', 'Money-back guarantee', 'Authentic products', 'Best before checks'],
            color: 'from-red-500 to-rose-600',
        },
        {
            icon: CreditCard,
            title: 'Flexible Payment',
            description: 'Multiple payment options to suit your needs.',
            features: ['M-Pesa accepted', 'Card payments', 'Cash on delivery', 'Credit options'],
            color: 'from-cyan-500 to-teal-600',
        },
        {
            icon: Headphones,
            title: 'Customer Support',
            description: 'Our friendly team is always ready to help.',
            features: ['Friendly staff', 'Quick resolution', 'Multi-language', 'Feedback welcome'],
            color: 'from-pink-500 to-fuchsia-600',
        },
        {
            icon: Gift,
            title: 'Loyalty Rewards',
            description: 'Earn points with every purchase and enjoy exclusive benefits.',
            features: ['Points system', 'Member discounts', 'Birthday treats', 'Exclusive deals'],
            color: 'from-[#d71aca] to-purple-600',
        },
    ];

    return (
        <div className="min-h-screen">
            <Header />
            <main>
                {/* Hero Section */}
                <section
                    ref={heroRef}
                    className="pt-32 pb-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden"
                >
                    <img
                        src={`${ASSET_PATH}/service Vector.svg`}
                        alt=""
                        className="absolute top-20 right-20 w-64 opacity-10"
                    />
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#d71aca]/10 rounded-full blur-3xl" />

                    <div className="max-w-[1440px] mx-auto px-5">
                        <div className={`transition-all duration-700 ${isHeroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <span className="inline-block px-4 py-2 bg-[#d71aca]/20 text-[#d71aca] rounded-full text-sm font-medium mb-4">
                                What We Offer
                            </span>
                            <h1 className="text-5xl md:text-6xl font-bold mb-6">
                                Our <span className="text-[#d71aca]">Services</span>
                            </h1>
                            <p className="text-xl text-gray-400 max-w-2xl">
                                Discover everything Queen's Mart has to offer. We're committed to making your shopping experience exceptional.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section ref={gridRef} className="py-24 bg-white">
                    <div className="max-w-[1440px] mx-auto px-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {services.map((service, index) => (
                                <div
                                    key={index}
                                    className={`group p-8 rounded-3xl bg-white border border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-500 relative overflow-hidden ${isGridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                                        }`}
                                    style={{ transitionDelay: `${index * 75}ms` }}
                                >
                                    {/* Gradient background on hover */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                                        <service.icon className="w-8 h-8 text-white" />
                                    </div>

                                    <h3 className="text-xl font-bold mb-3 group-hover:text-[#d71aca] transition-colors">{service.title}</h3>
                                    <p className="text-gray-500 text-sm mb-5 leading-relaxed">{service.description}</p>

                                    <ul className="space-y-2">
                                        {service.features.map((feature, fIndex) => (
                                            <li key={fIndex} className="flex items-center gap-2 text-sm text-gray-600">
                                                <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color}`} />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section
                    ref={ctaRef}
                    className="py-28 bg-gradient-to-br from-[#d71aca] via-purple-600 to-purple-800 text-white relative overflow-hidden"
                >
                    {/* Animated background decoration */}
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute top-10 right-20 w-64 h-64 border border-white/10 rounded-full animate-pulse" />
                        <div className="absolute bottom-10 left-20 w-48 h-48 border border-white/10 rounded-full" />
                        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
                    </div>

                    <div className="max-w-[1200px] mx-auto px-5 relative z-10">
                        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-700 ${isCTAVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            {/* Left Content */}
                            <div>
                                <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                                    Ready to Experience<br />Our Services?
                                </h2>
                                <p className="text-lg text-white/80 mb-8 leading-relaxed">
                                    Visit any of our outlets today or get in touch with us for more information. We're here to serve you!
                                </p>
                            </div>

                            {/* Right Content - Buttons */}
                            <div className={`flex flex-col sm:flex-row gap-4 lg:justify-end transition-all duration-700 delay-200 ${isCTAVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#d71aca] rounded-full font-semibold hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-xl"
                                >
                                    Contact Us
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                                <a
                                    href="tel:0717049333"
                                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white rounded-full font-semibold hover:bg-white/20 transition-all duration-300"
                                >
                                    <Phone className="w-5 h-5" />
                                    Call Now
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default ServicesPage;
