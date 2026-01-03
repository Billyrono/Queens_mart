import React, { useState } from 'react';
import { ShoppingCart, Clock, Home, Truck, ArrowRight } from 'lucide-react';

const ASSET_PATH = '/assets';

const Services: React.FC = () => {
    const [activeService, setActiveService] = useState(0);

    const services = [
        {
            title: 'Budget Supermarket',
            description: 'Affordable essentials and everyday groceries at unbeatable prices.',
            Icon: ShoppingCart,
            color: '#d71aca',
        },
        {
            title: '24/7 Open',
            description: 'Shop day or night with around-the-clock convenience.',
            Icon: Clock,
            color: '#a855f7',
        },
        {
            title: 'Home Products',
            description: 'Curated homeware and décor selection for your living space.',
            Icon: Home,
            color: '#e879f9',
        },
        {
            title: 'Fast Delivery',
            description: 'Get your orders delivered right to your doorstep.',
            Icon: Truck,
            color: '#c084fc',
        },
    ];

    return (
        <section id="services" className="min-h-screen h-screen bg-[#0f0f0f] text-white overflow-hidden relative flex items-center">
            {/* Service Vectors as backgrounds */}
            <img
                src={`${ASSET_PATH}/service Vector.svg`}
                alt=""
                className="absolute top-10 left-0 w-48 opacity-20 pointer-events-none"
            />
            <img
                src={`${ASSET_PATH}/Service Vector 2.svg`}
                alt=""
                className="absolute bottom-10 right-0 w-56 opacity-20 pointer-events-none"
            />
            <img
                src={`${ASSET_PATH}/Service vector 3.svg`}
                alt=""
                className="absolute top-1/3 right-10 w-32 opacity-15 pointer-events-none"
            />
            <img
                src={`${ASSET_PATH}/service Vector.svg`}
                alt=""
                className="absolute bottom-1/4 left-20 w-24 opacity-10 pointer-events-none rotate-45"
            />

            <div className="max-w-[1440px] mx-auto px-5 w-full relative z-10">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-6xl font-bold mb-4 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                        See what we can do
                        <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-[#d71aca] via-purple-400 to-fuchsia-400">
                            for you
                        </span>
                    </h2>
                    <p className="text-gray-500 text-lg max-w-xl mx-auto">
                        Experience convenience, quality, and exceptional service
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => {
                        const IconComponent = service.Icon;
                        const isActive = activeService === index;

                        return (
                            <div
                                key={index}
                                className={`group relative rounded-2xl cursor-pointer transition-all duration-500 border-2 ${isActive
                                    ? 'border-current scale-[1.02]'
                                    : 'border-gray-800 hover:border-gray-700'
                                    }`}
                                onMouseEnter={() => setActiveService(index)}
                                style={{
                                    borderColor: isActive ? service.color : undefined
                                }}
                            >
                                {/* Card content */}
                                <div className="p-6">
                                    {/* Icon */}
                                    <div
                                        className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 border-2 transition-all duration-500"
                                        style={{
                                            borderColor: isActive ? service.color : '#374151',
                                            backgroundColor: isActive ? `${service.color}15` : 'transparent'
                                        }}
                                    >
                                        <IconComponent
                                            className="w-7 h-7 transition-colors duration-500"
                                            style={{ color: isActive ? service.color : '#9ca3af' }}
                                            strokeWidth={1.5}
                                        />
                                    </div>

                                    {/* Title */}
                                    <h3
                                        className="text-lg font-bold mb-2 transition-colors duration-500"
                                        style={{ color: isActive ? service.color : 'white' }}
                                    >
                                        {service.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-gray-500 text-sm leading-relaxed">
                                        {service.description}
                                    </p>

                                    {/* Arrow */}
                                    <div className={`mt-4 transition-all duration-500 ${isActive ? 'opacity-100' : 'opacity-0'
                                        }`}>
                                        <ArrowRight className="w-5 h-5" style={{ color: service.color }} />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* CTA */}
                <div className="text-center mt-12">
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#d71aca] to-purple-500 rounded-full text-white font-semibold hover:scale-105 transition-transform duration-300"
                    >
                        Get Started
                        <ArrowRight className="w-5 h-5" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Services;
