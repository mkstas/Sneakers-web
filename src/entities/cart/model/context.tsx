'use client';

import { createContext, FC, PropsWithChildren, useContext, useEffect, useState } from 'react';
import { HttpError } from '@/shared/api';
import { Product } from '@/entities/product';
import { getCart } from '../api/getCart';
import { CartItem } from './typecode';

type CartContextValue = {
  isLoading: boolean;
  isError: boolean;
  error: HttpError | null;
  items: CartItem[];
  addProductToCart: (product: Product) => void;
  removeProductFromCart: (productId: string) => void;
  removeProductCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export const CartContextProvider: FC<PropsWithChildren> = ({ children }) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isError, setIsError] = useState<boolean>(false);
  const [error, setError] = useState<HttpError | null>(null);
  const [items, setItems] = useState<CartItem[]>([]);

  const addProductToCart = (product: Product) => setItems(prev => [...prev, product]);
  const removeProductFromCart = (productId: string) => setItems(items.filter(i => i.id !== productId));
  const removeProductCart = () => setItems([]);

  useEffect(() => {
    getCart()
      .then(response => {
        setItems(response.items);
      })
      .catch((err: HttpError) => {
        setIsError(true);
        setError(err);
      })
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <CartContext.Provider
      value={{
        isLoading,
        isError,
        error,
        items,
        addProductToCart,
        removeProductFromCart,
        removeProductCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('Use cart context inside CartContextProvider');
  }

  return context;
};
