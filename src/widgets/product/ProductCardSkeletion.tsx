import { FC } from 'react';

export const ProductCardSkeletion: FC = () => {
  return (
    <div className='flex animate-pulse flex-col gap-3 overflow-hidden rounded-4xl border border-slate-200 p-3 sm:p-6'>
      <div className='h-32 rounded-2xl bg-slate-200' />
      <div className='space-y-1'>
        <div className='h-4 rounded-full bg-slate-200' />
        <div className='h-4 w-2/3 rounded-full bg-slate-200' />
      </div>
      <div className='space-y-1'>
        <div className='h-4 w-1/3 rounded-full bg-slate-200' />
        <div className='h-5 w-2/3 rounded-full bg-slate-200' />
      </div>
      <div className='h-10 rounded-xl bg-slate-200' />
    </div>
  );
};
