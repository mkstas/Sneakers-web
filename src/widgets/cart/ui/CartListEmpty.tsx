'use client';

import { FC } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Button } from '@/shared/ui';

export const CartListEmpty: FC = () => {
  const router = useRouter();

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
        <div className='text-slate-500'>
          Добавьте хотя бы одну пару кроссовок,
          <br /> чтобы сделать заказ.
        </div>
      </div>
      <Button onClick={() => router.back()} size='lg'>
        Вернуться назад
      </Button>
    </div>
  );
};
