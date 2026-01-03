import React, { useEffect, useRef, useState } from 'react';
import { Header, Footer } from '../components';
import { Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

const ASSET_PATH = '/assets';

interface TeamMember {
    name: string;
    role: string;
    image: string;
    bio: string;
}

const TeamPage: React.FC = () => {
    const [isHeroVisible, setIsHeroVisible] = useState(false);
    const [isTeamVisible, setIsTeamVisible] = useState(false);
    const [isCTAVisible, setIsCTAVisible] = useState(false);
    const heroRef = useRef<HTMLElement>(null);
    const teamRef = useRef<HTMLElement>(null);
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
        const teamObserver = createObserver(setIsTeamVisible);
        const ctaObserver = createObserver(setIsCTAVisible);

        if (heroRef.current) heroObserver.observe(heroRef.current);
        if (teamRef.current) teamObserver.observe(teamRef.current);
        if (ctaRef.current) ctaObserver.observe(ctaRef.current);

        return () => {
            heroObserver.disconnect();
            teamObserver.disconnect();
            ctaObserver.disconnect();
        };
    }, []);

    const teamMembers: TeamMember[] = [
        {
            name: 'Charles Rutto',
            role: 'Founder & CEO',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face',
            bio: "Visionary leader with 15+ years in retail. Charles founded Queen's Mart with a mission to revolutionize shopping experience.",
        },
        {
            name: 'Ann Rutto',
            role: 'General Manager',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop&crop=face',
            bio: 'Operations expert ensuring every outlet runs smoothly. Ann brings efficiency and excellence to every department.',
        },
        {
            name: 'Emma Rutto',
            role: 'Operations Supervisor',
            image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop&crop=face',
            bio: 'Customer-focused supervisor dedicated to maintaining the highest service standards across all locations.',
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
                        src={`${ASSET_PATH}/Team Vector.svg`}
                        alt=""
                        className="absolute top-10 right-0 w-96 opacity-10"
                    />
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#d71aca]/10 rounded-full blur-3xl" />

                    <div className="max-w-[1440px] mx-auto px-5">
                        <div className={`transition-all duration-700 ${isHeroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <span className="inline-block px-4 py-2 bg-[#d71aca]/20 text-[#d71aca] rounded-full text-sm font-medium mb-4">
                                Our People
                            </span>
                            <h1 className="text-5xl md:text-6xl font-bold mb-6">
                                Meet Our <span className="text-[#d71aca]">Team</span>
                            </h1>
                            <p className="text-xl text-gray-400 max-w-2xl">
                                The dedicated people behind Queen's Mart who work tirelessly to bring you the best shopping experience.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Team Grid */}
                <section ref={teamRef} className="py-24 bg-white">
                    <div className="max-w-[1200px] mx-auto px-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {teamMembers.map((member, index) => (
                                <div
                                    key={index}
                                    className={`group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 ${isTeamVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                                        }`}
                                    style={{ transitionDelay: `${index * 150}ms` }}
                                >
                                    {/* Image */}
                                    <div className="relative h-[350px] overflow-hidden">
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                                        {/* Social Links - appear on hover */}
                                        <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                            <div className="flex gap-3">
                                                <a href="#" className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-[#d71aca] hover:scale-110 transition-all">
                                                    <Twitter className="w-5 h-5" />
                                                </a>
                                                <a href="#" className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-[#d71aca] hover:scale-110 transition-all">
                                                    <Instagram className="w-5 h-5" />
                                                </a>
                                                <a href="#" className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-[#d71aca] hover:scale-110 transition-all">
                                                    <Linkedin className="w-5 h-5" />
                                                </a>
                                            </div>
                                        </div>

                                        {/* Name overlay on image */}
                                        <div className="absolute bottom-6 left-6 right-6">
                                            <h3 className="text-2xl font-bold text-white mb-1">{member.name}</h3>
                                            <p className="text-[#d71aca] font-medium">{member.role}</p>
                                        </div>
                                    </div>

                                    {/* Bio */}
                                    <div className="p-6">
                                        <p className="text-gray-600 leading-relaxed">{member.bio}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Join Us Section */}
                <section
                    ref={ctaRef}
                    className="py-28 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden"
                >
                    {/* Animated background decoration */}
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute top-10 right-20 w-64 h-64 border border-[#d71aca]/20 rounded-full animate-pulse" />
                        <div className="absolute bottom-10 left-20 w-48 h-48 border border-[#d71aca]/20 rounded-full" />
                        <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#d71aca]/5 rounded-full blur-3xl" />
                    </div>

                    <div className="max-w-[1200px] mx-auto px-5 relative z-10">
                        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center transition-all duration-700 ${isCTAVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            {/* Left Content */}
                            <div>
                                <span className="inline-block px-4 py-2 bg-[#d71aca]/20 text-[#d71aca] rounded-full text-sm font-medium mb-4">
                                    Careers
                                </span>
                                <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                                    Join Our<br />Growing Team
                                </h2>
                                <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                                    We're always looking for passionate individuals to join our family. At Queen's Mart, you'll find opportunities to grow, learn, and make a difference.
                                </p>
                                <ul className="space-y-4">
                                    {['Competitive salaries & benefits', 'Growth & learning opportunities', 'Friendly work environment', 'Employee discounts'].map((item, i) => (
                                        <li key={i} className="flex items-center gap-3 text-gray-300">
                                            <div className="w-6 h-6 rounded-full bg-[#d71aca]/20 flex items-center justify-center">
                                                <div className="w-2 h-2 rounded-full bg-[#d71aca]" />
                                            </div>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Right Content - CTA Card */}
                            <div className={`bg-gradient-to-br from-[#d71aca]/10 to-purple-500/10 rounded-3xl p-10 border border-[#d71aca]/20 transition-all duration-700 delay-200 ${isCTAVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
                                <h3 className="text-3xl font-bold mb-4">Ready to Start?</h3>
                                <p className="text-gray-400 mb-8 text-lg">
                                    Send us your resume and tell us why you'd be a great fit for our team.
                                </p>
                                <div className="flex flex-col gap-4">
                                    <a
                                        href="/contact"
                                        className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#d71aca] to-purple-600 text-white rounded-2xl font-semibold hover:shadow-xl hover:shadow-purple-500/30 hover:scale-[1.02] transition-all"
                                    >
                                        Apply Now
                                    </a>
                                    <a
                                        href="mailto:careers@queensmart.com"
                                        className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white rounded-2xl font-semibold hover:bg-white/20 transition-all"
                                    >
                                        <Mail className="w-5 h-5" />
                                        careers@queensmart.com
                                    </a>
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

export default TeamPage;
