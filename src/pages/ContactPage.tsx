import React, { useEffect, useRef, useState } from 'react';
import { Header, Footer } from '../components';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

const ASSET_PATH = '/assets';

const ContactPage: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: 'general',
        message: '',
    });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [formVisible, setFormVisible] = useState(false);
    const heroRef = useRef<HTMLElement>(null);
    const formRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setIsVisible(true);
            },
            { threshold: 0.1 }
        );

        const formObserver = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setFormVisible(true);
            },
            { threshold: 0.1 }
        );

        if (heroRef.current) observer.observe(heroRef.current);
        if (formRef.current) formObserver.observe(formRef.current);

        return () => {
            observer.disconnect();
            formObserver.disconnect();
        };
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        // Reset after 3 seconds
        setTimeout(() => {
            setIsSubmitted(false);
            setFormData({ name: '', email: '', phone: '', service: 'general', message: '' });
        }, 3000);
    };

    const contactInfo = [
        {
            icon: MapPin,
            title: 'Our Location',
            content: "Queen's Mart Plaza, Main Street, Kericho, Kenya",
            color: 'from-[#d71aca] to-purple-600'
        },
        {
            icon: Phone,
            title: 'Phone Numbers',
            content: '0717 049 333 / 0705 869 944',
            color: 'from-green-500 to-emerald-600'
        },
        {
            icon: Mail,
            title: 'Email Address',
            content: 'info@queensmart.com',
            color: 'from-blue-500 to-indigo-600'
        },
        {
            icon: Clock,
            title: 'Working Hours',
            content: 'Open 24/7 - We never close!',
            color: 'from-orange-500 to-amber-600'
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
                        src={`${ASSET_PATH}/contact vector 2.svg`}
                        alt=""
                        className="absolute top-20 right-20 w-64 opacity-10"
                    />
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#d71aca]/10 rounded-full blur-3xl" />

                    <div className="max-w-[1440px] mx-auto px-5">
                        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <span className="inline-block px-4 py-2 bg-[#d71aca]/20 text-[#d71aca] rounded-full text-sm font-medium mb-4">
                                Contact Us
                            </span>
                            <h1 className="text-5xl md:text-6xl font-bold mb-6">
                                Get in <span className="text-[#d71aca]">Touch</span>
                            </h1>
                            <p className="text-xl text-gray-400 max-w-2xl">
                                Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Contact Cards */}
                <section className="py-12 bg-white relative -mt-10 z-10">
                    <div className="max-w-[1200px] mx-auto px-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {contactInfo.map((item, index) => (
                                <div
                                    key={index}
                                    className={`bg-white rounded-2xl p-6 shadow-xl border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                                        }`}
                                    style={{ transitionDelay: `${index * 100 + 200}ms` }}
                                >
                                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                        <item.icon className="w-7 h-7 text-white" />
                                    </div>
                                    <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                                    <p className="text-gray-600 text-sm">{item.content}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Contact Form Section */}
                <section ref={formRef} className="py-20 bg-gray-50">
                    <div className="max-w-[1200px] mx-auto px-5">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                            {/* Left - Info */}
                            <div className={`transition-all duration-700 ${formVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
                                <h2 className="text-4xl font-bold mb-6">
                                    Let's Start a <span className="text-[#d71aca]">Conversation</span>
                                </h2>
                                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                                    Whether you have a question about our products, services, or anything else, our team is ready to answer all your questions.
                                </p>

                                {/* Map placeholder */}
                                <div className="rounded-2xl overflow-hidden h-[300px] bg-gray-200 relative group">
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63793.29990267706!2d35.25!3d-0.37!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182a54f3f3f3f3f3%3A0x0!2sKericho%2C%20Kenya!5e0!3m2!1sen!2s!4v1234567890"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        className="grayscale hover:grayscale-0 transition-all duration-500"
                                    />
                                    <div className="absolute inset-0 bg-[#d71aca]/10 pointer-events-none group-hover:opacity-0 transition-opacity" />
                                </div>
                            </div>

                            {/* Right - Form */}
                            <div className={`bg-white rounded-3xl p-8 shadow-xl border border-gray-100 transition-all duration-700 delay-200 ${formVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
                                {isSubmitted ? (
                                    <div className="text-center py-16">
                                        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6 animate-bounce">
                                            <CheckCircle className="w-10 h-10 text-green-600" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                                        <p className="text-gray-600">We'll get back to you as soon as possible.</p>
                                    </div>
                                ) : (
                                    <>
                                        <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
                                        <form onSubmit={handleSubmit} className="space-y-5">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                                <div className="relative">
                                                    <input
                                                        type="text"
                                                        placeholder="Your Name"
                                                        value={formData.name}
                                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                        className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 focus:border-[#d71aca] focus:outline-none transition-all duration-300 bg-gray-50 focus:bg-white"
                                                        required
                                                    />
                                                </div>
                                                <div className="relative">
                                                    <input
                                                        type="email"
                                                        placeholder="Your Email"
                                                        value={formData.email}
                                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                        className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 focus:border-[#d71aca] focus:outline-none transition-all duration-300 bg-gray-50 focus:bg-white"
                                                        required
                                                    />
                                                </div>
                                            </div>
                                            <input
                                                type="tel"
                                                placeholder="Phone Number"
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 focus:border-[#d71aca] focus:outline-none transition-all duration-300 bg-gray-50 focus:bg-white"
                                            />
                                            <select
                                                value={formData.service}
                                                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                                className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 focus:border-[#d71aca] focus:outline-none transition-all duration-300 bg-gray-50 focus:bg-white cursor-pointer"
                                            >
                                                <option value="general">General Inquiry</option>
                                                <option value="supermarket">Supermarket</option>
                                                <option value="cafe">Cafe</option>
                                                <option value="boutique">Boutique</option>
                                                <option value="spares">Spare Parts</option>
                                            </select>
                                            <textarea
                                                placeholder="Your Message"
                                                rows={5}
                                                value={formData.message}
                                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                                className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 focus:border-[#d71aca] focus:outline-none transition-all duration-300 resize-none bg-gray-50 focus:bg-white"
                                                required
                                            />
                                            <button
                                                type="submit"
                                                className="w-full py-4 bg-gradient-to-r from-[#d71aca] to-purple-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-purple-500/30 hover:scale-[1.02] transition-all duration-300"
                                            >
                                                Send Message
                                                <Send className="w-5 h-5" />
                                            </button>
                                        </form>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default ContactPage;
