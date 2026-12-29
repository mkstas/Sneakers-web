import { Drawer } from '@/shared/ui';
import { TheCartList, TheCartTotal } from '@/widgets/cart';

export default function CartDrawerPage() {
  return (
    <Drawer label='Корзина'>
      <div className='h-full scrollbar-thin overflow-y-auto'>
        <TheCartList />
      </div>
      <TheCartTotal />
    </Drawer>
  );
}
