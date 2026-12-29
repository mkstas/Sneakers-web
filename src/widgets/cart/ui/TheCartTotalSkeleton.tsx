import { FC } from 'react';

export const TheCartTotalSkeleton: FC = () => {
  return (
    <div className='animate-pulse space-y-4'>
      <div className='flex gap-2'>
        <div>Итого:</div>
        <div className='mb-1 flex-1 border-b border-dashed border-b-slate-200' />
        <div className='h-4 w-24 rounded-md bg-slate-200' />
      </div>
      <div className='h-12 rounded-xl bg-slate-200' />
    </div>
  );
};
