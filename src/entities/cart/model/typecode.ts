export type CartItem = {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
};

export type Cart = {
  id: string;
  items: CartItem[];
};
