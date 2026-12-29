import { FC } from 'react';

export const CartListItemSkeleton: FC = () => {
  return (
    <div className='flex animate-pulse items-center gap-4 overflow-hidden rounded-xl border border-slate-200 p-2'>
      <div className='h-17 w-20 rounded-xl bg-slate-200' />
      <div className='flex-1 space-y-2'>
        <div className='h-4 w-32 rounded-full bg-slate-200' />
        <div className='h-5 w-24 rounded-full bg-slate-200' />
      </div>
      <div className='size-8 rounded-xl bg-slate-200' />
    </div>
  );
};
