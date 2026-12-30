import { FC, Suspense } from 'react';
import { TheProducts, TheProductsLoading } from '@/widgets/product';

export const TheHomePage: FC = () => {
  return (
    <section>
      <h2 className='text-2xl font-bold'>Все кроссовки</h2>
      <Suspense fallback={<TheProductsLoading />}>
        <TheProducts />
      </Suspense>
    </section>
  );
};
