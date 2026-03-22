
'use client';

import { useState } from 'react';
import Link from 'next/link';

const StartFreeButton = () => {
    const [isHovered, setIsHovered] = useState(false);

    const buttonStyle: React.CSSProperties = {
        background: 'linear-gradient(135deg, rgb(26, 26, 26) 0%, rgb(10, 10, 10) 100%)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: isHovered
            ? '0 12px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.15), inset 0 -1px 0 rgba(0,0,0,0.6), 0 0 0 2px rgba(224, 153, 54, 0.4)'
            : '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -1px 0 rgba(0,0,0,0.5)',
        transition: '0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: isHovered ? 'translateY(-2px)' : 'translateY(0px)',
        height: '60px',
        scale: 1,
    };

    return (
        <Link href="tel:+61448481515">
            <button
                className="inline-flex transition overflow-hidden group text-sm font-medium text-white rounded-full pt-3 pr-5 pb-3 pl-5 relative gap-x-2 gap-y-2 items-center"
                style={buttonStyle}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <div className="loader" style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: '100%', zIndex: 1, backgroundColor: 'transparent', mask: 'repeating-linear-gradient(90deg, transparent 0, transparent 6px, black 7px, black 8px)', WebkitMask: 'repeating-linear-gradient(90deg, transparent 0, transparent 6px, black 7px, black 8px)' }}>
                    <div style={{ content: '""', position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundImage: 'radial-gradient(circle at 50% 50%, #E09936 0%, transparent 50%), radial-gradient(circle at 45% 45%, #E9B15F 0%, transparent 45%), radial-gradient(circle at 55% 55%, #C8812D 0%, transparent 45%), radial-gradient(circle at 45% 55%, #E59529 0%, transparent 45%), radial-gradient(circle at 55% 45%, #DBA043 0%, transparent 45%)', mask: 'radial-gradient(circle at 50% 50%, transparent 0%, transparent 10%, black 25%)', WebkitMask: 'radial-gradient(circle at 50% 50%, transparent 0%, transparent 10%, black 25%)', animation: 'transform-animation 2s infinite alternate, opacity-animation 4s infinite', animationTimingFunction: 'cubic-bezier(0.6, 0.8, 0.5, 1)', filter: 'drop-shadow(0 0 8px rgba(224, 153, 54, 0.6))' }} />
                </div>
                <span style={{ position: 'relative', zIndex: 2, fontFamily: "'Inter', sans-serif", fontSize: '1em', fontWeight: 600, userSelect: 'none', color: '#fff', display: 'flex', gap: '0.5rem' }}>
                    +61 448 481 515
                </span>
            </button>
        </Link>
    );
};

export default StartFreeButton;
