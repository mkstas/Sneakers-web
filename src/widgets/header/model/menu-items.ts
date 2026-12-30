import { ShoppingCartIcon } from 'lucide-react';
import { ROUTES } from '@/shared/config';
import { MenuItem } from './typecode';

export const menuItems: MenuItem[] = [
  {
    href: ROUTES.CART,
    label: 'Корзина',
    icon: ShoppingCartIcon,
  },
];
