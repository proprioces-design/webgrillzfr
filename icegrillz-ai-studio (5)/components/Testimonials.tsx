import React, { useRef, useEffect, useState } from 'react';
import { Icon } from './Icons';

// FIX: Correctly type the return value of the custom hook as a tuple
// and ensure the boolean is not undefined.
const useIntersectionObserver = (options: IntersectionObserverInit): [React.Dispatch<React.SetStateAction<HTMLElement | null>>, boolean] => {
    const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);
    const [node, setNode] = useState<HTMLElement | null>(null);

    const observer = useRef<IntersectionObserver | null>(null);

    useEffect(() => {
        if (observer.current) observer.current.disconnect();

        observer.current = new window.IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setEntry(entry);
                if (node && observer.current) {
                    observer.current.unobserve(node);
                }
            }
        }, options);

        const { current: currentObserver } = observer;
        if (node) currentObserver.observe(node);

        return () => currentObserver.disconnect();
    }, [node, options]);

    return [setNode, !!entry?.isIntersecting];
};

const TestimonialCard: React.FC<{ quote: string; author: string; style: React.CSSProperties }> = ({ quote, author, style }) => (
    <div className="bg-dark-gray p-10 border border-cream/10 transition-all duration-500 ease-in-out hover:-translate-y-3 hover:shadow-2xl hover:shadow-black/70" style={{clipPath: 'polygon(0% 0%, 100% 5%, 100% 100%, 5% 95%)', ...style}}>
        <Icon name="quote-right" className="text-4xl text-cream/60 mb-6" />
        <p className="font-serif text-lg italic mb-6 text-cream/90 leading-relaxed">"{quote}"</p>
        <p className="text-xs uppercase tracking-[2px] font-semibold text-light-gray">{author}</p>
    </div>
);

export const Testimonials: React.FC = () => {
    const [setRef, isVisible] = useIntersectionObserver({ threshold: 0.1 });

    const testimonials = [
        { quote: "La qualità del platino è ineguagliabile. Il fit è perfetto, non sembra nemmeno di indossarli. Un vero pezzo di alta gioielleria.", author: "MARCO R. - MILANO" },
        { quote: "Ho apprezzato la discrezione e la professionalità. Il design personalizzato è andato oltre ogni mia aspettativa. Cinque stelle non bastano.", author: "ELENA V. - ROMA" },
        { quote: "Prodotto esclusivo e unico. L'attenzione ai dettagli è impressionante. Consiglio ICEGRILLZ a chiunque cerchi il massimo del lusso.", author: "LUCA M. - TORINO" }
    ];

    return (
        <section id="testimonianze" className="py-24 md:py-32 px-4 md:px-8 lg:px-16 bg-black">
             <div 
                // FIX: Removed incorrect type assertion. `setRef` is a valid ref callback.
                ref={setRef}
                className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
             >
                <div className="text-center mb-20 md:mb-24">
                    <p className="text-sm tracking-[8px] uppercase text-light-gray mb-8">IL LUSSO SECONDO I CLIENTI</p>
                    <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light uppercase text-cream tracking-tight relative inline-block">
                        Recensioni
                        <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-24 h-0.5 bg-cream"></span>
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 max-w-7xl mx-auto">
                    {testimonials.map((t, i) => (
                        <TestimonialCard 
                            key={i}
                            quote={t.quote}
                            author={t.author}
                            style={{ transitionDelay: `${i * 150}ms`}}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};