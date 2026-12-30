'use client';

import { FC } from 'react';
import { ChevronRight } from 'lucide-react';
import { Button } from '@/shared/ui';
import { useCart } from '@/entities/cart';

export const TheCartTotal: FC = () => {
  const { items, isLoading } = useCart();

  const total = items.reduce((acc, item) => (acc += item.price), 0);

  if (isLoading) {
    return (
      <div className='space-y-4'>
        <div className='flex gap-2'>
          <div className='text-lg font-bold'>Итого:</div>
          <div className='mb-1 flex-1 border-b border-dashed border-b-slate-200' />
          <div className='h-5 w-24 animate-pulse rounded-md bg-slate-200' />
        </div>
        <div className='h-12 animate-pulse rounded-xl bg-slate-200' />
      </div>
    );
  }

  if (items.length !== 0) {
    return (
      <div className='space-y-4'>
        <div className='flex items-end gap-2 text-lg font-bold'>
          <div>Итого:</div>
          <div className='mb-1 flex-1 border-b border-dashed border-b-slate-200' />
          <div>{total.toLocaleString('ru')} руб.</div>
        </div>
        <Button size='lg' className='group flex w-full items-center justify-center gap-6'>
          <span>Оформить заказ</span>
          <ChevronRight className='transition-transform group-hover:translate-x-1' size={20} />
        </Button>
      </div>
    );
  }

  return null;
};
