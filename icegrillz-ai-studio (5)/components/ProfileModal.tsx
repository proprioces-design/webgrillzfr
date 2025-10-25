import React from 'react';
import { CloseIcon } from './Icons';
import { User, Order } from '../types';

interface ProfileModalProps {
    isOpen: boolean;
    onClose: () => void;
    user: User | null;
    orders: Order[];
    onLogout: () => void;
}

const OrderHistoryItem: React.FC<{order: Order, isCurrent?: boolean}> = ({order, isCurrent = false}) => (
    <div className={`flex justify-between items-center py-4 border-b border-cream/10 ${isCurrent ? 'bg-cream/5 px-4 -mx-4 rounded-md' : ''}`}>
        <div>
            <p className="font-bold text-cream">
                Ordine #{order.id}
                {isCurrent && <span className="ml-2 text-xs bg-cream text-black px-2 py-0.5 rounded-full font-bold">ATTUALE</span>}
            </p>
            <p className="text-sm text-light-gray">{order.date}</p>
        </div>
        <div className="text-right">
             <p className="font-serif text-lg text-cream">€{order.total.toLocaleString()}</p>
             <p className={`text-xs font-bold ${order.status === 'Consegnato' ? 'text-green-400' : 'text-yellow-400'}`}>{order.status}</p>
        </div>
    </div>
);


export const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose, user, orders, onLogout }) => {
    if (!isOpen || !user) return null;

    const currentOrder = orders.find(o => o.status === 'In Lavorazione');
    const pastOrders = orders.filter(o => o.status !== 'In Lavorazione');

    return (
        <>
            <div className={`modal-overlay ${isOpen ? 'active' : ''}`} onClick={onClose}></div>
            <div className={`modal-container ${isOpen ? 'active' : ''} w-full max-w-2xl p-10 md:p-12`}>
                <button onClick={onClose} className="modal-close-btn"><CloseIcon /></button>
                <div className="flex items-center gap-6 mb-10">
                    <div className="w-20 h-20 rounded-full bg-medium-gray flex items-center justify-center text-3xl font-serif border-2 border-cream/20">
                        {user.name.charAt(0)}
                    </div>
                    <div>
                        <h2 className="font-serif text-3xl md:text-4xl text-cream">{user.name}</h2>
                        <p className="text-light-gray">{user.email}</p>
                    </div>
                </div>

                <h3 className="text-xl font-semibold tracking-wider uppercase text-cream/80 border-b border-cream/20 pb-2 mb-4">Cronologia Ordini</h3>
                <div className="max-h-60 overflow-y-auto pr-4">
                    {orders.length > 0 ? (
                        <>
                            {currentOrder && <OrderHistoryItem order={currentOrder} isCurrent />}
                            {pastOrders.map(order => <OrderHistoryItem key={order.id} order={order} />)}
                        </>
                    ) : (
                        <p className="text-center text-light-gray py-8">Non hai ancora effettuato ordini.</p>
                    )}
                </div>
                 <button onClick={onLogout} className="w-full mt-8 bg-transparent text-cream py-3 border border-cream/30 text-sm font-bold uppercase tracking-[4px] hover:bg-cream/10 transition-colors">
                    ESCI
                </button>
            </div>
        </>
    );
};