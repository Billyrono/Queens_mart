import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const ASSET_PATH = '/assets';

// Theme colors for different outlet pages
const pageThemes: { [key: string]: { primary: string; hover: string; shadow: string } } = {
    '/supermarket': { primary: '#22c55e', hover: '#16a34a', shadow: 'rgba(34, 197, 94, 0.3)' },
    '/cafe': { primary: '#f59e0b', hover: '#d97706', shadow: 'rgba(245, 158, 11, 0.3)' },
    '/boutique': { primary: '#ec4899', hover: '#db2777', shadow: 'rgba(236, 72, 153, 0.3)' },
    '/spare-parts': { primary: '#f97316', hover: '#ea580c', shadow: 'rgba(249, 115, 22, 0.3)' },
};

const defaultTheme = { primary: '#d71aca', hover: '#c018b6', shadow: 'rgba(215, 26, 202, 0.3)' };

const Header: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [hoveredLink, setHoveredLink] = useState<string | null>(null);
    const location = useLocation();

    const currentTheme = pageThemes[location.pathname] || defaultTheme;

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    useEffect(() => {
        document.documentElement.style.setProperty('--theme-primary', currentTheme.primary);
    }, [currentTheme]);

    const navLinks = [
        { to: '/', label: 'Home' },
        { to: '/about', label: 'About' },
        { to: '/services', label: 'Services' },
        { to: '/team', label: 'Team' },
        { to: '/contact', label: 'Contact' },
    ];

    const outlets = [
        { to: '/supermarket', label: 'Supermarket' },
        { to: '/cafe', label: 'Cafe' },
        { to: '/boutique', label: 'Boutique' },
        { to: '/spare-parts', label: 'Spare Parts' },
    ];

    const isActive = (path: string) => location.pathname === path;
    const isOutletActive = outlets.some(o => location.pathname === o.to);

    // Get color for link (active, hovered, or default)
    const getLinkColor = (linkTo: string) => {
        if (isActive(linkTo)) return currentTheme.primary;
        if (hoveredLink === linkTo) return currentTheme.primary;
        return 'white';
    };

    return (
        <>
            <header
                className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ease-in-out ${isScrolled
                    ? 'py-3 shadow-lg shadow-black/20'
                    : 'py-5'
                    }`}
                style={{
                    backgroundColor: isScrolled ? 'rgba(0, 0, 0, 0.95)' : 'transparent',
                    backdropFilter: isScrolled ? 'blur(10px)' : 'none',
                }}
            >
                <div className="max-w-[1440px] mx-auto px-5 w-full flex justify-between items-center">
                    {/* Logo */}
                    <Link to="/" className="group flex-shrink-0">
                        <img
                            src={`${ASSET_PATH}/Queen's Mart logo.svg`}
                            alt="Queen's Mart Logo"
                            className={`transition-all duration-300 group-hover:scale-105 ${isScrolled ? 'h-14' : 'h-20'}`}
                        />
                    </Link>

                    {/* Desktop Navigation - CENTERED */}
                    <nav className="hidden lg:flex flex-1 justify-center" style={{ fontFamily: "'Playfair Display', serif" }}>
                        <ul className="flex list-none gap-8 p-0 m-0 items-center">
                            {navLinks.slice(0, 2).map((link) => (
                                <li key={link.to}>
                                    <Link
                                        to={link.to}
                                        className="relative font-medium text-base transition-colors duration-300 py-2"
                                        style={{ color: getLinkColor(link.to) }}
                                        onMouseEnter={() => setHoveredLink(link.to)}
                                        onMouseLeave={() => setHoveredLink(null)}
                                    >
                                        {link.label}
                                        {isActive(link.to) && (
                                            <span
                                                className="absolute bottom-0 left-0 w-full h-0.5 rounded-full"
                                                style={{ backgroundColor: currentTheme.primary }}
                                            />
                                        )}
                                    </Link>
                                </li>
                            ))}

                            {/* Outlets Dropdown */}
                            <li
                                className="relative group"
                                onMouseEnter={() => setHoveredLink('outlets')}
                                onMouseLeave={() => setHoveredLink(null)}
                            >
                                <span
                                    className="font-medium text-base transition-colors duration-300 cursor-pointer py-2 flex items-center gap-1"
                                    style={{ color: isOutletActive ? currentTheme.primary : (hoveredLink === 'outlets' ? currentTheme.primary : 'white') }}
                                >
                                    Outlets
                                    <svg className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </span>
                                {/* Dropdown */}
                                <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
                                    <div className="bg-white rounded-2xl shadow-2xl py-3 min-w-[200px] border border-gray-100 overflow-hidden">
                                        {outlets.map((outlet) => {
                                            const outletTheme = pageThemes[outlet.to] || defaultTheme;
                                            return (
                                                <Link
                                                    key={outlet.to}
                                                    to={outlet.to}
                                                    className={`block px-5 py-3 transition-all duration-200 ${isActive(outlet.to)
                                                        ? 'border-l-4'
                                                        : 'text-gray-700 hover:pl-7'
                                                        }`}
                                                    style={isActive(outlet.to)
                                                        ? { backgroundColor: `${outletTheme.primary}15`, color: outletTheme.primary, borderColor: outletTheme.primary }
                                                        : undefined
                                                    }
                                                    onMouseEnter={(e) => {
                                                        if (!isActive(outlet.to)) {
                                                            e.currentTarget.style.backgroundColor = `${outletTheme.primary}10`;
                                                            e.currentTarget.style.color = outletTheme.primary;
                                                        }
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        if (!isActive(outlet.to)) {
                                                            e.currentTarget.style.backgroundColor = '';
                                                            e.currentTarget.style.color = '';
                                                        }
                                                    }}
                                                >
                                                    {outlet.label}
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </div>
                            </li>

                            {navLinks.slice(2).map((link) => (
                                <li key={link.to}>
                                    <Link
                                        to={link.to}
                                        className="relative font-medium text-base transition-colors duration-300 py-2"
                                        style={{ color: getLinkColor(link.to) }}
                                        onMouseEnter={() => setHoveredLink(link.to)}
                                        onMouseLeave={() => setHoveredLink(null)}
                                    >
                                        {link.label}
                                        {isActive(link.to) && (
                                            <span
                                                className="absolute bottom-0 left-0 w-full h-0.5 rounded-full"
                                                style={{ backgroundColor: currentTheme.primary }}
                                            />
                                        )}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* CTA Button - Dynamic Color */}
                    <div className="hidden lg:block flex-shrink-0">
                        <Link
                            to="/contact"
                            className="px-6 py-2.5 text-white rounded-full font-medium hover:scale-105 transition-all duration-300"
                            style={{
                                backgroundColor: currentTheme.primary,
                                boxShadow: `0 10px 25px -5px ${currentTheme.shadow}`
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = currentTheme.hover}
                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = currentTheme.primary}
                        >
                            Get in Touch
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="lg:hidden w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white transition-colors"
                        style={{ backgroundColor: isMobileMenuOpen ? currentTheme.primary : undefined }}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </header>

            {/* Mobile Menu */}
            <div
                className={`fixed inset-0 z-[99] lg:hidden transition-all duration-500 ${isMobileMenuOpen ? 'visible' : 'invisible'}`}
            >
                {/* Backdrop */}
                <div
                    className={`absolute inset-0 bg-black/80 transition-opacity duration-500 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0'}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                />

                {/* Menu Panel */}
                <div
                    className={`absolute right-0 top-0 h-full w-80 bg-gray-900 transition-transform duration-500 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
                >
                    <div className="pt-24 px-6">
                        <nav>
                            <ul className="space-y-2">
                                {navLinks.map((link) => (
                                    <li key={link.to}>
                                        <Link
                                            to={link.to}
                                            className="block py-3 px-4 rounded-xl font-medium text-lg transition-all duration-200 text-white"
                                            style={isActive(link.to) ? { backgroundColor: currentTheme.primary } : undefined}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}

                                {/* Outlets in mobile */}
                                <li className="pt-4">
                                    <span className="block px-4 text-gray-400 text-sm uppercase tracking-wider mb-2">Outlets</span>
                                    <ul className="space-y-1">
                                        {outlets.map((outlet) => {
                                            const outletTheme = pageThemes[outlet.to] || defaultTheme;
                                            return (
                                                <li key={outlet.to}>
                                                    <Link
                                                        to={outlet.to}
                                                        className="block py-2.5 px-4 rounded-lg text-base transition-all duration-200 text-gray-300"
                                                        style={isActive(outlet.to)
                                                            ? { backgroundColor: `${outletTheme.primary}30`, color: outletTheme.primary }
                                                            : undefined
                                                        }
                                                    >
                                                        {outlet.label}
                                                    </Link>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </li>
                            </ul>
                        </nav>

                        {/* Mobile CTA */}
                        <div className="mt-8">
                            <Link
                                to="/contact"
                                className="block w-full py-4 text-white text-center rounded-xl font-semibold transition-colors"
                                style={{ backgroundColor: currentTheme.primary }}
                            >
                                Get in Touch
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Header;
