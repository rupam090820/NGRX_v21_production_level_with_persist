export interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  rating: number;
  thumbnail: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
}

export interface CartProduct {
  id: number;
  title: string;
  quantity: number;
  total: number;
}

export interface Cart {
  id: number;
  userId: number;
  total: number;
  totalQuantity: number;
  products: CartProduct[];
}

export interface CartsResponse {
  carts: Cart[];
  total: number;
}

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  image: string;
}

export interface UsersResponse {
  users: User[];
  total: number;
}
