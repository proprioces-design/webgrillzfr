import React, { useState, useEffect, useMemo } from 'react';
import { CloseIcon, SearchIcon } from './Icons';
import { Product } from '../types';

interface SearchModalProps {
    isOpen: boolean;
    onClose: () => void;
    products: Product[];
}

const SearchResult: React.FC<{product: Product, onClick: () => void}> = ({ product, onClick }) => (
    <a href={`#prodotti`} onClick={onClick} className="flex items-center gap-4 p-4 bg-cream/5 hover:bg-cream/10 rounded-lg transition-colors group">
        <div className="w-16 h-16 bg-medium-gray flex items-center justify-center text-3xl border border-cream/10 rounded-md flex-shrink-0 group-hover:border-cream/30">
            {product.images[0]}
        </div>
        <div className="flex-1">
            <h3 className="font-bold text-cream">{product.name}</h3>
            <p className="text-sm text-light-gray">{product.category}</p>
        </div>
        <p className="font-serif text-lg text-cream">€{product.price.toLocaleString()}</p>
    </a>
)

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, products }) => {
    const [query, setQuery] = useState('');
    const inputRef = React.useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 300); // Focus input after transition
        } else {
            setQuery(''); // Reset query on close
        }
    }, [isOpen]);

    const filteredProducts = useMemo(() => {
        if (!query) return [];
        return products.filter(p => 
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.category.toLowerCase().includes(query.toLowerCase()) ||
            p.description.toLowerCase().includes(query.toLowerCase())
        );
    }, [query, products]);

    const handleResultClick = () => {
        onClose();
        // The href on the link will handle scrolling
    };

    if (!isOpen) return null;

    return (
         <div className={`fixed inset-0 z-[1100] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose}></div>
            <div className="relative z-10 w-full max-w-3xl mx-auto mt-[10vh] p-4">
                <div className={`transition-all duration-500 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'}`}>
                    <div className="relative">
                        <input
                            ref={inputRef}
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Cerca un prodotto, categoria, materiale..."
                            className="w-full py-5 pl-16 pr-6 bg-dark-gray border-2 border-cream/20 rounded-xl text-cream text-lg placeholder-light-gray focus:outline-none focus:ring-2 focus:ring-cream"
                        />
                        <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-cream/50"/>
                         <button onClick={onClose} className="absolute right-6 top-1/2 -translate-y-1/2 text-cream/50 hover:text-cream">
                            <CloseIcon className="w-6 h-6"/>
                        </button>
                    </div>

                    <div className="mt-6 max-h-[60vh] overflow-y-auto flex flex-col gap-2 pr-2">
                        {query && filteredProducts.length > 0 && (
                             filteredProducts.map(p => <SearchResult key={p.id} product={p} onClick={handleResultClick} />)
                        )}
                        {query && filteredProducts.length === 0 && (
                            <div className="text-center p-8 text-light-gray">
                                <p>Nessun risultato per "{query}"</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
