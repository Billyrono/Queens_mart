import React, { useState } from 'react';

const ASSET_PATH = '/assets';

const Contact: React.FC = () => {
    const [activeFilter, setActiveFilter] = useState('Dine with us');
    const [formData, setFormData] = useState({
        name: '',
        contact: '',
        message: '',
    });

    const filters = ['Dine with us', 'Clothes & apparels', 'Auto spare-parts'];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <section id="contact" className="py-20 bg-white relative overflow-hidden">
            {/* Contact Vector Decorations */}
            <img
                src={`${ASSET_PATH}/contact vector 2.svg`}
                alt=""
                className="absolute bottom-20 right-20 w-32 opacity-20 pointer-events-none"
            />
            <img
                src={`${ASSET_PATH}/contact vector 3.svg`}
                alt=""
                className="absolute top-32 right-10 w-24 opacity-30 pointer-events-none"
            />

            {/* Circular Blob - bottom right */}
            <div className="absolute bottom-20 right-40 w-32 h-32 rounded-full bg-purple-500 opacity-20 pointer-events-none"></div>

            <div className="max-w-[800px] mx-auto px-5 w-full">
                {/* Header */}
                <div className="mb-10">
                    <h2 className="text-4xl font-bold text-[#d71aca] mb-2">
                        Contact us!
                    </h2>
                    <p className="text-[#3f3f3f]">What can we do for you?</p>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-4 mb-10">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`px-6 py-[10px] rounded-full font-medium transition-all duration-300 border cursor-pointer ${activeFilter === filter
                                ? 'bg-[#3f3f3f] text-white border-[#3f3f3f]'
                                : 'bg-transparent text-[#898989] border-[#d2d2d2] hover:border-[#3f3f3f]'
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-[30px]">
                    <div className="form-group">
                        <input
                            type="text"
                            name="name"
                            placeholder="Name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full py-4 px-0 border-0 border-b border-[#a09f9f] text-base text-[#3f3f3f] outline-none bg-transparent placeholder:text-[#a09f9f] focus:border-[#d71aca] transition-colors"
                        />
                    </div>
                    <div className="form-group">
                        <input
                            type="text"
                            name="contact"
                            placeholder="Email/Phone number"
                            value={formData.contact}
                            onChange={handleInputChange}
                            className="w-full py-4 px-0 border-0 border-b border-[#a09f9f] text-base text-[#3f3f3f] outline-none bg-transparent placeholder:text-[#a09f9f] focus:border-[#d71aca] transition-colors"
                        />
                    </div>
                    <div className="form-group">
                        <input
                            type="text"
                            name="message"
                            placeholder="What Can we do for you?"
                            value={formData.message}
                            onChange={handleInputChange}
                            className="w-full py-4 px-0 border-0 border-b border-[#a09f9f] text-base text-[#3f3f3f] outline-none bg-transparent placeholder:text-[#a09f9f] focus:border-[#d71aca] transition-colors"
                        />
                    </div>

                    <button
                        type="submit"
                        className="mt-5 w-[60px] h-[60px] rounded-full bg-[#e43dd9] border-none flex items-center justify-center cursor-pointer hover:bg-[#d71aca] transition-colors"
                    >
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Contact;
