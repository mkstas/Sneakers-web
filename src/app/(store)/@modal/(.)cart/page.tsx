import { Drawer } from '@/shared/ui';
import { TheCartList, TheCartTotal } from '@/widgets/cart';

export default function CartDrawerPage() {
  return (
    <Drawer label='Корзина'>
      <div className='min-h-0 flex-1 scrollbar-thin overflow-y-auto'>
        <TheCartList />
      </div>
      <TheCartTotal />
    </Drawer>
  );
}
