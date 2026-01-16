'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 w-full px-[5%] py-6 flex justify-between items-center bg-[#050505]/80 backdrop-blur-md z-50 transition-all">
            <div className="text-2xl font-bold font-['Outfit'] tracking-wider">
                PORTFOLIO<span className="text-[#00f2ff]">.</span>
            </div>

            {/* Desktop Menu */}
            <ul className="hidden md:flex gap-10 list-none">
                {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Resume', 'Contact'].map((item) => (
                    <li key={item}>
                        <Link
                            href={`#${item.toLowerCase()}`}
                            className="text-[#a0a0a0] font-medium hover:text-[#00f2ff] relative group transition-colors"
                        >
                            {item}
                            <span className="absolute left-0 bottom-[-5px] w-0 h-[2px] bg-[#00f2ff] transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                    </li>
                ))}
            </ul>

            {/* Mobile Toggle */}
            <div
                className="md:hidden text-2xl cursor-pointer"
                onClick={() => setIsOpen(!isOpen)}
            >
                <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'}`}></i>
            </div>

            {/* Mobile Menu */}
            <ul className={`absolute right-0 top-[70px] w-full bg-[#050505] flex flex-col items-center gap-8 py-8 transition-transform duration-300 md:hidden ${isOpen ? 'translate-y-0' : '-translate-y-[150%]'}`}>
                {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Resume', 'Contact'].map((item) => (
                    <li key={item}>
                        <Link
                            href={`#${item.toLowerCase()}`}
                            className="text-[#a0a0a0] font-medium hover:text-[#00f2ff]"
                            onClick={() => setIsOpen(false)}
                        >
                            {item}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
