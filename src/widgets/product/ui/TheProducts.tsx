import { FC } from 'react';
import Image from 'next/image';
import { http } from '@/shared/api';
import { Product } from '@/entities/product';
import { CreateCartItemButton } from '@/features/create-cart-item';

export const TheProducts: FC = async () => {
  const products = await http<Product[]>('products').catch(err => console.error(err));

  return (
    <div className='mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-8 lg:grid-cols-4'>
      {products?.map(item => (
        <article
          key={item.id}
          className='flex flex-col gap-2 overflow-hidden rounded-4xl border border-slate-200 p-3 transition-colors hover:border-lime-600 sm:p-6'
        >
          <Image
            src={`/static/images/${item.imageUrl}`}
            alt={item.name}
            loading='eager'
            width={150}
            height={130}
            className='w-full object-contain'
          />
          <h3 className='text-sm font-medium'>{item.name}</h3>
          <div className='mt-auto flex flex-col space-y-4'>
            <div>
              <div className='text-sm text-slate-500'>Цена:</div>
              <div className='font-bold'>{item.price.toLocaleString('ru')} руб.</div>
            </div>
            <CreateCartItemButton productId={item.id} />
          </div>
        </article>
      ))}
    </div>
  );
};
