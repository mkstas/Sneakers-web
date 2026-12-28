'use client';

import { ButtonHTMLAttributes, FC } from 'react';
import { LoaderCircleIcon, PlusCircleIcon } from 'lucide-react';
import { Button } from '@/shared/ui';
import { useCart } from '@/entities/cart';
import { useCreateCartItem } from '../model/useCreateCartItem';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  productId: string;
};

export const CreateCartItemButton: FC<Props> = ({ productId }) => {
  const { addCartItem, isLoading, isAdded } = useCreateCartItem(productId);
  const { isLoading: isLoadingCart } = useCart();

  if (isAdded()) {
    return <Button variant='secondary'>В корзине</Button>;
  }

  return (
    <Button
      onClick={addCartItem}
      disabled={isLoading || isLoadingCart}
      className='flex items-center justify-center gap-2'
    >
      <span>В корзину</span>
      {isLoadingCart ? <LoaderCircleIcon className='animate-spin' size={16} /> : <PlusCircleIcon size={16} />}
    </Button>
  );
};
