'use client';

import { useCallback, useState } from 'react';
import { HttpError } from '@/shared/lib/http';
import { createCart, createCartItem, useCart } from '@/entities/cart';

export const useCreateCartItem = (productId: string) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { items, addProductToCart } = useCart();

  const addCartItem = () => {
    setIsLoading(true);

    createCartItem(productId)
      .then(item => {
        addProductToCart(item);
      })
      .catch((err: HttpError) => {
        if (err.status === 400 || err.status === 404) {
          createCart()
            .then(() => addCartItem())
            .catch(() => {
              // TODO: show popover
            });
        }

        if (err.status === 409) {
          // TODO: show popover
        }
      })
      .finally(() => setIsLoading(false));
  };

  const isAdded = useCallback(() => {
    return !!items.find(i => i.id === productId);
  }, [items, productId]);

  return { isLoading, isAdded, addCartItem };
};
