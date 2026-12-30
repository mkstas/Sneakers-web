'use client';

import { FC } from 'react';
import { ChevronLeft, TrashIcon } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Button } from '@/shared/ui';
import { useCart } from '@/entities/cart';

export const TheCartList: FC = () => {
  const router = useRouter();
  const { items, isLoading } = useCart();

  if (isLoading) {
    return (
      <div className='space-y-4'>
        {Array(3)
          .fill(0)
          .map((_, index) => (
            <div
              key={index}
              className='flex animate-pulse items-start gap-4 overflow-hidden rounded-xl border border-slate-200 p-2'
            >
              <div className='h-17 w-20 rounded-xl bg-slate-200' />
              <div className='flex-1 space-y-2'>
                <div className='h-4 w-32 rounded-md bg-slate-200' />
                <div className='h-4 w-24 rounded-md bg-slate-200' />
              </div>
              <div className='size-8 rounded-xl bg-slate-200' />
            </div>
          ))}
      </div>
    );
  }

  if (items.length !== 0) {
    return (
      <div className='space-y-4'>
        {items.map(item => (
          <article
            key={item.id}
            className='flex items-start gap-4 overflow-hidden rounded-xl border border-slate-200 p-2'
          >
            <Image
              src={`/static/images/${item.imageUrl}`}
              alt={item.name}
              loading='eager'
              width={128}
              height={108}
              className='w-20 object-contain'
            />
            <div className='flex-1 space-y-1'>
              <h3 className='text-sm font-medium'>{item.name}</h3>
              <div className='font-bold'>{item.price.toLocaleString('ru')} руб.</div>
            </div>
            <button className='cursor-pointer rounded-xl p-2 transition-all hover:bg-red-100 active:translate-y-0.5'>
              <TrashIcon size={16} className='text-red-500' />
            </button>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className='flex h-full flex-col items-center justify-center gap-6'>
      <Image
        src='/static/icons/empty-box.png'
        alt='Корзина пуста'
        width={120}
        height={120}
        className='object-contain'
      />
      <div className='space-y-2 text-center'>
        <h3 className='text-lg font-bold'>Корзина пустая</h3>
        <div className='max-w-64 text-slate-500'>Добавьте хотя бы одну пару кроссовок, чтобы сделать заказ.</div>
      </div>
      <Button onClick={() => router.back()} size='lg' className='group flex items-center gap-6'>
        <ChevronLeft className='transition-transform group-hover:-translate-x-1' size={20} />
        <span>Вернуться назад</span>
      </Button>
    </div>
  );
};
