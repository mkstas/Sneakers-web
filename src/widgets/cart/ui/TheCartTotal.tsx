'use client';

import { FC } from 'react';
import { Button } from '@/shared/ui';
import { useCart } from '@/entities/cart';
import { TheCartTotalSkeleton } from './TheCartTotalSkeleton';

export const TheCartTotal: FC = () => {
  const { items, isLoading } = useCart();

  const total = items.reduce((acc, item) => (acc += item.price), 0);

  if (isLoading) {
    return <TheCartTotalSkeleton />;
  }

  if (items.length !== 0) {
    return (
      <div className='space-y-4'>
        <div className='flex gap-2'>
          <div>Итого:</div>
          <div className='mb-1 flex-1 border-b border-dashed border-b-slate-200' />
          <div className='font-bold'>{total.toLocaleString('ru')} руб.</div>
        </div>
        <Button size='lg' className='w-full'>
          Оформить заказ
        </Button>
      </div>
    );
  }

  return null;
};
