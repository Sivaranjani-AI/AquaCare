import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react';

import { products } from '../data/products';
import { useAuth } from './AuthContext';

type Product = (typeof products)[number];

type CartItem = {
  product: Product;
  quantity: number;
};

type CartContextType = {
  cartItems: CartItem[];
  cartCount: number;
  totalPrice: number;
  getProductPrice: (product: Product) => number;
  addToCart: (product: Product) => void;
  decreaseQuantity: (id: Product['id']) => void;
  removeFromCart: (id: Product['id']) => void;
};

const CartContext = createContext<CartContextType | undefined>(
  undefined
);

export const CartProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const { accountType, dealerStatus } = useAuth();

  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Return dealer price only for approved dealers
  const getProductPrice = (product: Product): number => {
    if (
      accountType === 'dealer' &&
      dealerStatus === 'approved'
    ) {
      return product.dealerPrice;
    }

    return product.price;
  };

  const addToCart = (product: Product) => {
    setCartItems((previousItems) => {
      const existingItem = previousItems.find(
        (item) => item.product.id === product.id
      );

      if (existingItem) {
        return previousItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...previousItems,
        { product, quantity: 1 },
      ];
    });
  };

  const decreaseQuantity = (id: Product['id']) => {
    setCartItems((previousItems) =>
      previousItems
        .map((item) =>
          item.product.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id: Product['id']) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.product.id !== id)
    );
  };

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + getProductPrice(item.product) * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        totalPrice,
        getProductPrice,
        addToCart,
        decreaseQuantity,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used inside CartProvider');
  }

  return context;
};