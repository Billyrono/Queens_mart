import React from 'react';

const ASSET_PATH = '/assets';

interface TeamMemberProps {
    name: string;
    role: string;
    image: string;
}

const TeamCard: React.FC<TeamMemberProps> = ({ name, role, image }) => {
    return (
        <div className="w-[300px] relative rounded-[9px] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.1)]">
            {/* Team Image */}
            <div className="h-[350px] relative">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Team Info */}
            <div className="bg-[#d71aca] text-white py-4 px-5">
                <h3 className="text-lg font-bold mb-1">{name}</h3>
                <p className="text-sm mb-[10px] opacity-90">{role}</p>
                <div className="flex gap-[10px]">
                    {/* Twitter */}
                    <svg className="w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                    </svg>
                    {/* Instagram */}
                    <svg className="w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    {/* LinkedIn */}
                    <svg className="w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
                    </svg>
                </div>
            </div>
        </div>
    );
};

const Team: React.FC = () => {
    const teamMembers = [
        {
            name: 'Charles Rutto',
            role: 'Founder',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=350&fit=crop&crop=face',
        },
        {
            name: 'Ann Rutto',
            role: 'Manager',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=350&fit=crop&crop=face',
        },
        {
            name: 'Emma Rutto',
            role: 'Supervisor',
            image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=350&fit=crop&crop=face',
        },
    ];

    return (
        <section id="team" className="py-20 bg-white relative overflow-hidden">
            {/* Team Vector Decoration */}
            <img
                src={`${ASSET_PATH}/Team Vector.svg`}
                alt=""
                className="absolute top-20 right-10 w-[200px] opacity-30 pointer-events-none"
            />

            {/* Circular Blob - bottom right */}
            <div className="absolute bottom-20 right-32 w-24 h-24 rounded-full bg-purple-500 opacity-20 pointer-events-none"></div>

            <div className="max-w-[1440px] mx-auto px-5 w-full">
                <h2 className="text-4xl font-bold text-[#d71aca] mb-10 text-center">
                    Our Team
                </h2>
                <div className="flex justify-center gap-[30px] flex-wrap">
                    {teamMembers.map((member, index) => (
                        <TeamCard
                            key={index}
                            name={member.name}
                            role={member.role}
                            image={member.image}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;
