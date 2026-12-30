import { http } from '@/shared/api';

export const removeCart = async () => {
  await http<void>('carts', { method: 'DELETE' });
};
