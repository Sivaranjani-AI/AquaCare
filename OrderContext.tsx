import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import type { ReactNode } from 'react';

import {
  addDoc,
  collection,
  onSnapshot,
  query,
  where,
} from 'firebase/firestore';

import { db } from '../firebase/config';
import { useAuth } from './AuthContext';
import { useNotifications } from './NotificationContext';

interface OrderItem {
  product: {
    id: number;
    name: string;
    price: number;
    image: string;
  };
  quantity: number;
}

interface Order {
  id: number;
  items: OrderItem[];
  total: number;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: string;
  status: string;
  date: string;
}

interface OrderContextType {
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'date' | 'status'>) => Promise<void>;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [orders, setOrders] = useState<Order[]>([]);

  const { user } = useAuth();
  const { addNotification } = useNotifications();

  useEffect(() => {
    if (!user) {
      setOrders([]);
      return;
    }

    const ordersQuery = query(
      collection(db, 'orders'),
      where('userId', '==', user.uid)
    );

    const unsubscribe = onSnapshot(
      ordersQuery,
      (snapshot) => {
        const savedOrders = snapshot.docs.map((orderDoc) => {
          return orderDoc.data() as Order & { userId: string };
        });

        savedOrders.sort((a, b) => b.id - a.id);

        setOrders(savedOrders);
      },
      (error) => {
        console.error('Error loading orders:', error);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const addOrder = async (
    order: Omit<Order, 'id' | 'date' | 'status'>
  ) => {
    if (!user) {
      throw new Error('Please log in before placing an order.');
    }

    const newOrder: Order & { userId: string } = {
      ...order,
      id: Date.now(),
      date: new Date().toLocaleDateString('en-IN'),
      status: 'Confirmed',
      userId: user.uid,
    };

    await addDoc(collection(db, 'orders'), newOrder);

    addNotification(
      'Order Confirmed!',
      `Your AquaCare order #${newOrder.id} has been placed successfully.`
    );
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);

  if (!context) {
    throw new Error('useOrders must be used inside OrderProvider');
  }

  return context;
};