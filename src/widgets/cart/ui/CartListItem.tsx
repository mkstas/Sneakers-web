import { FC } from 'react';
import { TrashIcon } from 'lucide-react';
import Image from 'next/image';

type Props = {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
};

export const CartListItem: FC<Props> = ({ imageUrl, name, price }) => {
  return (
    <article className='flex items-center gap-4 overflow-hidden rounded-xl border border-slate-200 p-2'>
      <Image
        src={`/static/images/${imageUrl}`}
        alt={name}
        loading='eager'
        width={128}
        height={108}
        className='w-20 object-contain'
      />
      <div className='flex-1 space-y-1'>
        <h3 className='text-sm font-medium'>{name}</h3>
        <div className='font-bold'>{price.toLocaleString('ru')} руб.</div>
      </div>
      <button className='cursor-pointer rounded-xl p-2 transition-all hover:bg-red-100 active:translate-y-0.5'>
        <TrashIcon size={16} className='text-red-500' />
      </button>
    </article>
  );
};
