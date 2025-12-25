export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  stock: number;
  condition: 'M' | 'NM' | 'LP' | 'MP' | 'HP' | 'D'; // Mint, Near Mint, Lightly Played, etc.
}

export interface CartItem {
  product: Product;
  quantity: number;
}

