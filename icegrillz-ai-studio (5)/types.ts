
export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  badge: string;
  images: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
    role: 'user' | 'model';
    parts: { text: string }[];
}

export interface DisplayMessage {
    sender: 'user' | 'bot';
    text: string;
    isLoading?: boolean;
}

export interface NotificationMessage {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

export interface User {
    name: string;
    email: string;
}

export interface Order {
    id: string;
    date: string;
    total: number;
    status: 'Spedito' | 'In Lavorazione' | 'Consegnato';
    items: CartItem[];
}