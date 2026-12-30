import { removeCartItem, useCart } from '@/entities/cart';

export const useRemoveCartItem = (itemId: string) => {
  const { removeProductFromCart } = useCart();

  const deleteCartItem = () => {
    removeCartItem(itemId)
      .then(() => removeProductFromCart(itemId))
      .catch(err => console.error(err));
  };

  return { deleteCartItem };
};
