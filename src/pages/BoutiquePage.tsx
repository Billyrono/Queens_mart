import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Header, Footer } from '../components';
import { ShoppingBag, Phone, Check, ArrowRight, Sparkles, Heart, Award } from 'lucide-react';

const ASSET_PATH = '/assets';

const BoutiquePage: React.FC = () => {
    const [isHeroVisible, setIsHeroVisible] = useState(false);
    const [isFeaturesVisible, setIsFeaturesVisible] = useState(false);
    const [isCollectionsVisible, setIsCollectionsVisible] = useState(false);
    const heroRef = useRef<HTMLElement>(null);
    const featuresRef = useRef<HTMLElement>(null);
    const collectionsRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const createObserver = (setter: (val: boolean) => void) => {
            return new IntersectionObserver(
                ([entry]) => { if (entry.isIntersecting) setter(true); },
                { threshold: 0.1 }
            );
        };

        const heroObserver = createObserver(setIsHeroVisible);
        const featuresObserver = createObserver(setIsFeaturesVisible);
        const collectionsObserver = createObserver(setIsCollectionsVisible);

        if (heroRef.current) heroObserver.observe(heroRef.current);
        if (featuresRef.current) featuresObserver.observe(featuresRef.current);
        if (collectionsRef.current) collectionsObserver.observe(collectionsRef.current);

        return () => {
            heroObserver.disconnect();
            featuresObserver.disconnect();
            collectionsObserver.disconnect();
        };
    }, []);

    const features = [
        'Latest fashion trends',
        'Quality fabrics and materials',
        'Affordable luxury pieces',
        'Personal styling advice',
        'Alterations available',
        'New arrivals weekly',
    ];

    const collections = [
        { name: "Women's Wear", image: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=400&h=500&fit=crop', count: '100+ styles' },
        { name: "Men's Collection", image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400&h=500&fit=crop', count: '80+ styles' },
        { name: 'Accessories', image: 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?w=400&h=500&fit=crop', count: '150+ items' },
        { name: 'Kids Fashion', image: 'https://images.unsplash.com/photo-1519420573924-65fcd45245f8?w=400&h=500&fit=crop', count: '60+ styles' },
    ];

    const stats = [
        { icon: Sparkles, value: '300+', label: 'Styles' },
        { icon: Heart, value: '500+', label: 'Happy Customers' },
        { icon: Award, value: 'Quality', label: 'Guaranteed' },
    ];

    return (
        <div className="min-h-screen">
            <Header />
            <main>
                {/* Hero */}
                <section ref={heroRef} className="relative h-[80vh] min-h-[600px]">
                    <img
                        src={`${ASSET_PATH}/outlet3.png`}
                        alt="Queen's Mart Boutique"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent" />
                    <div className="absolute inset-0 flex items-center">
                        <div className="max-w-[1440px] mx-auto px-5 w-full">
                            <div className={`max-w-xl transition-all duration-1000 ${isHeroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/20 text-pink-400 text-sm font-medium mb-6">
                                    <ShoppingBag className="w-4 h-4" />
                                    Fashion Forward
                                </div>
                                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                                    Queen's Mart<br /><span className="text-pink-400">Boutique</span>
                                </h1>
                                <p className="text-xl text-gray-300 mb-8">
                                    Discover your unique style with our curated collection of fashion and accessories.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <a href="#collections" className="px-8 py-4 bg-pink-500 text-white rounded-full font-semibold hover:bg-pink-600 hover:scale-105 transition-all shadow-lg shadow-pink-500/30">
                                        Shop Now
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
                <section className="py-16 bg-gradient-to-r from-pink-500 to-rose-500 text-white">
                    <div className="max-w-[1200px] mx-auto px-5">
                        <div className="grid grid-cols-3 gap-8">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center group">
                                    <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-white group-hover:scale-110 transition-all duration-300">
                                        <stat.icon className="w-8 h-8 text-white group-hover:text-pink-500 transition-colors" />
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
                            <div className={`transition-all duration-700 ${isFeaturesVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
                                <span className="inline-block px-4 py-2 bg-pink-500/10 text-pink-600 rounded-full text-sm font-medium mb-4">
                                    Why Choose Us
                                </span>
                                <h2 className="text-4xl md:text-5xl font-bold mb-6">Style Meets Quality</h2>
                                <p className="text-gray-600 text-lg mb-8">
                                    Our boutique offers the latest fashion trends with quality that lasts.
                                </p>
                                <ul className="space-y-4">
                                    {features.map((feature, index) => (
                                        <li key={index} className="flex items-center gap-4">
                                            <div className="w-8 h-8 rounded-full bg-pink-500 flex items-center justify-center flex-shrink-0">
                                                <Check className="w-5 h-5 text-white" />
                                            </div>
                                            <span className="text-gray-700 text-lg">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className={`grid grid-cols-2 gap-4 transition-all duration-700 delay-200 ${isFeaturesVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
                                <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=400&fit=crop" alt="Fashion" className="rounded-3xl h-[280px] object-cover shadow-xl" />
                                <img src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=400&fit=crop" alt="Style" className="rounded-3xl h-[280px] object-cover mt-8 shadow-xl" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Collections - CENTERED */}
                <section ref={collectionsRef} id="collections" className="py-24 bg-pink-50">
                    <div className="max-w-[1440px] mx-auto px-5">
                        <div className={`text-center mb-16 transition-all duration-700 ${isCollectionsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <span className="inline-block px-4 py-2 bg-pink-500/10 text-pink-600 rounded-full text-sm font-medium mb-4">
                                Shop
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Our Collections</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto text-lg" style={{ textAlign: 'center' }}>Explore our carefully curated collections</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {collections.map((collection, index) => (
                                <div
                                    key={index}
                                    className={`group relative rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 ${isCollectionsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                                        }`}
                                    style={{ transitionDelay: `${index * 100}ms` }}
                                >
                                    <img src={collection.image} alt={collection.name} className="w-full h-[350px] object-cover transition-transform duration-700 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                    <div className="absolute bottom-0 left-0 right-0 p-6">
                                        <h3 className="text-white font-bold text-2xl mb-1">{collection.name}</h3>
                                        <p className="text-pink-400 text-sm font-medium">{collection.count}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-28 bg-gradient-to-br from-pink-500 via-rose-500 to-pink-600 text-white relative overflow-hidden">
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute top-10 right-20 w-48 h-48 border border-white/10 rounded-full animate-pulse" />
                        <div className="absolute bottom-10 left-20 w-32 h-32 border border-white/10 rounded-full" />
                    </div>

                    <div className="max-w-[1200px] mx-auto px-5 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                                    Visit Our<br />Boutique Today
                                </h2>
                                <p className="text-lg text-white/80 mb-8">
                                    Discover your perfect style with our expert styling advice and quality fashion.
                                </p>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
                                <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-pink-600 rounded-full font-semibold hover:scale-105 transition-all shadow-xl">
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

export default BoutiquePage;
