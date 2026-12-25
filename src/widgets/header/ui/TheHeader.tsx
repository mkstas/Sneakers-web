import { FC } from 'react';
import { HeartIcon, LucideIcon, ShoppingCartIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { CART, FAVOURITES, HOME } from '@/shared/lib/conf';

type MenuItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

const menuItems: MenuItem[] = [
  {
    href: CART,
    label: 'Корзина',
    icon: ShoppingCartIcon,
  },
  {
    href: FAVOURITES,
    label: 'Избранное',
    icon: HeartIcon,
  },
];

export const TheHeader: FC = () => {
  return (
    <header className='flex items-center justify-between gap-6 border-b border-slate-200 p-4 sm:p-8'>
      <Link href={HOME} className='flex items-center gap-4'>
        <Image src='/static/icons/logo.png' alt='' width={40} height={40} />
        <div>
          <h1 className='text-xl leading-6 font-bold'>SNEAKERS</h1>
          <div className='text-sm leading-4 text-slate-500'>Магазин лучших кроссовок</div>
        </div>
      </Link>
      <nav className='max-sm:hidden'>
        <ul className='-mx-2 flex gap-6'>
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link href={item.href} className='flex items-center gap-2 px-2 py-1 text-slate-500 hover:text-lime-600'>
                <item.icon size={18} />
                <span className='text-sm font-medium'>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <nav className='fixed bottom-0 left-0 w-full rounded-t-4xl border border-slate-200 bg-white p-4 sm:hidden'>
        <ul className='flex justify-evenly gap-2'>
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link href={item.href} className='flex flex-col items-center gap-1 text-slate-500 hover:text-lime-600'>
                <item.icon size={18} />
                <span className='text-xs font-medium'>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};
