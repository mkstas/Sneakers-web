'use client';

import { FC } from 'react';
import { useCart } from '@/entities/cart';
import { CartListEmpty } from './CartListEmpty';
import { CartListItem } from './CartListItem';
import { CartListItemSkeleton } from './CartListItemSkeleton';

export const TheCartList: FC = () => {
  const { items, isLoading } = useCart();

  if (isLoading) {
    return (
      <div className='space-y-4'>
        {Array(3)
          .fill(0)
          .map((_, index) => (
            <CartListItemSkeleton key={index} />
          ))}
      </div>
    );
  }

  if (items.length === 0) {
    return <CartListEmpty />;
  }

  return (
    <div className='space-y-4'>
      {items.map(item => (
        <CartListItem key={item.id} {...item} />
      ))}
    </div>
  );
};
