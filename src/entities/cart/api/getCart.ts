import { http } from '@/shared/lib/http';
import { Cart } from '../model/typecode';

export const getCart = async () => {
  return await http<Cart>('carts', { method: 'GET' });
};
