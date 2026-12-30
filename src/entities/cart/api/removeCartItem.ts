import { http } from '@/shared/api';

export const removeCartItem = async (itemId: string) => {
  await http<void>(`carts/items/${itemId}`, { method: 'DELETE' });
};
