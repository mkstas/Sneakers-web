import { removeCart, useCart } from '@/entities/cart';

export const useRemoveCart = () => {
  const { removeProductCart } = useCart();

  const clearCartItems = () => {
    removeCart()
      .then(() => removeProductCart())
      .catch(err => console.error(err));
  };

  return { clearCartItems };
};
