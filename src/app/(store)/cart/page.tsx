import { Suspense } from 'react';
import { Drawer } from '@/shared/ui';
import { TheCartList, TheCartTotal } from '@/widgets/cart';
import { TheProducts, TheProductsLoading } from '@/widgets/product';

export default function CartPage() {
  return (
    <>
      <section>
        <h2 className='text-2xl font-bold'>Все кроссовки</h2>
        <Suspense fallback={<TheProductsLoading />}>
          <TheProducts />
        </Suspense>
      </section>
      <Drawer label='Корзина'>
        <div className='min-h-0 flex-1 scrollbar-thin overflow-y-auto'>
          <TheCartList />
        </div>
        <TheCartTotal />
      </Drawer>
    </>
  );
}
