import { FC } from 'react';
import { Drawer } from '@/shared/ui';
import { RemoveCartButton } from '@/features/remove-cart';
import { TheCartList, TheCartTotal } from '@/widgets/cart';

export const TheCartPage: FC = () => {
  return (
    <Drawer label='Корзина'>
      <div className='flex justify-end'>
        <RemoveCartButton />
      </div>
      <div className='min-h-0 flex-1 scrollbar-thin overflow-y-auto'>
        <TheCartList />
      </div>
      <TheCartTotal />
    </Drawer>
  );
};
