import { FC } from 'react';
import { http } from '@/shared/lib/http';
import { Product } from '@/entities/product';
import { ProductCard } from './ProductCard';

export const TheProducts: FC = async () => {
  const products = await http<Product[]>('products').catch(err => console.error(err));

  return (
    <div className='mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-8 lg:grid-cols-4'>
      {products?.map(({ id, ...rest }) => (
        <ProductCard key={id} productId={id} {...rest} />
      ))}
    </div>
  );
};
