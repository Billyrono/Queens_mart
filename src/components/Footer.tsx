import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const ASSET_PATH = '/assets';

const Footer: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const footerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (footerRef.current) {
            observer.observe(footerRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer ref={footerRef} className="relative bg-gradient-to-b from-[#1a1a1a] to-black text-white pt-20 pb-8 overflow-hidden">
            {/* Footer Vector Background */}
            <img
                src={`${ASSET_PATH}/footer Vector.svg`}
                alt=""
                className="absolute top-0 left-0 w-full h-full object-cover opacity-5 pointer-events-none"
            />

            {/* Decorative Gradient Orbs */}
            <div className={`absolute top-20 left-10 w-72 h-72 bg-[#d71aca]/20 rounded-full blur-[100px] pointer-events-none transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`} />
            <div className={`absolute bottom-20 right-10 w-96 h-96 bg-[#d71aca]/10 rounded-full blur-[120px] pointer-events-none transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`} />

            <div className="max-w-[1440px] mx-auto px-5 w-full relative z-[1]">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand Column */}
                    <div className={`space-y-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        <Link to="/" className="inline-block">
                            <img
                                src={`${ASSET_PATH}/Queen's Mart logo.svg`}
                                alt="Queen's Mart Logo"
                                className="w-[140px] hover:opacity-80 transition-opacity duration-300"
                            />
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Your one-stop destination for quality products and exceptional service.
                            From groceries to fashion, we've got everything you need.
                        </p>

                        {/* Social Media Icons */}
                        <div className="flex gap-4 pt-2">
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-[#d71aca]/20 flex items-center justify-center hover:bg-[#d71aca] hover:scale-110 transition-all duration-300 group"
                            >
                                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-[#d71aca]/20 flex items-center justify-center hover:bg-gradient-to-br hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:scale-110 transition-all duration-300 group"
                            >
                                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                </svg>
                            </a>
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-[#d71aca]/20 flex items-center justify-center hover:bg-[#1DA1F2] hover:scale-110 transition-all duration-300 group"
                            >
                                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </a>
                            <a
                                href="https://wa.me/254717049333"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-[#d71aca]/20 flex items-center justify-center hover:bg-[#25D366] hover:scale-110 transition-all duration-300 group"
                            >
                                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links Column */}
                    <div className={`transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        <h4 className="text-lg font-semibold mb-6 relative inline-block">
                            Quick Links
                            <span className="absolute -bottom-2 left-0 w-10 h-0.5 bg-gradient-to-r from-[#d71aca] to-transparent" />
                        </h4>
                        <ul className="space-y-3">
                            {[
                                { to: '/', label: 'Home' },
                                { to: '/about', label: 'About Us' },
                                { to: '/services', label: 'Our Services' },
                                { to: '/team', label: 'Our Team' },
                                { to: '/contact', label: 'Contact Us' },
                            ].map((link) => (
                                <li key={link.to}>
                                    <Link
                                        to={link.to}
                                        className="text-gray-400 hover:text-[#d71aca] transition-colors duration-300 flex items-center gap-2 group"
                                    >
                                        <span className="w-0 group-hover:w-2 h-0.5 bg-[#d71aca] transition-all duration-300" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Outlets Column */}
                    <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        <h4 className="text-lg font-semibold mb-6 relative inline-block">
                            Our Outlets
                            <span className="absolute -bottom-2 left-0 w-10 h-0.5 bg-gradient-to-r from-[#d71aca] to-transparent" />
                        </h4>
                        <ul className="space-y-3">
                            {[
                                { to: '/supermarket', label: 'Supermarket' },
                                { to: '/cafe', label: 'Queens Cafe' },
                                { to: '/boutique', label: 'Boutique' },
                                { to: '/spare-parts', label: 'Spare Parts' },
                            ].map((link) => (
                                <li key={link.to}>
                                    <Link
                                        to={link.to}
                                        className="text-gray-400 hover:text-[#d71aca] transition-colors duration-300 flex items-center gap-2 group"
                                    >
                                        <span className="w-0 group-hover:w-2 h-0.5 bg-[#d71aca] transition-all duration-300" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact & Hours Column */}
                    <div className={`transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        <h4 className="text-lg font-semibold mb-6 relative inline-block">
                            Contact & Hours
                            <span className="absolute -bottom-2 left-0 w-10 h-0.5 bg-gradient-to-r from-[#d71aca] to-transparent" />
                        </h4>

                        {/* Location */}
                        <div className="flex items-start gap-3 mb-4">
                            <div className="w-10 h-10 rounded-lg bg-[#d71aca]/20 flex items-center justify-center flex-shrink-0 mt-1">
                                <svg className="w-5 h-5 text-[#d71aca]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm">Kericho, Kenya</p>
                                <a
                                    href="https://maps.google.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#d71aca] text-xs hover:underline"
                                >
                                    View on Map →
                                </a>
                            </div>
                        </div>

                        {/* Email */}
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-lg bg-[#d71aca]/20 flex items-center justify-center flex-shrink-0">
                                <svg className="w-5 h-5 text-[#d71aca]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <a href="mailto:info@queensmart.com" className="text-gray-400 text-sm hover:text-[#d71aca] transition-colors">
                                info@queensmart.com
                            </a>
                        </div>

                        {/* Phone */}
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-lg bg-[#d71aca]/20 flex items-center justify-center flex-shrink-0">
                                <svg className="w-5 h-5 text-[#d71aca]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                            </div>
                            <div className="text-gray-400 text-sm">
                                <p>0717 049 333</p>
                                <p>0705 869 944</p>
                            </div>
                        </div>

                        {/* Open Hours - No glassmorphism */}
                        <div className="bg-[#d71aca]/10 rounded-xl p-4 border border-[#d71aca]/20">
                            <div className="flex items-center gap-2 mb-3">
                                <svg className="w-4 h-4 text-[#d71aca]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="text-sm font-medium">Opening Hours</span>
                            </div>
                            <div className="space-y-1 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Mon - Fri</span>
                                    <span className="text-white">8:00 AM - 8:00 PM</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Saturday</span>
                                    <span className="text-white">9:00 AM - 6:00 PM</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Sunday</span>
                                    <span className="text-white">10:00 AM - 4:00 PM</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Newsletter Section - No glassmorphism */}
                <div className={`bg-gradient-to-r from-[#d71aca]/20 to-[#d71aca]/5 rounded-2xl p-6 md:p-8 mb-12 border border-[#d71aca]/20 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="text-center md:text-left">
                            <h3 className="text-xl font-semibold mb-2">Stay Updated</h3>
                            <p className="text-gray-400 text-sm">Subscribe to our newsletter for exclusive deals and updates</p>
                        </div>
                        <div className="flex w-full md:w-auto gap-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 md:w-72 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-[#d71aca] transition-colors"
                            />
                            <button className="px-6 py-3 bg-[#d71aca] text-white rounded-xl font-medium hover:bg-[#d71aca]/80 hover:shadow-lg hover:shadow-[#d71aca]/30 hover:scale-105 transition-all duration-300 whitespace-nowrap">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Section - Centered Copyright */}
                <div className="border-t border-white/10 pt-8">
                    <div className="flex flex-col items-center gap-4">
                        <p className="text-gray-400 text-sm text-center">
                            © 2025 Queens Mart Limited. All Rights Reserved.
                        </p>

                        {/* Back to Top Button */}
                        <button
                            onClick={scrollToTop}
                            className="group flex items-center gap-2 text-gray-400 hover:text-[#d71aca] transition-colors duration-300"
                        >
                            <span className="text-sm">Back to Top</span>
                            <div className="w-8 h-8 rounded-full border border-current flex items-center justify-center group-hover:bg-[#d71aca] group-hover:border-[#d71aca] group-hover:text-white transition-all duration-300">
                                <svg className="w-4 h-4 transform group-hover:-translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                                </svg>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
