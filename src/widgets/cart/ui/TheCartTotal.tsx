'use client';

import { FC } from 'react';
import { Button } from '@/shared/ui';
import { useCart } from '@/entities/cart';

export const TheCartTotal: FC = () => {
  const { items, isLoading } = useCart();

  const total = items.reduce((acc, item) => (acc += item.price), 0);

  if (isLoading) {
    return (
      <div className='animate-pulse space-y-4'>
        <div className='flex gap-2'>
          <div>Итого:</div>
          <div className='mb-1 flex-1 border-b border-dashed border-b-slate-200' />
          <div className='h-4 w-24 rounded-md bg-slate-200' />
        </div>
        <div className='h-12 rounded-xl bg-slate-200' />
      </div>
    );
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
