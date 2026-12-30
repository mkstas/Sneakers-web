'use client';

import { FC } from 'react';
import { TrashIcon } from 'lucide-react';
import { useRemoveCartItem } from '../model/useRemoveCartItem';

type Props = {
  itemId: string;
};

export const RemoveCartItemButton: FC<Props> = ({ itemId }) => {
  const { deleteCartItem } = useRemoveCartItem(itemId);

  return (
    <button
      onClick={deleteCartItem}
      className='cursor-pointer rounded-xl p-2 transition-all hover:bg-red-100 active:translate-y-0.5'
    >
      <TrashIcon size={16} className='text-red-500' />
    </button>
  );
};
