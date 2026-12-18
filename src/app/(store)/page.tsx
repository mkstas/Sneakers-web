import { http } from '@/shared/http';
import { Product } from '@/shared/types';
import { ProductCard } from '@/widgets/product';

export default async function Home() {
  const products = await http<Product[]>('products').catch(err => console.error(err));

  return (
    <section>
      <h2 className='text-2xl font-bold'>Все кроссовки</h2>
      <div className='mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-8 lg:grid-cols-4'>
        {products?.map(({ id, ...rest }) => (
          <ProductCard key={id} {...rest} />
        ))}
      </div>
    </section>
  );
}
