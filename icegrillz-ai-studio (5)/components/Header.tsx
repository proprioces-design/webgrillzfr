import React, { useState, useEffect, useRef } from 'react';
import { SearchIcon, UserIcon, CartIcon } from './Icons';

interface HeaderProps {
    cartCount: number;
    isLoggedIn: boolean;
    onCartClick: () => void;
    onProfileClick: () => void;
    onAiStudioClick: () => void;
    onSearchClick: () => void;
}

const NavLink: React.FC<{href: string, children: React.ReactNode}> = ({ href, children}) => (
    <a href={href} className="relative text-xs uppercase tracking-[4px] text-cream/80 transition-colors duration-300 hover:text-cream group">
        {children}
        <span className="absolute bottom-[-4px] left-0 w-0 h-px bg-cream transition-all duration-300 group-hover:w-full"></span>
    </a>
)

export const Header: React.FC<HeaderProps> = ({ cartCount, isLoggedIn, onCartClick, onProfileClick, onAiStudioClick, onSearchClick }) => {
    const [isVisible, setIsVisible] = useState(true);
    const lastScrollY = useRef(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY < lastScrollY.current || currentScrollY < 100) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
            lastScrollY.current = currentScrollY;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header 
            className={`fixed top-0 left-0 w-full px-4 sm:px-8 md:px-16 lg:px-24 py-4 flex justify-between items-center z-[100] bg-black/80 backdrop-blur-lg border-b-2 border-cream/10 shadow-lg shadow-black/50 transition-transform duration-500 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}
        >
            <a href="#" className="font-serif text-2xl md:text-3xl font-light tracking-[8px] md:tracking-[12px] uppercase text-cream transition-all hover:text-white hover:shadow-lg hover:shadow-cream/30" style={{textShadow: '0 0 15px var(--gold-shine)'}}>
                ICEGRILLZ
            </a>
            <nav className="hidden lg:flex items-center gap-10">
                <NavLink href="#prodotti">Prodotti</NavLink>
                <NavLink href="#artigianato">Artigianato</NavLink>
                <NavLink href="#testimonianze">Recensioni</NavLink>
            </nav>
            <div className="flex items-center gap-4 md:gap-6">
               <button onClick={onAiStudioClick} className="hidden md:block bg-cream/90 text-black py-2 px-5 text-xs font-bold uppercase tracking-[3px] rounded-sm hover:bg-white hover:shadow-lg hover:shadow-cream/30 transition-all duration-300 active:scale-95">
                    Studio Creativo
                </button>
                <button onClick={onSearchClick} className="text-cream/80 hover:text-cream hover:scale-110 transition-transform"><SearchIcon className="w-5 h-5"/></button>
                <button onClick={onProfileClick} className="text-cream/80 hover:text-cream hover:scale-110 transition-transform"><UserIcon className="w-5 h-5"/></button>
                <button onClick={onCartClick} className="relative text-cream/80 hover:text-cream hover:scale-110 transition-transform">
                    <CartIcon className="w-5 h-5"/>
                    {cartCount > 0 && <span className="absolute -top-2 -right-2 bg-cream text-black w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center animate-pulse">{cartCount}</span>}
                </button>
            </div>
        </header>
    );
};