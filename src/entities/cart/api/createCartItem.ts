import { http } from '@/shared/lib/http';
import { CartItem } from '../model/typecode';

export const createCartItem = async (productId: string): Promise<CartItem> => {
  return await http<CartItem>('carts/items', { method: 'POST', body: { productId } });
};
