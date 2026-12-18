import { FC } from 'react';
import Image from 'next/image';

type Props = {
  name: string;
  price: number;
  imageUrl: string;
};

export const ProductCard: FC<Props> = ({ name, price, imageUrl }) => {
  return (
    <article className='flex flex-col gap-2 overflow-hidden rounded-4xl border border-slate-200 p-3 sm:p-6'>
      <Image src={`/static/images/${imageUrl}`} alt={name} width={150} height={130} className='w-full object-contain' />
      <h3 className='text-sm font-medium'>{name}</h3>
      <div className='mt-auto'>
        <div className='text-sm text-slate-500'>Цена:</div>
        <div className='font-bold'>{price.toLocaleString('ru')} руб.</div>
      </div>
    </article>
  );
};
