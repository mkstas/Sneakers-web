import { FC } from 'react';
import Image from 'next/image';
import { CreateCartItemButton } from '@/features/create-cart-item';

type Props = {
  productId: string;
  name: string;
  price: number;
  imageUrl: string;
};

export const ProductCard: FC<Props> = ({ productId, name, price, imageUrl }) => {
  return (
    <article className='flex flex-col gap-2 overflow-hidden rounded-4xl border border-slate-200 p-3 sm:p-6'>
      <Image
        src={`/static/images/${imageUrl}`}
        alt={name}
        loading='eager'
        width={150}
        height={130}
        className='w-full object-contain'
      />
      <h3 className='text-sm font-medium'>{name}</h3>
      <div className='mt-auto flex flex-col space-y-4'>
        <div>
          <div className='text-sm text-slate-500'>Цена:</div>
          <div className='font-bold'>{price.toLocaleString('ru')} руб.</div>
        </div>
        <CreateCartItemButton productId={productId} />
      </div>
    </article>
  );
};
