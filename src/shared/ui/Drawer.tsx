'use client';

import { FC, PropsWithChildren } from 'react';
import { XIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';

type Props = PropsWithChildren & {
  label: string;
};

export const Drawer: FC<Props> = ({ children, label }) => {
  const router = useRouter();

  return (
    <div onClick={() => router.back()} className='fixed inset-0 z-10 bg-slate-900/10 backdrop-blur'>
      <section
        onClick={e => e.stopPropagation()}
        className='ml-auto flex h-full max-w-md flex-col space-y-8 border-l border-l-slate-200 bg-white px-6 py-4'
      >
        <div className='flex items-center justify-between'>
          <h2 className='text-xl font-bold'>{label}</h2>
          <button
            onClick={() => router.back()}
            className='cursor-pointer rounded-xl p-2 transition-all hover:bg-slate-200 active:translate-y-0.5'
          >
            <XIcon size={16} />
          </button>
        </div>
        <div className='flex min-h-0 flex-1 flex-col gap-4'>{children}</div>
      </section>
    </div>
  );
};
