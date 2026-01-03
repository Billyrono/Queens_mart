import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Header, Footer } from '../components';
import { Coffee, Clock, Wifi, Music, Phone, Check, ArrowRight, Flame, IceCream, Croissant, Salad } from 'lucide-react';

const ASSET_PATH = '/assets';

const CafePage: React.FC = () => {
    const [isHeroVisible, setIsHeroVisible] = useState(false);
    const [isFeaturesVisible, setIsFeaturesVisible] = useState(false);
    const [isMenuVisible, setIsMenuVisible] = useState(false);
    const heroRef = useRef<HTMLElement>(null);
    const featuresRef = useRef<HTMLElement>(null);
    const menuRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const createObserver = (setter: (val: boolean) => void) => {
            return new IntersectionObserver(
                ([entry]) => { if (entry.isIntersecting) setter(true); },
                { threshold: 0.1 }
            );
        };

        const heroObserver = createObserver(setIsHeroVisible);
        const featuresObserver = createObserver(setIsFeaturesVisible);
        const menuObserver = createObserver(setIsMenuVisible);

        if (heroRef.current) heroObserver.observe(heroRef.current);
        if (featuresRef.current) featuresObserver.observe(featuresRef.current);
        if (menuRef.current) menuObserver.observe(menuRef.current);

        return () => {
            heroObserver.disconnect();
            featuresObserver.disconnect();
            menuObserver.disconnect();
        };
    }, []);

    const features = [
        'Freshly brewed coffee daily',
        'Homemade pastries and snacks',
        'Comfortable seating areas',
        'Free Wi-Fi available',
        'Live music on weekends',
        'Catering services available',
    ];

    const menu = [
        { name: 'Hot Beverages', items: ['Espresso', 'Cappuccino', 'Latte', 'Hot Chocolate'], icon: Flame },
        { name: 'Cold Drinks', items: ['Iced Coffee', 'Smoothies', 'Fresh Juices', 'Milkshakes'], icon: IceCream },
        { name: 'Pastries', items: ['Croissants', 'Muffins', 'Cakes', 'Cookies'], icon: Croissant },
        { name: 'Light Meals', items: ['Sandwiches', 'Salads', 'Wraps', 'Samosas'], icon: Salad },
    ];

    return (
        <div className="min-h-screen">
            <Header />
            <main>
                {/* Hero */}
                <section ref={heroRef} className="relative h-[80vh] min-h-[600px]">
                    <img
                        src={`${ASSET_PATH}/outlet2.png`}
                        alt="Queen's Mart Cafe"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent" />
                    <div className="absolute inset-0 flex items-center">
                        <div className="max-w-[1440px] mx-auto px-5 w-full">
                            <div className={`max-w-xl transition-all duration-1000 ${isHeroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 text-amber-400 text-sm font-medium mb-6">
                                    <Coffee className="w-4 h-4" />
                                    Relax & Refresh
                                </div>
                                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                                    Queen's Mart<br /><span className="text-amber-400">Cafe</span>
                                </h1>
                                <p className="text-xl text-gray-300 mb-8">
                                    Your cozy corner for great coffee and delicious treats. Relax, refresh, and enjoy.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <a href="#menu" className="px-8 py-4 bg-amber-500 text-white rounded-full font-semibold hover:bg-amber-600 hover:scale-105 transition-all shadow-lg shadow-amber-500/30">
                                        View Menu
                                    </a>
                                    <Link to="/contact" className="px-8 py-4 border-2 border-white/50 text-white rounded-full font-semibold hover:bg-white hover:text-black transition-all">
                                        Contact Us
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Info Bar */}
                <section className="bg-gradient-to-r from-amber-500 to-orange-500 text-white py-6">
                    <div className="max-w-[1440px] mx-auto px-5">
                        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
                            {[
                                { icon: Clock, text: '6 AM - 10 PM' },
                                { icon: Wifi, text: 'Free Wi-Fi' },
                                { icon: Music, text: 'Live Music Weekends' },
                            ].map((item, index) => (
                                <div key={index} className="flex items-center gap-3 hover:scale-105 transition-transform cursor-pointer">
                                    <item.icon className="w-6 h-6" />
                                    <span className="font-medium">{item.text}</span>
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
                                <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=400&fit=crop" alt="Coffee" className="rounded-3xl h-[280px] object-cover shadow-xl hover:shadow-2xl transition-shadow" />
                                <img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300&h=400&fit=crop" alt="Latte art" className="rounded-3xl h-[280px] object-cover mt-8 shadow-xl hover:shadow-2xl transition-shadow" />
                            </div>
                            <div className={`order-1 lg:order-2 transition-all duration-700 delay-200 ${isFeaturesVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
                                <span className="inline-block px-4 py-2 bg-amber-500/10 text-amber-600 rounded-full text-sm font-medium mb-4">
                                    The Experience
                                </span>
                                <h2 className="text-4xl md:text-5xl font-bold mb-6">The Perfect Blend</h2>
                                <p className="text-gray-600 text-lg mb-8">
                                    Our cafe offers a warm and inviting atmosphere where you can enjoy premium coffee and delicious snacks.
                                </p>
                                <ul className="space-y-4">
                                    {features.map((feature, index) => (
                                        <li key={index} className="flex items-center gap-4">
                                            <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center flex-shrink-0">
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

                {/* Menu - CENTERED */}
                <section ref={menuRef} id="menu" className="py-24 bg-gradient-to-b from-amber-50 to-white">
                    <div className="max-w-[1440px] mx-auto px-5">
                        <div className={`text-center mb-16 transition-all duration-700 ${isMenuVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <span className="inline-block px-4 py-2 bg-amber-500/10 text-amber-600 rounded-full text-sm font-medium mb-4">
                                Our Menu
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>What We Serve</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto text-lg" style={{ textAlign: 'center' }}>Discover our selection of beverages and delicious treats</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {menu.map((category, index) => (
                                <div
                                    key={index}
                                    className={`bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-amber-100 group ${isMenuVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                                        }`}
                                    style={{ transitionDelay: `${index * 100}ms` }}
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                        <category.icon className="w-7 h-7 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-amber-600 transition-colors">{category.name}</h3>
                                    <ul className="space-y-2">
                                        {category.items.map((item, i) => (
                                            <li key={i} className="flex items-center gap-2 text-gray-600">
                                                <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-28 bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 text-white relative overflow-hidden">
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute top-10 right-20 w-48 h-48 border border-white/10 rounded-full animate-pulse" />
                        <div className="absolute bottom-10 left-20 w-32 h-32 border border-white/10 rounded-full" />
                    </div>

                    <div className="max-w-[1200px] mx-auto px-5 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                                    Visit Our<br />Cafe Today
                                </h2>
                                <p className="text-lg text-white/80 mb-8">
                                    Come for the coffee, stay for the experience. We can't wait to serve you!
                                </p>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
                                <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-amber-600 rounded-full font-semibold hover:scale-105 transition-all shadow-xl">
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

export default CafePage;
