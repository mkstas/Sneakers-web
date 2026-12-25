import { FC } from 'react';
import { ProductCardSkeletion } from './ProductCardSkeletion';

export const TheProductsLoading: FC = () => {
  return (
    <div className='mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-8 lg:grid-cols-4'>
      {Array(8)
        .fill(0)
        .map((_, index) => (
          <ProductCardSkeletion key={index} />
        ))}
    </div>
  );
};
