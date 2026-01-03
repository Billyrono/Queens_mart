import React from 'react';

const ASSET_PATH = '/assets';

const UnionSection: React.FC = () => {
    return (
        <section className="relative w-full flex items-center justify-center overflow-hidden">
            {/* Union SVG Background */}
            <img
                src={`${ASSET_PATH}/Union.svg`}
                alt=""
                className="w-full h-auto"
            />
            {/* Text Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
                <h2
                    className="text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]"
                    style={{
                        fontFamily: "'Parisienne', cursive",
                        fontSize: '90px',
                    }}
                >
                    Queen's Mart Supermarket
                </h2>
            </div>
        </section>
    );
};

export default UnionSection;
