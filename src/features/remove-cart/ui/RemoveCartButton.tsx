'use client';

import { FC } from 'react';
import { useCart } from '@/entities/cart';
import { useRemoveCart } from '../model/useRemoveCart';

export const RemoveCartButton: FC = () => {
  const { items, isLoading } = useCart();
  const { clearCartItems } = useRemoveCart();

  if (isLoading) {
    return <div className='h-4 w-16 animate-pulse rounded-md bg-slate-200' />;
  }

  if (items.length !== 0) {
    return (
      <button onClick={clearCartItems} className='cursor-pointer text-sm transition-colors hover:text-red-500'>
        Очистить
      </button>
    );
  }

  return null;
};
