import { FC, PropsWithChildren, ReactNode } from 'react';
import { CartContextProvider } from '@/entities/cart';
import { TheHeader } from '@/widgets/header';

type Props = PropsWithChildren & {
  modal?: ReactNode;
};

export const TheStoreLayout: FC<Props> = ({ children, modal }) => {
  return (
    <div className='pt-6 pb-24 sm:py-20'>
      <div className='mx-auto max-w-5xl overflow-hidden rounded-4xl border border-slate-200 bg-white'>
        <CartContextProvider>
          <TheHeader />
          <main className='p-4 sm:p-8'>
            {children}
            {modal}
          </main>
        </CartContextProvider>
      </div>
    </div>
  );
};
