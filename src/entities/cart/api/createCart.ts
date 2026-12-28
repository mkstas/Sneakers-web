import { http } from '@/shared/lib/http';
import { Cart } from '../model/typecode';

export const createCart = async (): Promise<Cart> => {
  return await http<Cart>('carts', { method: 'POST', body: {} });
};
