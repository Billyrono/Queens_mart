import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Header, Footer } from '../components';
import { ShoppingBag, Clock, MapPin, Phone, Check, ArrowRight, Leaf, Award, Users } from 'lucide-react';

const ASSET_PATH = '/assets';

const SupermarketPage: React.FC = () => {
    const [isHeroVisible, setIsHeroVisible] = useState(false);
    const [isFeaturesVisible, setIsFeaturesVisible] = useState(false);
    const [isCategoriesVisible, setIsCategoriesVisible] = useState(false);
    const heroRef = useRef<HTMLElement>(null);
    const featuresRef = useRef<HTMLElement>(null);
    const categoriesRef = useRef<HTMLElement>(null);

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
        'Fresh produce delivered daily',
        'Wide selection of local and international brands',
        'Weekly specials and discounts',
        'Bulk buying options available',
        'Self-checkout lanes',
        'Loyalty card rewards',
    ];

    const categories = [
        { name: 'Fresh Produce', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop', count: '200+ items' },
        { name: 'Dairy & Eggs', image: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400&h=300&fit=crop', count: '80+ items' },
        { name: 'Bakery', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop', count: '60+ items' },
        { name: 'Beverages', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=300&fit=crop', count: '150+ items' },
    ];

    const stats = [
        { icon: Leaf, value: '500+', label: 'Products' },
        { icon: Users, value: '1000+', label: 'Happy Customers' },
        { icon: Award, value: '5+', label: 'Years Serving' },
    ];

    return (
        <div className="min-h-screen">
            <Header />
            <main>
                {/* Hero */}
                <section ref={heroRef} className="relative h-[80vh] min-h-[600px]">
                    <img
                        src={`${ASSET_PATH}/outlet1.png`}
                        alt="Queen's Mart Supermarket"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent" />
                    <div className="absolute inset-0 flex items-center">
                        <div className="max-w-[1440px] mx-auto px-5 w-full">
                            <div className={`max-w-xl transition-all duration-1000 ${isHeroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/20 text-green-400 text-sm font-medium mb-6">
                                    <ShoppingBag className="w-4 h-4" />
                                    Our Flagship Store
                                </div>
                                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                                    Queen's Mart<br /><span className="text-green-400">Supermarket</span>
                                </h1>
                                <p className="text-xl text-gray-300 mb-8">
                                    Your one-stop shop for all groceries. Fresh produce, quality brands, and unbeatable prices.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <a href="#categories" className="px-8 py-4 bg-green-500 text-white rounded-full font-semibold hover:bg-green-600 hover:scale-105 transition-all shadow-lg shadow-green-500/30">
                                        Explore Products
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
                <section className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-6">
                    <div className="max-w-[1440px] mx-auto px-5">
                        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
                            {[
                                { icon: Clock, text: 'Open 24/7' },
                                { icon: MapPin, text: 'Main Street, Kericho' },
                                { icon: Phone, text: '0717 049 333' },
                            ].map((item, index) => (
                                <div key={index} className="flex items-center gap-3 hover:scale-105 transition-transform cursor-pointer">
                                    <item.icon className="w-6 h-6" />
                                    <span className="font-medium">{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Stats */}
                <section className="py-16 bg-white">
                    <div className="max-w-[1200px] mx-auto px-5">
                        <div className="grid grid-cols-3 gap-8">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center group">
                                    <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-green-500 group-hover:scale-110 transition-all duration-300">
                                        <stat.icon className="w-8 h-8 text-green-600 group-hover:text-white transition-colors" />
                                    </div>
                                    <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                                    <div className="text-gray-500">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Features */}
                <section ref={featuresRef} className="py-24 bg-gray-50">
                    <div className="max-w-[1440px] mx-auto px-5">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div className={`transition-all duration-700 ${isFeaturesVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
                                <span className="inline-block px-4 py-2 bg-green-500/10 text-green-600 rounded-full text-sm font-medium mb-4">
                                    Why Choose Us
                                </span>
                                <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Shop With Us?</h2>
                                <p className="text-gray-600 text-lg mb-8">
                                    Our supermarket offers everything you need for your daily shopping with quality products at competitive prices.
                                </p>
                                <ul className="space-y-4">
                                    {features.map((feature, index) => (
                                        <li
                                            key={index}
                                            className={`flex items-center gap-4 transition-all duration-500 ${isFeaturesVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
                                            style={{ transitionDelay: `${index * 100}ms` }}
                                        >
                                            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                                                <Check className="w-5 h-5 text-white" />
                                            </div>
                                            <span className="text-gray-700 text-lg">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className={`grid grid-cols-2 gap-4 transition-all duration-700 delay-300 ${isFeaturesVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
                                <img src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=300&h=400&fit=crop" alt="Fresh fruits" className="rounded-3xl h-[280px] object-cover shadow-xl hover:shadow-2xl transition-shadow" />
                                <img src="https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=300&h=400&fit=crop" alt="Shopping" className="rounded-3xl h-[280px] object-cover mt-8 shadow-xl hover:shadow-2xl transition-shadow" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Categories - CENTERED */}
                <section ref={categoriesRef} id="categories" className="py-24 bg-white">
                    <div className="max-w-[1440px] mx-auto px-5">
                        <div className={`text-center mb-16 transition-all duration-700 ${isCategoriesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <span className="inline-block px-4 py-2 bg-green-500/10 text-green-600 rounded-full text-sm font-medium mb-4">
                                Browse
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Product Categories</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto text-lg" style={{ textAlign: 'center' }}>Browse our wide selection of products across various categories</p>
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
                                        <p className="text-green-400 text-sm font-medium">{category.count}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-28 bg-gradient-to-br from-green-600 via-green-700 to-emerald-800 text-white relative overflow-hidden">
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute top-10 right-20 w-48 h-48 border border-white/10 rounded-full animate-pulse" />
                        <div className="absolute bottom-10 left-20 w-32 h-32 border border-white/10 rounded-full" />
                        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
                    </div>

                    <div className="max-w-[1200px] mx-auto px-5 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                                    Visit Our<br />Supermarket Today
                                </h2>
                                <p className="text-lg text-white/80 mb-8 leading-relaxed">
                                    Experience the Queen's Mart difference. Quality products, great prices, exceptional service.
                                </p>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
                                <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-green-700 rounded-full font-semibold hover:bg-gray-100 hover:scale-105 transition-all shadow-xl">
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

export default SupermarketPage;
