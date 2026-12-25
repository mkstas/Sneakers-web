'use client';

import { ButtonHTMLAttributes, FC } from 'react';
import { Button } from '@/shared/ui';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  productId: string;
};

export const AddToCartButton: FC<Props> = () => {
  return <Button>В корзину +</Button>;
};
