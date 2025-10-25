import React, { useState, useEffect, useCallback } from 'react';
import { products as initialProducts } from './constants';
import { Product, CartItem, NotificationMessage, User, Order } from './types';

import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductSection } from './components/ProductSection';
import { Features } from './components/Features';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { CartSidebar } from './components/CartSidebar';
import { AuthModal } from './components/AuthModal';
import { ProfileModal } from './components/ProfileModal';
import { CheckoutModal } from './components/CheckoutModal';
import { AiStudioModal } from './components/AiStudioModal';
import { ChatWidget } from './components/ChatWidget';
import { Notification } from './components/Notification';
import { SearchModal } from './components/SearchModal';


// Mock window.aistudio for Veo API key selection if not present
if (typeof window !== 'undefined' && !(window as any).aistudio) {
    (window as any).aistudio = {
        hasSelectedApiKey: async () => {
             return typeof process !== 'undefined' && process.env && !!process.env.API_KEY;
        },
        openSelectKey: async () => {
            alert("Per questa funzionalità è richiesta una chiave API. Consulta ai.google.dev/gemini-api/docs/billing per informazioni sulla fatturazione.");
            // In a real scenario, this would trigger a native key selection dialog.
            // We are mocking a successful selection for development purposes.
            return true;
        }
    };
}

const mockUser: User = { name: 'Mario Rossi', email: 'mario.rossi@email.com' };
const mockOrders: Order[] = [
    { id: "7C65F", date: "15 Luglio 2024", total: 9500, status: 'Spedito', items: [{...initialProducts[0], quantity: 1}] },
    { id: "6B43E", date: "02 Maggio 2024", total: 1800, status: 'Consegnato', items: [{...initialProducts[1], quantity: 1}] },
    { id: "5A12D", date: "11 Gennaio 2024", total: 12500, status: 'Consegnato', items: [{...initialProducts[2], quantity: 1}] },
];


export default function App() {
    const [products] = useState<Product[]>(initialProducts);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
    const [isAiModalOpen, setIsAiModalOpen] = useState(false);
    const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
    const [notification, setNotification] = useState<NotificationMessage | null>(null);

    const [isLoading, setIsLoading] = useState(true);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [orderHistory, setOrderHistory] = useState<Order[]>([]);

    useEffect(() => {
        // Preloader
        const preloader = document.getElementById('preloader');
        const timer = setTimeout(() => {
            if (preloader) preloader.classList.add('loaded');
            setIsLoading(false);
        }, 3000);

        // Exit Animation
        const handleBeforeUnload = (e: BeforeUnloadEvent) => {
            document.body.classList.add('is-leaving');
        };
        window.addEventListener('beforeunload', handleBeforeUnload);

        return () => {
            clearTimeout(timer);
            window.removeEventListener('beforeunload', handleBeforeUnload);
        }
    }, []);

    const showNotification = useCallback((message: string, type: 'success' | 'error' | 'info' = 'info') => {
        setNotification({ id: Date.now(), message, type });
    }, []);

    const handleLogin = (user: User, orders: Order[]) => {
        setIsLoggedIn(true);
        setCurrentUser(user);
        setOrderHistory(orders);
        setIsAuthModalOpen(false);
        setIsProfileModalOpen(true);
        showNotification(`Bentornato, ${user.name}!`, 'success');
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        setCurrentUser(null);
        setOrderHistory([]);
        setIsProfileModalOpen(false);
        showNotification('Logout effettuato con successo.', 'info');
    };

    const addToCart = (product: Product, quantity: number) => {
        if (quantity <= 0) return;
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
                );
            }
            return [...prevCart, { ...product, quantity }];
        });
        showNotification(`${quantity} x ${product.name} aggiunto al carrello!`, 'success');
        setTimeout(() => setIsCartOpen(true), 300);
    };

    const updateQuantity = (productId: number, newQuantity: number) => {
        setCart(cart =>
            cart
                .map(item => (item.id === productId ? { ...item, quantity: newQuantity } : item))
                .filter(item => item.quantity > 0)
        );
    };
    
    const removeFromCart = (productId: number) => {
        setCart(cart => cart.filter(item => item.id !== productId));
        showNotification('Prodotto rimosso dal carrello.', 'info');
    };

    const clearCart = () => {
        setCart([]);
    };
    
    const handleCheckout = () => {
        if (!isLoggedIn) {
            showNotification('Devi effettuare il login per procedere.', 'info');
            setIsCartOpen(false);
            setIsAuthModalOpen(true);
            return;
        }
        setIsCartOpen(false);
        setIsCheckoutModalOpen(true);
    };
    
    const handlePurchaseComplete = () => {
        const newOrder: Order = {
            id: Math.random().toString(36).substring(2, 7).toUpperCase(),
            date: new Date().toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' }),
            total: cartTotal,
            status: 'In Lavorazione',
            items: [...cart]
        };
        setOrderHistory(prev => [newOrder, ...prev]);
        clearCart();
        setIsCheckoutModalOpen(false);
        showNotification('Grazie per il tuo acquisto!', 'success');
    }

    const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    const handleProfileClick = () => {
        if(isLoggedIn) {
            setIsProfileModalOpen(true);
        } else {
            setIsAuthModalOpen(true);
        }
    }

    if (isLoading) {
        return null; // The preloader in index.html is handling the visual part
    }

    return (
        <div className="bg-black text-cream font-sans min-h-screen">
            
            <Header 
                cartCount={cartCount}
                isLoggedIn={isLoggedIn}
                onCartClick={() => setIsCartOpen(true)}
                onProfileClick={handleProfileClick}
                onAiStudioClick={() => setIsAiModalOpen(true)}
                onSearchClick={() => setIsSearchModalOpen(true)}
            />
            
            <main>
                <Hero />
                <ProductSection products={products} onAddToCart={addToCart} />
                <Features />
                <Testimonials />
            </main>

            <Footer />
            
            <CartSidebar 
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                cartItems={cart}
                total={cartTotal}
                onUpdateQuantity={updateQuantity}
                onRemoveItem={removeFromCart}
                onCheckout={handleCheckout}
            />

            <AuthModal 
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
                onLoginSuccess={() => handleLogin(mockUser, mockOrders)}
                onRegisterSuccess={() => handleLogin(mockUser, [])}
            />

            <ProfileModal
                isOpen={isProfileModalOpen}
                onClose={() => setIsProfileModalOpen(false)}
                user={currentUser}
                orders={orderHistory}
                onLogout={handleLogout}
            />

            <CheckoutModal
                isOpen={isCheckoutModalOpen}
                onClose={() => setIsCheckoutModalOpen(false)}
                cartItems={cart}
                total={cartTotal}
                onPurchase={handlePurchaseComplete}
            />
            
            <AiStudioModal 
                isOpen={isAiModalOpen}
                onClose={() => setIsAiModalOpen(false)}
                showNotification={showNotification}
            />

            <SearchModal
                isOpen={isSearchModalOpen}
                onClose={() => setIsSearchModalOpen(false)}
                products={products}
            />

            <ChatWidget showNotification={showNotification}/>

            <Notification notification={notification} onClear={() => setNotification(null)} />
        </div>
    );
}