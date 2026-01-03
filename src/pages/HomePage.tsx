import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Header, Hero, About, Outlets, Services, Footer } from '../components';
import { ArrowRight, MapPin, Phone, Clock, Star } from 'lucide-react';

// Scroll reveal hook
const useScrollReveal = () => {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return { ref, isVisible };
};

const HomePage: React.FC = () => {
    const ctaReveal = useScrollReveal();
    const featuresReveal = useScrollReveal();

    return (
        <div className="min-h-screen">
            <Header />
            <main>
                <Hero />
                <About />
                <Outlets />
                <Services />

                {/* Features/Why Choose Us Section */}
                <section
                    ref={featuresReveal.ref}
                    className="py-24 bg-gray-50 relative overflow-hidden"
                >
                    <div className="max-w-[1200px] mx-auto px-5">
                        {/* CENTERED Header */}
                        <div className={`text-center mb-16 transition-all duration-700 ${featuresReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <span className="inline-block px-4 py-2 bg-[#d71aca]/10 text-[#d71aca] rounded-full text-sm font-medium mb-4">
                                Why Choose Us
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                                The Queen's Mart <span className="text-[#d71aca]">Difference</span>
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed" style={{ textAlign: 'center' }}>
                                Experience shopping like never before with our commitment to quality, service, and value.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[
                                { icon: Clock, title: 'Always Open', desc: '24/7 service for your convenience' },
                                { icon: Star, title: 'Quality First', desc: 'Only the best products for our customers' },
                                { icon: MapPin, title: 'Multiple Outlets', desc: '4 locations to serve you better' },
                                { icon: Phone, title: 'Great Support', desc: 'Friendly staff always ready to help' },
                            ].map((feature, index) => (
                                <div
                                    key={index}
                                    className={`bg-white p-8 rounded-2xl border border-gray-100 hover:border-[#d71aca]/30 hover:shadow-xl transition-all duration-500 group ${featuresReveal.isVisible
                                        ? 'opacity-100 translate-y-0'
                                        : 'opacity-0 translate-y-8'
                                        }`}
                                    style={{ transitionDelay: `${index * 100}ms` }}
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#d71aca]/10 to-purple-500/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#d71aca] transition-all duration-300">
                                        <feature.icon className="w-7 h-7 text-[#d71aca] group-hover:text-white transition-colors" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2 group-hover:text-[#d71aca] transition-colors">{feature.title}</h3>
                                    <p className="text-gray-500">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section
                    ref={ctaReveal.ref}
                    className="py-28 bg-gradient-to-br from-[#d71aca] via-purple-600 to-purple-800 text-white relative overflow-hidden"
                >
                    {/* Animated background elements */}
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute top-10 left-10 w-72 h-72 border border-white/10 rounded-full animate-pulse" />
                        <div className="absolute bottom-10 right-10 w-96 h-96 border border-white/10 rounded-full" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/5 rounded-full" />
                        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
                        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
                    </div>

                    <div className="max-w-[1200px] mx-auto px-5 relative z-10">
                        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-700 ${ctaReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            {/* Left Content */}
                            <div>
                                <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                                    Ready to Experience<br />
                                    <span className="text-white/90">Excellence?</span>
                                </h2>
                                <p className="text-lg text-white/80 mb-8 leading-relaxed">
                                    Visit any of our outlets today and discover why thousands choose Queen's Mart for quality, convenience, and exceptional service.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <Link
                                        to="/contact"
                                        className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#d71aca] rounded-full font-semibold hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-xl"
                                    >
                                        Contact Us
                                        <ArrowRight className="w-5 h-5" />
                                    </Link>
                                    <Link
                                        to="/about"
                                        className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/50 text-white rounded-full font-semibold hover:bg-white hover:text-[#d71aca] transition-all duration-300"
                                    >
                                        Learn More
                                    </Link>
                                </div>
                            </div>

                            {/* Right Content - Contact Info Card */}
                            <div className={`bg-white/10 rounded-3xl p-8 border border-white/20 transition-all duration-700 delay-200 ${ctaReveal.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
                                <h3 className="text-2xl font-bold mb-6">Visit Us Today</h3>
                                <div className="space-y-5">
                                    <div className="flex items-start gap-4 group">
                                        <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0 group-hover:bg-white group-hover:text-[#d71aca] transition-all duration-300">
                                            <MapPin className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="font-semibold mb-1">Our Location</p>
                                            <p className="text-white/70">Queen's Mart Plaza, Main Street, Kericho, Kenya</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4 group">
                                        <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0 group-hover:bg-white group-hover:text-[#d71aca] transition-all duration-300">
                                            <Phone className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="font-semibold mb-1">Call Us</p>
                                            <p className="text-white/70">0717 049 333 / 0705 869 944</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4 group">
                                        <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0 group-hover:bg-white group-hover:text-[#d71aca] transition-all duration-300">
                                            <Clock className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="font-semibold mb-1">Open Hours</p>
                                            <p className="text-white/70">24/7 - We never close!</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default HomePage;
