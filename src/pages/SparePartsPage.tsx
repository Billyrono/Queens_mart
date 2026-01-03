import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Header, Footer } from '../components';
import { Wrench, Phone, Check, ArrowRight, Car, Shield, Award } from 'lucide-react';

const ASSET_PATH = '/assets';

const SparePartsPage: React.FC = () => {
    const [isHeroVisible, setIsHeroVisible] = useState(false);
    const [isFeaturesVisible, setIsFeaturesVisible] = useState(false);
    const [isCategoriesVisible, setIsCategoriesVisible] = useState(false);
    const heroRef = useRef<HTMLElement>(null);
    const featuresRef = useRef<HTMLElement>(null);
    const categoriesRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const createObserver = (setter: (val: boolean) => void) => {
            return new IntersectionObserver(
                ([entry]) => { if (entry.isIntersecting) setter(true); },
                { threshold: 0.1 }
            );
        };

        const heroObserver = createObserver(setIsHeroVisible);
        const featuresObserver = createObserver(setIsFeaturesVisible);
        const categoriesObserver = createObserver(setIsCategoriesVisible);

        if (heroRef.current) heroObserver.observe(heroRef.current);
        if (featuresRef.current) featuresObserver.observe(featuresRef.current);
        if (categoriesRef.current) categoriesObserver.observe(categoriesRef.current);

        return () => {
            heroObserver.disconnect();
            featuresObserver.disconnect();
            categoriesObserver.disconnect();
        };
    }, []);

    const features = [
        'Genuine OEM parts available',
        'Competitive pricing guaranteed',
        'Expert advice and consultation',
        'Wide range of vehicle compatibility',
        'Warranty on all parts',
        'Fast ordering and delivery',
    ];

    const categories = [
        { name: 'Engine Parts', image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=300&fit=crop', count: '200+ parts' },
        { name: 'Brake Systems', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop', count: '80+ parts' },
        { name: 'Electrical', image: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?w=400&h=300&fit=crop', count: '150+ parts' },
        { name: 'Suspension', image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=300&fit=crop', count: '100+ parts' },
    ];

    const stats = [
        { icon: Car, value: '500+', label: 'Parts Available' },
        { icon: Shield, value: '100%', label: 'Genuine Parts' },
        { icon: Award, value: '1 Year', label: 'Warranty' },
    ];

    return (
        <div className="min-h-screen">
            <Header />
            <main>
                {/* Hero */}
                <section ref={heroRef} className="relative h-[80vh] min-h-[600px]">
                    <img
                        src={`${ASSET_PATH}/outlet4.png`}
                        alt="Queen's Mart Spare Parts"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent" />
                    <div className="absolute inset-0 flex items-center">
                        <div className="max-w-[1440px] mx-auto px-5 w-full">
                            <div className={`max-w-xl transition-all duration-1000 ${isHeroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/20 text-orange-400 text-sm font-medium mb-6">
                                    <Wrench className="w-4 h-4" />
                                    Quality Auto Parts
                                </div>
                                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                                    Queen's Mart<br /><span className="text-orange-400">Spare Parts</span>
                                </h1>
                                <p className="text-xl text-gray-300 mb-8">
                                    Quality automotive parts for all your vehicle needs. Genuine parts, expert advice.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <a href="#categories" className="px-8 py-4 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600 hover:scale-105 transition-all shadow-lg shadow-orange-500/30">
                                        Browse Parts
                                    </a>
                                    <Link to="/contact" className="px-8 py-4 border-2 border-white/50 text-white rounded-full font-semibold hover:bg-white hover:text-black transition-all">
                                        Contact Us
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Stats */}
                <section className="py-16 bg-gradient-to-r from-orange-500 to-amber-500 text-white">
                    <div className="max-w-[1200px] mx-auto px-5">
                        <div className="grid grid-cols-3 gap-8">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center group">
                                    <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-white group-hover:scale-110 transition-all duration-300">
                                        <stat.icon className="w-8 h-8 text-white group-hover:text-orange-500 transition-colors" />
                                    </div>
                                    <div className="text-3xl font-bold mb-1">{stat.value}</div>
                                    <div className="text-white/80">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Features */}
                <section ref={featuresRef} className="py-24 bg-white">
                    <div className="max-w-[1440px] mx-auto px-5">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div className={`order-2 lg:order-1 grid grid-cols-2 gap-4 transition-all duration-700 ${isFeaturesVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
                                <img src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=300&h=400&fit=crop" alt="Engine parts" className="rounded-3xl h-[280px] object-cover shadow-xl" />
                                <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=300&h=400&fit=crop" alt="Auto parts" className="rounded-3xl h-[280px] object-cover mt-8 shadow-xl" />
                            </div>
                            <div className={`order-1 lg:order-2 transition-all duration-700 delay-200 ${isFeaturesVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
                                <span className="inline-block px-4 py-2 bg-orange-500/10 text-orange-600 rounded-full text-sm font-medium mb-4">
                                    Why Choose Us
                                </span>
                                <h2 className="text-4xl md:text-5xl font-bold mb-6">Quality You Can Trust</h2>
                                <p className="text-gray-600 text-lg mb-8">
                                    We stock only genuine parts with warranty backed quality guarantee.
                                </p>
                                <ul className="space-y-4">
                                    {features.map((feature, index) => (
                                        <li key={index} className="flex items-center gap-4">
                                            <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
                                                <Check className="w-5 h-5 text-white" />
                                            </div>
                                            <span className="text-gray-700 text-lg">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Categories - CENTERED */}
                <section ref={categoriesRef} id="categories" className="py-24 bg-gray-50">
                    <div className="max-w-[1440px] mx-auto px-5">
                        <div className={`text-center mb-16 transition-all duration-700 ${isCategoriesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <span className="inline-block px-4 py-2 bg-orange-500/10 text-orange-600 rounded-full text-sm font-medium mb-4">
                                Browse
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Parts Categories</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto text-lg" style={{ textAlign: 'center' }}>Find the right parts for your vehicle</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {categories.map((category, index) => (
                                <div
                                    key={index}
                                    className={`group relative rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 ${isCategoriesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                                        }`}
                                    style={{ transitionDelay: `${index * 100}ms` }}
                                >
                                    <img src={category.image} alt={category.name} className="w-full h-[250px] object-cover transition-transform duration-700 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                    <div className="absolute bottom-0 left-0 right-0 p-6">
                                        <h3 className="text-white font-bold text-2xl mb-1">{category.name}</h3>
                                        <p className="text-orange-400 text-sm font-medium">{category.count}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-28 bg-gradient-to-br from-orange-500 via-orange-600 to-amber-600 text-white relative overflow-hidden">
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute top-10 right-20 w-48 h-48 border border-white/10 rounded-full animate-pulse" />
                        <div className="absolute bottom-10 left-20 w-32 h-32 border border-white/10 rounded-full" />
                    </div>

                    <div className="max-w-[1200px] mx-auto px-5 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                                    Need Auto Parts?<br />Visit Us Today
                                </h2>
                                <p className="text-lg text-white/80 mb-8">
                                    Get expert advice and quality parts for your vehicle. We're here to help!
                                </p>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
                                <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-orange-600 rounded-full font-semibold hover:scale-105 transition-all shadow-xl">
                                    Get Directions
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                                <a href="tel:0717049333" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white rounded-full font-semibold hover:bg-white/20 transition-all">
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

export default SparePartsPage;
